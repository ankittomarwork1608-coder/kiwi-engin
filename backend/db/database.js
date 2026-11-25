import { Database } from 'bun:sqlite';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(import.meta.dir, '..', 'data');
const DEFAULT_DB_PATH = path.join(DATA_DIR, 'kiwi_engine.db');
const SCHEMA_SQL_PATH = path.join(import.meta.dir, 'schema.sql');
const SEED_ENDPOINTS_PATH = path.join(DATA_DIR, 'endpoints.json');
const SEED_USERS_PATH = path.join(DATA_DIR, 'users.json');

export function createKiwiDatabase(dbPath = DEFAULT_DB_PATH) {
  if (dbPath !== ':memory:') {
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  const db = new Database(dbPath, { create: true });

  // Enable WAL mode for high concurrency and foreign keys
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  // Execute relational schema
  const schemaSql = fs.readFileSync(SCHEMA_SQL_PATH, 'utf-8');
  db.exec(schemaSql);

  // Seed initial users & endpoints if empty
  seedInitialData(db);

  // ─────────────────────────────────────────────────────────────
  // Prepared Statements & SQL Helpers
  // ─────────────────────────────────────────────────────────────

  const getEndpointsStmt = db.prepare(`
    SELECT id, name, rest_url AS restUrl, http_method AS httpMethod,
           sample_json AS sampleJson, generated_sdl AS generatedSdl,
           typescript_types AS typescript, created_at AS createdAt, updated_at AS updatedAt
    FROM endpoints
    ORDER BY created_at DESC
  `);

  const getEndpointByIdStmt = db.prepare(`
    SELECT id, name, rest_url AS restUrl, http_method AS httpMethod,
           sample_json AS sampleJson, generated_sdl AS generatedSdl,
           typescript_types AS typescript, created_at AS createdAt, updated_at AS updatedAt
    FROM endpoints
    WHERE id = ?
  `);

  const upsertEndpointStmt = db.prepare(`
    INSERT INTO endpoints (id, name, rest_url, http_method, sample_json, generated_sdl, typescript_types, created_at, updated_at)
    VALUES ($id, $name, $restUrl, $httpMethod, $sampleJson, $generatedSdl, $typescript, $createdAt, $updatedAt)
    ON CONFLICT(id) DO UPDATE SET
      name = excluded.name,
      rest_url = excluded.rest_url,
      http_method = excluded.http_method,
      sample_json = excluded.sample_json,
      generated_sdl = excluded.generated_sdl,
      typescript_types = excluded.typescript_types,
      updated_at = excluded.updated_at
  `);

  const deleteEndpointStmt = db.prepare(`DELETE FROM endpoints WHERE id = ?`);

  const findUserByEmailStmt = db.prepare(`
    SELECT id, name, email, password_hash AS passwordHash, role, created_at AS createdAt
    FROM users
    WHERE lower(email) = lower(?)
  `);

  const insertUserStmt = db.prepare(`
    INSERT INTO users (id, name, email, password_hash, role, created_at)
    VALUES ($id, $name, $email, $passwordHash, $role, $createdAt)
  `);

  const getCustomFunctionsStmt = db.prepare(`
    SELECT id, name, method, endpoint, headers_json AS headersJson,
           payload_json AS payloadJson, transform_code AS transformCode,
           generated_sdl AS sdl, typescript_types AS typescript,
           last_latency_micros AS lastLatencyMicros, created_at AS createdAt, updated_at AS updatedAt
    FROM custom_functions
    ORDER BY updated_at DESC
  `);

  const upsertCustomFunctionStmt = db.prepare(`
    INSERT INTO custom_functions (
      id, name, method, endpoint, headers_json, payload_json, transform_code,
      generated_sdl, typescript_types, last_latency_micros, created_at, updated_at
    )
    VALUES (
      $id, $name, $method, $endpoint, $headersJson, $payloadJson, $transformCode,
      $sdl, $typescript, $lastLatencyMicros, $createdAt, $updatedAt
    )
    ON CONFLICT(id) DO UPDATE SET
      name = excluded.name,
      method = excluded.method,
      endpoint = excluded.endpoint,
      headers_json = excluded.headers_json,
      payload_json = excluded.payload_json,
      transform_code = excluded.transform_code,
      generated_sdl = excluded.generated_sdl,
      typescript_types = excluded.typescript_types,
      last_latency_micros = excluded.last_latency_micros,
      updated_at = excluded.updated_at
  `);

  const insertQueryHistoryStmt = db.prepare(`
    INSERT INTO query_history (endpoint_id, query_text, status, latency_ms, executed_at)
    VALUES ($endpointId, $queryText, $status, $latencyMs, $executedAt)
  `);

  const getQueryHistoryStmt = db.prepare(`
    SELECT id, endpoint_id AS endpointId, query_text AS queryText,
           status, latency_ms AS latencyMs, executed_at AS executedAt
    FROM query_history
    ORDER BY id DESC
    LIMIT ?
  `);

  const insertTelemetryStmt = db.prepare(`
    INSERT INTO telemetry_logs (route, method, status_code, latency_micros, simd_accelerated, created_at)
    VALUES ($route, $method, $statusCode, $latencyMicros, $simdAccelerated, $createdAt)
  `);

  const insertVerificationStmt = db.prepare(`
    INSERT INTO verification_codes (email, code, verified, provider, expires_at, created_at)
    VALUES ($email, $code, 0, $provider, $expiresAt, $createdAt)
  `);

  const findLatestVerificationStmt = db.prepare(`
    SELECT id, email, code, verified, provider, expires_at AS expiresAt, created_at AS createdAt
    FROM verification_codes
    WHERE lower(email) = lower(?)
    ORDER BY id DESC
    LIMIT 1
  `);

  const markVerifiedStmt = db.prepare(`
    UPDATE verification_codes SET verified = 1 WHERE id = ?
  `);

  const getVerificationLogsStmt = db.prepare(`
    SELECT id, email, verified, provider, expires_at AS expiresAt, created_at AS createdAt
    FROM verification_codes
    ORDER BY id DESC
    LIMIT ?
  `);

  return {
    db,
    dbPath,

    // Endpoints CRUD
    getAllEndpoints() {
      return getEndpointsStmt.all();
    },
    getEndpointById(id) {
      return getEndpointByIdStmt.get(id);
    },
    saveEndpoint(ep) {
      const now = new Date().toISOString();
      const record = {
        $id: ep.id || `ep_${Date.now()}`,
        $name: ep.name || 'Untitled Endpoint',
        $restUrl: ep.restUrl || 'https://api.example.com',
        $httpMethod: ep.httpMethod || 'GET',
        $sampleJson: typeof ep.sampleJson === 'string' ? ep.sampleJson : JSON.stringify(ep.sampleJson || {}, null, 2),
        $generatedSdl: ep.generatedSdl || '',
        $typescript: ep.typescript || '',
        $createdAt: ep.createdAt || now,
        $updatedAt: now,
      };
      upsertEndpointStmt.run(record);
      return getEndpointByIdStmt.get(record.$id);
    },
    deleteEndpoint(id) {
      const res = deleteEndpointStmt.run(id);
      return res.changes > 0;
    },

    // Users Auth
    findUserByEmail(email) {
      return findUserByEmailStmt.get(email || '');
    },
    createUser({ name, email, password, role = 'Frontend Developer' }) {
      const now = new Date().toISOString();
      const id = `usr_${Date.now()}`;
      insertUserStmt.run({
        $id: id,
        $name: name || email.split('@')[0],
        $email: email,
        $passwordHash: password,
        $role: role,
        $createdAt: now,
      });
      return { id, name: name || email.split('@')[0], email, role, createdAt: now };
    },

    // Custom REST Functions
    getCustomFunctions() {
      return getCustomFunctionsStmt.all();
    },
    saveCustomFunction(fn) {
      const now = new Date().toISOString();
      const record = {
        $id: fn.id || `fn_${fn.name || Date.now()}`,
        $name: fn.name || 'CustomRestFunction',
        $method: fn.method || 'POST',
        $endpoint: fn.endpoint || 'https://api.kiwihq.internal/v1/custom/endpoint',
        $headersJson: typeof fn.headers === 'string' ? fn.headers : JSON.stringify(fn.headers || {}),
        $payloadJson: typeof fn.payload === 'string' ? fn.payload : JSON.stringify(fn.payload || {}, null, 2),
        $transformCode: fn.transformCode || '',
        $sdl: fn.sdl || '',
        $typescript: fn.typescript || '',
        $lastLatencyMicros: fn.lastLatencyMicros || 0,
        $createdAt: fn.createdAt || now,
        $updatedAt: now,
      };
      upsertCustomFunctionStmt.run(record);
      return record.$id;
    },

    // Query History
    logQueryExecution({ endpointId = null, queryText, status = 'success', latencyMs = 0 }) {
      insertQueryHistoryStmt.run({
        $endpointId: endpointId,
        $queryText: queryText,
        $status: status,
        $latencyMs: latencyMs,
        $executedAt: new Date().toISOString(),
      });
    },
    getQueryHistory(limit = 25) {
      return getQueryHistoryStmt.all(limit);
    },

    // Telemetry & Stats
    logTelemetry({ route, method, statusCode = 200, latencyMicros = 25, simdAccelerated = true }) {
      insertTelemetryStmt.run({
        $route: route,
        $method: method,
        $statusCode: statusCode,
        $latencyMicros: latencyMicros,
        $simdAccelerated: simdAccelerated ? 1 : 0,
        $createdAt: new Date().toISOString(),
      });
    },

    // Plunk Email Verification
    saveVerificationCode({ email, code, provider = 'plunk', ttlMinutes = 15 }) {
      const now = new Date();
      const expiresAt = new Date(now.getTime() + ttlMinutes * 60 * 1000).toISOString();
      insertVerificationStmt.run({
        $email: email,
        $code: code,
        $provider: provider,
        $expiresAt: expiresAt,
        $createdAt: now.toISOString(),
      });
      return { email, expiresAt };
    },
    verifyEmailCode(email, code) {
      const record = findLatestVerificationStmt.get(email || '');
      if (!record) {
        return { verified: false, error: 'No verification code found for this email.' };
      }
      if (new Date(record.expiresAt).getTime() < Date.now()) {
        return { verified: false, error: 'Verification code has expired. Please request a new one.' };
      }
      if (String(record.code).trim() !== String(code).trim()) {
        return { verified: false, error: 'Invalid verification code.' };
      }
      markVerifiedStmt.run(record.id);
      return { verified: true, email: record.email, verifiedAt: new Date().toISOString() };
    },
    getVerificationLogs(limit = 20) {
      return getVerificationLogsStmt.all(limit);
    },

    getDatabaseStats() {
      const counts = {
        users: db.query('SELECT COUNT(*) AS count FROM users').get().count,
        endpoints: db.query('SELECT COUNT(*) AS count FROM endpoints').get().count,
        custom_functions: db.query('SELECT COUNT(*) AS count FROM custom_functions').get().count,
        query_history: db.query('SELECT COUNT(*) AS count FROM query_history').get().count,
        telemetry_logs: db.query('SELECT COUNT(*) AS count FROM telemetry_logs').get().count,
        verification_codes: db.query('SELECT COUNT(*) AS count FROM verification_codes').get().count,
      };
      const avgLatency = db.query('SELECT COALESCE(AVG(latency_micros), 0) AS avg FROM telemetry_logs').get().avg;
      const dbSizeBytes = dbPath !== ':memory:' && fs.existsSync(dbPath) ? fs.statSync(dbPath).size : 0;

      return {
        engine: 'SQLite 3 (bun:sqlite WAL)',
        database_file: dbPath === ':memory:' ? ':memory:' : path.basename(dbPath),
        size_kb: Number((dbSizeBytes / 1024).toFixed(2)),
        tables: counts,
        avg_gateway_latency_micros: Math.round(avgLatency),
      };
    },
  };
}

function seedInitialData(db) {
  const userCount = db.query('SELECT COUNT(*) AS count FROM users').get().count;
  if (userCount === 0 && fs.existsSync(SEED_USERS_PATH)) {
    try {
      const users = JSON.parse(fs.readFileSync(SEED_USERS_PATH, 'utf-8'));
      const stmt = db.prepare(`
        INSERT OR IGNORE INTO users (id, name, email, password_hash, role, created_at)
        VALUES ($id, $name, $email, $passwordHash, $role, $createdAt)
      `);
      for (const u of users) {
        stmt.run({
          $id: u.id,
          $name: u.name,
          $email: u.email,
          $passwordHash: u.passwordHash,
          $role: u.role || 'Frontend Developer',
          $createdAt: u.createdAt || new Date().toISOString(),
        });
      }
    } catch (err) {
      console.warn('Seed users skipped:', err.message);
    }
  }

  const epCount = db.query('SELECT COUNT(*) AS count FROM endpoints').get().count;
  if (epCount === 0 && fs.existsSync(SEED_ENDPOINTS_PATH)) {
    try {
      const endpoints = JSON.parse(fs.readFileSync(SEED_ENDPOINTS_PATH, 'utf-8'));
      const stmt = db.prepare(`
        INSERT OR IGNORE INTO endpoints (id, name, rest_url, http_method, sample_json, generated_sdl, typescript_types, created_at, updated_at)
        VALUES ($id, $name, $restUrl, $httpMethod, $sampleJson, $generatedSdl, $typescript, $createdAt, $updatedAt)
      `);
      for (const ep of endpoints) {
        const now = new Date().toISOString();
        stmt.run({
          $id: ep.id,
          $name: ep.name,
          $restUrl: ep.restUrl,
          $httpMethod: 'GET',
          $sampleJson: ep.sampleJson,
          $generatedSdl: ep.generatedSdl,
          $typescript: ep.typescript || '',
          $createdAt: ep.createdAt || now,
          $updatedAt: now,
        });
      }
    } catch (err) {
      console.warn('Seed endpoints skipped:', err.message);
    }
  }
}

export const kiwiDb = createKiwiDatabase();
