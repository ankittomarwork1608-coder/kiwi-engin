-- ============================================================================
-- Kiwi Engine v2.4 — Relational SQL Schema (SQLite)
-- Powers Users, Endpoint Vault, Custom REST Functions, Query History & Telemetry
-- ============================================================================

PRAGMA foreign_keys = ON;

-- 1. Developer & Team Accounts
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'Frontend Developer',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- 2. Endpoint Vault (REST -> GraphQL SDL & TypeScript Repository)
CREATE TABLE IF NOT EXISTS endpoints (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  rest_url TEXT NOT NULL,
  http_method TEXT NOT NULL DEFAULT 'GET',
  sample_json TEXT NOT NULL,
  generated_sdl TEXT NOT NULL,
  typescript_types TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_endpoints_created ON endpoints(created_at DESC);

-- 3. Custom REST API Functions Studio
CREATE TABLE IF NOT EXISTS custom_functions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  method TEXT NOT NULL DEFAULT 'POST',
  endpoint TEXT NOT NULL,
  headers_json TEXT NOT NULL DEFAULT '{}',
  payload_json TEXT NOT NULL DEFAULT '{}',
  transform_code TEXT NOT NULL DEFAULT '',
  generated_sdl TEXT NOT NULL DEFAULT '',
  typescript_types TEXT NOT NULL DEFAULT '',
  last_latency_micros INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- 4. GraphQL Mock Query Execution History
CREATE TABLE IF NOT EXISTS query_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  endpoint_id TEXT,
  query_text TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'success',
  latency_ms REAL NOT NULL DEFAULT 0,
  executed_at TEXT NOT NULL,
  FOREIGN KEY (endpoint_id) REFERENCES endpoints(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_query_history_executed ON query_history(executed_at DESC);

-- 5. Gateway Request & Performance Telemetry Logs
CREATE TABLE IF NOT EXISTS telemetry_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  route TEXT NOT NULL,
  method TEXT NOT NULL,
  status_code INTEGER NOT NULL,
  latency_micros INTEGER NOT NULL,
  simd_accelerated INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_telemetry_created ON telemetry_logs(created_at DESC);

-- 6. Plunk Email Verification Codes & Audit Log
CREATE TABLE IF NOT EXISTS verification_codes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  code TEXT NOT NULL,
  verified INTEGER NOT NULL DEFAULT 0,
  provider TEXT NOT NULL DEFAULT 'plunk',
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_verification_email ON verification_codes(email, created_at DESC);
