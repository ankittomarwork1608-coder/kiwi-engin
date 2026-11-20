# 🥝 Kiwi Engine — High-Performance REST ➔ GraphQL Platform

[![Bun](https://img.shields.io/badge/Runtime-Bun_v1.4-F472B6?logo=bun&logoColor=white)](https://bun.sh)
[![React](https://img.shields.io/badge/Frontend-React_18-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_v3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Rust](https://img.shields.io/badge/Backend-Rust_Axum-DEA584?logo=rust&logoColor=black)](https://www.rust-lang.org)
[![Apollo Federation](https://img.shields.io/badge/GraphQL-Federation_2.0-311C87?logo=graphql&logoColor=white)](https://www.apollographql.com)

---

## ⚡ Overview

**Kiwi Engine** is a developer platform and compiler that transforms REST APIs and untyped JSON payloads into unified, Apollo Federation 2.0-compliant GraphQL schemas and strict TypeScript definitions in **sub-millisecond durations** ($\approx 12\text{--}45\,\mu\text{s}$) with zero-copy memory abstractions.

---

## 🎨 Design System & Theme Rules

The visual identity follows a futuristic cyber-reactor aesthetic:
* **Primary Accent:** Kiwi Cyber-Lime (`#B8FF2C`)
* **Backgrounds:** Deep Obsidian (`#090A0F`, `#12151E`, `#1A1F2C`)
* **Borders & Glows:** Neon highlights, sweep scanlines, and animated photon conduits.
* **Canvas Visualizers:** HTML5 requestAnimationFrame dynamic Bezier waveform canvas.

---

## 🏛️ System Architecture

```text
kiwi-portal/
├── backend/                        # Rust Core Backend Engine
│   ├── Cargo.toml                  # Tokio, Axum 0.7, Serde JSON, Tower-HTTP
│   ├── tests/compiler_test.rs      # Rust unit and integration tests
│   └── src/
│       ├── main.rs                 # Server entrypoint (Port 8080) with CORS
│       ├── handlers.rs             # /api/synthesize, /api/health, /api/benchmark
│       └── compiler/
│           ├── mod.rs              # Compiler pipeline coordinator
│           ├── inference.rs        # Recursive JSON AST type deductor
│           ├── sdl.rs              # GraphQL SDL generator with Federation directives
│           └── typescript.rs       # TypeScript interface code generator
├── src/                            # React 18 SPA Frontend
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation header with 6 view tabs
│   │   ├── QuantumHub.jsx          # Centerpiece: Triple orbital reactor & waveform canvas
│   │   ├── WaveformCanvas.jsx      # Canvas 2D sine/cosine wave renderer
│   │   ├── HeroSection.jsx         # Floating AST pills & dynamic kinetic switcher
│   │   └── views/
│   │       ├── PlatformView.jsx    # Hero, benchmarks, primitives, and FAQ
│   │       ├── PlaygroundView.jsx  # Interactive REST-to-GraphQL IDE with live Rust connection
│   │       ├── ArchitectureView.jsx# 4-Phase compiler pipeline visualizer
│   │       ├── FunctionsView.jsx   # Gateway directives & polyglot code generation
│   │       ├── DocsView.jsx        # Searchable developer documentation
│   │       └── AuthView.jsx        # Entropy password meter, TOTP, and FIDO2 radar
├── tests/                          # Bun Test Suite (8 passing tests)
│   ├── presets.test.js             # Validates Stripe, Shopify, GitHub API presets
│   ├── compiler_simulation.test.js # Validates SDL synthesis and directive rules
│   └── backend_contract.test.js    # Validates REST API request/response contracts
├── .vscode/                        # VS Code IDE Settings & Extensions
├── package.json                    # Bun/Vite scripts and dependencies
└── tailwind.config.js              # Kiwi theme color tokens and animations
```

---

## 🚀 Quickstart Guide

### 1. Run the Frontend (React + Bun)
```bash
# Install dependencies (if needed)
bun install

# Start local Vite development server
bun run dev

# Or build static production distribution
bun run build
```
The site runs on `http://localhost:3000` (or `http://localhost:5173`).

---

### 2. Run the Backend (Rust Axum Engine)
```bash
# Enter the backend directory
cd backend

# Run the development server
cargo run

# Or build optimized release binary
cargo run --release
```
The backend boots on **`http://127.0.0.1:8080`**.

---

### 3. Run the Automated Test Suite

Run all tests in milliseconds with Bun's native test runner:
```bash
bun test
```

Output:
```text
bun test v1.4.4
✓ Kiwi Engine Presets Suite > Stripe preset payload [1.77ms]
✓ Kiwi Engine Presets Suite > Shopify preset payload [0.93ms]
✓ Kiwi Engine Presets Suite > GitHub preset payload [0.02ms]
✓ Kiwi Schema Synthesizer Suite > generates valid Apollo Federation schema [1.08ms]
✓ Kiwi Schema Synthesizer Suite > applies @auth directive [0.02ms]
✓ Kiwi Schema Synthesizer Suite > generates strict TypeScript interfaces [0.04ms]
✓ Kiwi Rust Core API Contract Suite > SynthesizeRequest payload contract [1.79ms]
✓ Kiwi Rust Core API Contract Suite > SynthesizeResponse format contract [0.02ms]

 8 pass, 0 fail (Ran 8 tests across 3 files in ~54ms)
```

Run Rust backend tests:
```bash
cd backend
cargo test
```

---

## 📡 API Reference

### `POST /api/synthesize`
Compiles raw JSON into GraphQL SDL and TypeScript.

**Request:**
```json
{
  "name": "PaymentIntent",
  "endpoint": "https://api.stripe.com/v1/payment_intents/pi_123",
  "method": "GET",
  "json": "{\"id\": \"pi_123\", \"amount\": 1099, \"currency\": \"usd\"}",
  "enable_key": true,
  "enable_cache": true,
  "enable_auth": false
}
```

**Response:**
```json
{
  "sdl": "extend schema @link(...) type PaymentIntent @key(fields: \"id\") { ... }",
  "typescript": "export interface PaymentIntent { id: string; amount: number; ... }",
  "compile_time_micros": 32,
  "types_deduced": 1,
  "fields_count": 3,
  "engine": "Kiwi-Rust-Core v2.4 (x86_64/AArch64 SIMD)",
  "simd_accelerated": true
}
```

### `GET /api/health`
Health telemetry and runtime compiler metadata.

### `POST /api/benchmark`
Runs microsecond throughput benchmark pipelines.

---

## 🛠️ VS Code Integration

Pre-configured in `.vscode/`:
- **Recommended Extensions:** Tailwind CSS IntelliSense, rust-analyzer, Prettier.
- **Auto Format:** Configured to format on save.
- **Linked Cargo:** `rust-analyzer` automatically indexes `backend/Cargo.toml`.
