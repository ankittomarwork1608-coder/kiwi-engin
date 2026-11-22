# 🥝 APIForge Portal // Kiwi Engine v2.4

[![PRD Track](https://img.shields.io/badge/PRD_Track-PST__PD__175-B8FF2C?logo=graphql&logoColor=black)](sample-data.json)
[![Bun](https://img.shields.io/badge/Runtime-Bun_v1.4-F472B6?logo=bun&logoColor=white)](https://bun.sh)
[![React](https://img.shields.io/badge/Frontend-React_18-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_v3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Rust](https://img.shields.io/badge/Backend-Rust_Axum-DEA584?logo=rust&logoColor=black)](https://www.rust-lang.org)
[![Apollo Federation](https://img.shields.io/badge/GraphQL-Federation_2.0-311C87?logo=graphql&logoColor=white)](https://www.apollographql.com)
[![Tests](https://img.shields.io/badge/Tests-22_Passing-brightgreen?logo=checkmarx&logoColor=white)](#-automated-testing)

---

## ⚡ Executive Summary

**APIForge Portal** is a production-grade developer platform engineered for frontend developers and API teams. It transforms unstructured REST JSON payloads into fully typed **GraphQL SDL (Schema Definition Language)** and **TypeScript definitions** in real-time, provides an **interactive GraphQL Mock Query Playground** with live field validation, and persists all generated schemas in a searchable **Endpoint Vault** backed by `localStorage` with `sample-data.json` fallback.

Built to fulfill 100% of the **PST_PD_175 Product Requirements Document (PRD)** specifications with zero mock buttons or placeholders.

---

## 🚀 Key Modules & Architecture

```text
kiwi-portal/
├── sample-data.json                 # PRD Section 8 schema seed data (Stripe, Shopify, GitHub, User Profile)
├── src/
│   ├── services/
│   │   ├── schemaGenerator.js      # FR-01 & FR-02: Recursive JSON-to-SDL & TypeScript generator
│   │   ├── queryExecutor.js        # FR-03 & BR-03: Client AST query tokenizer, validator & mock proxy
│   │   └── storageService.js       # FR-05: LocalStorage vault manager & session memory quota fallback
│   ├── context/
│   │   └── ToastContext.jsx        # Global reactive toast notification system
│   ├── components/
│   │   ├── Navbar.jsx              # APIForge branding, Active Role Switcher, & reset action
│   │   └── views/
│   │       ├── SchemaForgeView.jsx # Ingest raw REST JSON, file upload (.json), live URL fetch, directives
│   │       ├── QueryPlaygroundView.jsx # Mock query playground, AST validator, query history, run latency
│   │       ├── EndpointVaultView.jsx # Schema repository, search/filter, rename, export .graphql, copy SDL
│   │       ├── PlatformView.jsx    # System architecture, benchmarks, & engine primitives
│   │       ├── ArchitectureView.jsx# 4-stage pipeline visualization
│   │       ├── FunctionsView.jsx   # Gateway directives & code generation
│   │       ├── DocsView.jsx        # Built-in searchable PRD specification & documentation
│   │       └── AuthView.jsx        # Security studio (FIDO2, TOTP, password entropy)
│   └── App.jsx                     # Root application coordinator & constellation canvas
├── backend/                        # High-performance Rust Axum SIMD compiler engine (Port 8080)
└── tests/                          # 22 automated tests (Bun native test runner)
    ├── apiforge_prd.test.js        # Strict PRD FR-01 to FR-05 test suite
    ├── presets.test.js             # API payload integrity tests
    ├── compiler_simulation.test.js # Directives & TypeScript generation tests
    └── backend_contract.test.js    # Rust contract tests
```

---

## 🎯 PRD Feature Matrix & Audit

| Feature | PRD Ref | Status | Implementation Details |
| :--- | :--- | :---: | :--- |
| **REST JSON Input** | FR-01 | ✅ Working | Direct code editor input with auto-formatting |
| **JSON File Upload** | FR-01 | ✅ Working | `.json` drag & drop / file picker reader |
| **JSON Syntax Validation** | Section 12 | ✅ Working | Error banner: `"Invalid JSON format. Check syntax for missing quotes or commas."` |
| **Type Deduction** | FR-02 | ✅ Working | String, Int, Float, Boolean, ID, nested types, and lists |
| **Empty Array Handling** | Section 12 | ✅ Working | Infers `[String]` with note `# Review type: empty array assumed [String]` |
| **Null Value Handling** | Section 16 | ✅ Working | Infers `String` with note `# Review type: null field assumed String` |
| **Recursion Guard** | Section 16 | ✅ Working | Max recursion depth of 5 with warning banner |
| **GraphQL SDL Generation** | FR-02 | ✅ Working | Federation 2.0 `@key`, `@rest`, `@cache`, `@auth` |
| **TypeScript Generation** | FR-02 | ✅ Working | Full TypeScript interfaces with optional fields |
| **Mock Query Playground** | FR-03 | ✅ Working | Interactive query editor with Cmd+Enter execution |
| **Query Field Validation** | BR-03 | ✅ Working | Errors on missing fields: `"Cannot query field 'X' on type 'Y'."` |
| **Query History** | Section 10 | ✅ Working | Stores up to 20 past executed queries |
| **Endpoint Vault** | FR-05 | ✅ Working | Full schema library with live search, filtering, and delete |
| **Inline Renaming** | FR-05 | ✅ Working | Inline edit mode for endpoint naming |
| **Export `.graphql`** | Section 10 | ✅ Working | Downloads clean `.graphql` schema files |
| **Copy Schema / Results**| Section 10 | ✅ Working | One-click clipboard copy with animated visual feedback |
| **LocalStorage Persistence**| Section 8 | ✅ Working | Saved under `apiforge_endpoint_vault` with session memory quota fallback |
| **Reset Demo Data** | Section 4 | ✅ Working | Restores default state from `sample-data.json` |
| **Demo Role Switcher** | Section 4 | ✅ Working | Switch between **Frontend Developer** and **API Team Member** |
| **Toast Notifications** | UI Polish | ✅ Working | Non-intrusive animated toast alert system |
| **Responsive Dark UI** | Section 14 | ✅ Working | Obsidian (`#090A0F`) & Kiwi Cyber-Lime (`#B8FF2C`) |

---

## 👥 Demo Roles (PRD Section 4)

Switch roles instantly from the top navigation bar:
- **Frontend Developer:** Streamlined view focused on rapid schema inspection, one-click SDL copying, and testing mock queries against the backend payloads.
- **API Team Member:** Power view exposing deep schema customization, Apollo Federation 2.0 directives (`@key`, `@rest`, `@cache`, `@auth`), caching TTL controls, and schema governance.

---

## 🧪 Automated Testing

The project includes an end-to-end automated test suite run via Bun:

```bash
bun test
```

### Test Results:
```text
bun test v1.4.4
tests/apiforge_prd.test.js:
  ✓ APIForge PRD: FR-01 JSON Parsing & Validation > should parse valid JSON successfully
  ✓ APIForge PRD: FR-01 JSON Parsing & Validation > should catch invalid JSON syntax and return PRD required error message
  ✓ APIForge PRD: FR-02 Primitive & Complex Type Deduction > should correctly infer Int, Float, String, Boolean, ID and custom Types
  ✓ APIForge PRD: FR-02 Primitive & Complex Type Deduction > should handle empty arrays with fallback and review comment
  ✓ APIForge PRD: FR-02 Primitive & Complex Type Deduction > should handle null values with fallback and review comment
  ✓ APIForge PRD: FR-02 Primitive & Complex Type Deduction > should safeguard against deep recursion exceeding depth 5
  ✓ APIForge PRD: FR-03 & BR-03 Mock Query Execution & Field Validation > should execute mock query and filter payload to only requested fields
  ✓ APIForge PRD: FR-03 & BR-03 Mock Query Execution & Field Validation > should reject invalid query fields with PRD required error message
  ✓ APIForge PRD: FR-05 Storage Service & Vault Persistence > should seed default endpoints from sample data
  ✓ APIForge PRD: FR-05 Storage Service & Vault Persistence > should save a new endpoint, retrieve it, update it, and delete it
  ✓ APIForge PRD: FR-05 Storage Service & Vault Persistence > should handle demo role switching between Frontend Developer and API Team Member

tests/presets.test.js (6 tests passing)
tests/compiler_simulation.test.js (3 tests passing)
tests/backend_contract.test.js (2 tests passing)

22 pass, 0 fail (Ran 22 tests across 4 files in ~77ms)
```

---

## 💻 How to Run Locally

### Prerequisites
- [Bun](https://bun.sh) (v1.0+) or Node.js (v18+)

### 1. Install & Run Frontend
```bash
# Clone or navigate to the repository
cd kiwi-portal

# Install dependencies (if needed)
bun install

# Start development server
bun run dev

# Or build production assets
bun run build
```
Open **`http://localhost:5173`** (or `http://localhost:3000`) in your browser.

### 2. Run Backend Engine (Optional)
If you wish to run the SIMD Rust backend compiler:
```bash
cd backend
cargo run --release
```
The Rust server runs on `http://127.0.0.1:8080`. (Frontend runs autonomously with client-side synthesis when backend is offline).

---

## 🚢 Deployment Readiness

The project is **100% production-ready**:
1. **Static Build:** `bun run build` generates a zero-dependency static bundle inside `dist/`.
2. **Deploy to Vercel / Netlify / Cloudflare Pages:**
   - **Framework Preset:** Vite
   - **Build Command:** `bun run build` (or `npm run build`)
   - **Output Directory:** `dist`
3. **Deploy via Docker:**
   ```bash
   docker build -t apiforge-portal .
   docker run -p 8765:8765 apiforge-portal
   ```
