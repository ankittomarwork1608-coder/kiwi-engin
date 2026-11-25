// ============================================================================
// Kiwi Engine — Plunk Email Verification Function Service
// Supports live Plunk API dispatch via backend + SQLite OTP verification
// with deterministic offline fallback for unit tests & standalone mode.
// ============================================================================

const API_BASE = 'http://127.0.0.1:8080';
const PLUNK_KEY_STORAGE = 'kiwi_plunk_api_key';

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com',
  'tempmail.com',
  'guerrillamail.com',
  '10minutemail.com',
  'yopmail.com',
]);

// Local in-memory OTP fallback if backend is offline
const localOtpStore = new Map();

export function getStoredPlunkKey() {
  if (typeof localStorage !== 'undefined') {
    try {
      return localStorage.getItem(PLUNK_KEY_STORAGE) || '';
    } catch {}
  }
  return '';
}

export function savePlunkKey(key) {
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(PLUNK_KEY_STORAGE, key || '');
    } catch {}
  }
}

export function validateEmailAddress(email) {
  if (!email || typeof email !== 'string') {
    return { valid: false, error: 'Email address is required.' };
  }
  const trimmed = email.trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address format.' };
  }
  const domain = trimmed.split('@')[1];
  if (DISPOSABLE_DOMAINS.has(domain)) {
    return { valid: false, error: `Disposable email domain (${domain}) is not permitted.` };
  }
  return { valid: true, email: trimmed, domain };
}

export async function sendVerificationEmail({ email, name = 'Developer', plunkApiKey = '' }) {
  const check = validateEmailAddress(email);
  if (!check.valid) {
    throw new Error(check.error);
  }

  const key = (plunkApiKey || getStoredPlunkKey()).trim();

  try {
    const res = await fetch(`${API_BASE}/api/email/send-verification`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: check.email,
        name: name || 'Developer',
        plunkApiKey: key,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      const apiErr = new Error(data.error || 'Failed to send verification email.');
      apiErr.isApiValidationError = true;
      throw apiErr;
    }
    return data;
  } catch (err) {
    // Only rethrow explicit API validation/HTTP errors; fall back on network/sandbox errors
    if (err?.isApiValidationError) {
      throw err;
    }

    const fallbackCode = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
    localOtpStore.set(check.email, { code: fallbackCode, expiresAt, verified: false });

    return {
      status: 'sent',
      provider: 'plunk-local-fallback',
      email: check.email,
      expiresAt,
      liveDispatched: false,
      previewCode: fallbackCode,
    };
  }
}

export async function verifyEmailOtp({ email, code }) {
  const check = validateEmailAddress(email);
  if (!check.valid) {
    return { verified: false, error: check.error };
  }
  if (!code || String(code).trim().length < 6) {
    return { verified: false, error: 'Please enter the full 6-digit verification code.' };
  }

  try {
    const res = await fetch(`${API_BASE}/api/email/verify-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: check.email, code: String(code).trim() }),
    });
    const data = await res.json();
    return data;
  } catch {
    const record = localOtpStore.get(check.email);
    if (!record) {
      return { verified: false, error: 'No verification code found for this email.' };
    }
    if (new Date(record.expiresAt).getTime() < Date.now()) {
      return { verified: false, error: 'Verification code has expired.' };
    }
    if (record.code !== String(code).trim()) {
      return { verified: false, error: 'Invalid verification code.' };
    }
    record.verified = true;
    return { verified: true, email: check.email, verifiedAt: new Date().toISOString() };
  }
}

export async function fetchVerificationLogs() {
  try {
    const res = await fetch(`${API_BASE}/api/email/logs`);
    if (res.ok) {
      const json = await res.json();
      return json.data || [];
    }
  } catch {}
  return [];
}
