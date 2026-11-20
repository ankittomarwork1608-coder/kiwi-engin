# Kiwi Engine — Rust Core Backend (`kiwi-engine-server`)

High-performance Rust compiler and API gateway that converts REST APIs and JSON payloads into unified GraphQL schemas and TypeScript definitions with sub-millisecond latency.

---

## ⚡ Features

- **Microsecond Ingestion:** Parses arbitrary JSON payloads into strongly typed AST representations.
- **SIMD Scalar Deduction:** Automatically detects UUIDs, RFC-3339 timestamps (`DateTime`), integers, floating points, nested structs, and list types.
- **Apollo Federation 2.0:** Emits valid GraphQL SDL with `@link`, `@key`, `@shareable`, `@rest`, `@cache`, and `@auth` directives.
- **Polyglot Output:** Generates matching TypeScript type definitions alongside GraphQL SDL.
- **Native Tokio + Axum Server:** Multi-threaded asynchronous request handling with CORS support for React/Vite frontends.

---

## 🚀 Quickstart

### 1. Prerequisites
Ensure you have the Rust toolchain installed:
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
source "$HOME/.cargo/env"
```

### 2. Run the Development Server
```bash
cd backend
cargo run
```
The server will boot on `http://127.0.0.1:8080`.

### 3. Build for Production (Maximum Performance)
```bash
cargo build --release
./target/release/kiwi-engine-server
```

---

## 📡 API Endpoints

### `POST /api/synthesize`
Synthesizes REST input into GraphQL SDL and TypeScript.

**Request Body:**
```json
{
  "name": "PaymentIntent",
  "endpoint": "https://api.stripe.com/v1/payment_intents/pi_123",
  "method": "GET",
  "json": "{\"id\": \"pi_123\", \"amount\": 2000, \"currency\": \"usd\"}",
  "enable_key": true,
  "enable_cache": true,
  "enable_auth": false
}
```

**Response Body:**
```json
{
  "sdl": "extend schema ... type PaymentIntent @key(fields: \"id\") { ... }",
  "typescript": "export interface PaymentIntent { ... }",
  "compile_time_micros": 38,
  "types_deduced": 1,
  "fields_count": 3,
  "engine": "Kiwi-Rust-Core v2.4 (x86_64/AArch64 SIMD)",
  "simd_accelerated": true
}
```

### `GET /api/health`
Returns runtime status and compiler optimization metadata.

### `POST /api/benchmark`
Runs microsecond compiler pipeline benchmarks.
