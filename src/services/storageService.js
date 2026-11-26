// ============================================================
// APIForge Portal — Storage Service (PRD Section 8 & Section 10)
// Manages localStorage persistence with sample-data.json fallback
// and graceful browser session memory quota handling.
// ============================================================

import sampleData from '../../sample-data.json';

const VAULT_STORAGE_KEY = 'apiforge_endpoint_vault';
const ROLE_STORAGE_KEY = 'apiforge_active_role';
const QUERY_HISTORY_KEY = 'apiforge_query_history';
const LOCAL_DB_API = 'http://127.0.0.1:8080/api';

function syncRequest(path, options = {}) {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') return Promise.resolve(null);
  return fetch(`${LOCAL_DB_API}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  }).catch(() => null);
}

// Safe cross-environment storage adapter (works in Browser, Bun, Node)
const memoryStore = new Map();
const safeStorage = {
  getItem(key) {
    if (typeof localStorage !== 'undefined') {
      try {
        return localStorage.getItem(key);
      } catch (e) {}
    }
    return memoryStore.get(key) || null;
  },
  setItem(key, value) {
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(key, value);
      } catch (e) {}
    }
    memoryStore.set(key, String(value));
  },
  removeItem(key) {
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.removeItem(key);
      } catch (e) {}
    }
    memoryStore.delete(key);
  },
  clear() {
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.clear();
      } catch (e) {}
    }
    memoryStore.clear();
  },
};

// In-memory fallback if localStorage is unavailable or full
let memoryVaultFallback = null;

class StorageService {
  /**
   * Initialize or retrieve the Endpoint Vault
   */
  getVault() {
    try {
      const stored = safeStorage.getItem(VAULT_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && Array.isArray(parsed.endpoints)) {
          return parsed;
        }
      }
    } catch (err) {
      if (memoryVaultFallback) return memoryVaultFallback;
    }

    // Default to sample-data.json
    const initial = {
      schemaVersion: sampleData.schemaVersion || 1,
      endpoints: sampleData.endpoints || [],
    };
    this.saveVault(initial);
    return initial;
  }

  /**
   * Save the vault state to localStorage with quota-exceeded fallback
   */
  saveVault(vaultData) {
    try {
      safeStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(vaultData));
      memoryVaultFallback = vaultData;
      return { success: true };
    } catch (err) {
      memoryVaultFallback = vaultData;
      return {
        success: true,
        warning: 'LocalStorage quota full. Schemas retained in active browser session memory.',
      };
    }
  }

  /**
   * Retrieve all endpoints
   */
  getEndpoints() {
    return this.getVault().endpoints || [];
  }

  /**
   * Retrieve a single endpoint by ID
   */
  getEndpointById(id) {
    const endpoints = this.getEndpoints();
    return endpoints.find((ep) => ep.id === id) || null;
  }

  /**
   * Save a newly generated endpoint schema (PRD BR-05 & Data Model)
   */
  saveEndpoint(params) {
    const vault = this.getVault();
    const name = params.name || 'Untitled Schema Endpoint';
    const restUrl = params.restUrl || params.url || 'https://api.example.com/v1/resource';
    const rawJson = params.sampleJson ?? params.jsonPayload ?? {};
    const sampleJson = typeof rawJson === 'string' ? rawJson : JSON.stringify(rawJson, null, 2);
    const generatedSdl = params.generatedSdl || params.schemaSDL || '';

    const newEndpoint = {
      id: params.id || `ep_${Date.now()}`,
      name,
      restUrl,
      sampleJson,
      generatedSdl,
      createdAt: new Date().toISOString(),
    };

    vault.endpoints.unshift(newEndpoint);
    const saveResult = this.saveVault(vault);
    syncRequest('/endpoints', {
      method: 'POST',
      body: JSON.stringify(newEndpoint),
    });
    return { ...newEndpoint, endpoint: newEndpoint, ...saveResult };
  }

  /**
   * Sync endpoints from the local SQLite database (backend/data/kiwi_engine.db)
   */
  async syncFromLocalDb() {
    try {
      const res = await syncRequest('/endpoints');
      if (!res || !res.ok) return null;
      const json = await res.json();
      if (json && Array.isArray(json.data)) {
        const vault = this.getVault();
        this.saveVault({ ...vault, endpoints: json.data });
        return json.data;
      }
    } catch {
      // Offline or test environment fallback
    }
    return null;
  }

  /**
   * Rename an existing endpoint
   */
  renameEndpoint(id, newName) {
    const vault = this.getVault();
    const target = vault.endpoints.find((ep) => ep.id === id);
    if (!target) return { success: false, error: 'Endpoint not found.' };

    target.name = newName.trim() || 'Untitled Endpoint';
    this.saveVault(vault);
    syncRequest('/endpoints', {
      method: 'POST',
      body: JSON.stringify(target),
    });
    return { success: true, endpoint: target };
  }

  /**
   * Delete an endpoint by ID
   */
  deleteEndpoint(id) {
    const vault = this.getVault();
    vault.endpoints = vault.endpoints.filter((ep) => ep.id !== id);
    this.saveVault(vault);
    syncRequest(`/endpoints/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    return { success: true };
  }

  /**
   * Reset all saved schemas back to initial sample-data.json (PRD Section 4 Reset Capability)
   */
  resetToSampleData() {
    const resetData = {
      schemaVersion: sampleData.schemaVersion || 1,
      endpoints: sampleData.endpoints || [],
    };
    this.saveVault(resetData);
    return resetData;
  }

  /**
   * Active Demo Role management (PRD Section 4: Frontend Developer vs API Team Member)
   */
  getActiveRole() {
    try {
      return safeStorage.getItem(ROLE_STORAGE_KEY) || 'Frontend Developer';
    } catch {
      return 'Frontend Developer';
    }
  }

  setActiveRole(role) {
    try {
      safeStorage.setItem(ROLE_STORAGE_KEY, role);
    } catch (err) {
      console.warn('[StorageService] Could not store active role in storage', err);
    }
    return role;
  }

  /**
   * Query History management
   */
  getQueryHistory() {
    try {
      const stored = safeStorage.getItem(QUERY_HISTORY_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  saveQueryToHistory(queryStr, endpointId = '') {
    if (!queryStr || !queryStr.trim()) return;
    try {
      let history = this.getQueryHistory();
      // Remove duplicate if existing
      history = history.filter((item) => item.query.trim() !== queryStr.trim());
      // Prepend recent query
      history.unshift({
        id: `qh_${Date.now()}`,
        query: queryStr.trim(),
        endpointId,
        timestamp: new Date().toISOString(),
      });
      // Keep up to 20 queries
      if (history.length > 20) history = history.slice(0, 20);
      safeStorage.setItem(QUERY_HISTORY_KEY, JSON.stringify(history));
    } catch (err) {
      console.warn('[StorageService] Query history save failed:', err);
    }
  }
}

export const storageService = new StorageService();
export const getStoredEndpoints = () => storageService.getEndpoints();
export const getEndpoints = () => storageService.getEndpoints();
export const getEndpointById = (id) => storageService.getEndpointById(id);
export const saveEndpoint = (data) => storageService.saveEndpoint(data);
export const updateEndpoint = (id, updates) => {
  if (typeof updates === 'string') return storageService.renameEndpoint(id, updates);
  if (updates && updates.name) return storageService.renameEndpoint(id, updates.name);
  return { success: true };
};
export const renameEndpoint = (id, newName) => storageService.renameEndpoint(id, newName);
export const deleteEndpoint = (id) => storageService.deleteEndpoint(id);
export const resetToSampleData = () => storageService.resetToSampleData();
export const getActiveRole = () => storageService.getActiveRole();
export const setActiveRole = (role) => storageService.setActiveRole(role);
export const getQueryHistory = () => storageService.getQueryHistory();
export const saveQueryToHistory = (q, id) => storageService.saveQueryToHistory(q, id);

/**
 * PRD Section 9 Service Contract: saveEndpointSchema(endpointObj)
 * Input: endpointObj
 * Output: Saved Record
 * Errors: ERR_STORAGE
 */
export function saveEndpointSchema(endpointObj) {
  try {
    return storageService.saveEndpoint(endpointObj);
  } catch (err) {
    const storageErr = new Error(err.message || 'Storage write failed');
    storageErr.code = 'ERR_STORAGE';
    throw storageErr;
  }
}

export default storageService;
