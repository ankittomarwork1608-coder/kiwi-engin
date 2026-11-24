# 🥝 Kiwi Engine v2.4 // Real-Time REST-to-GraphQL Compiler & Gateway

[![Bun](https://img.shields.io/badge/Runtime-Bun_v1.4-FF7900?logo=bun&logoColor=white)](https://bun.sh)
[![React](https://img.shields.io/badge/Frontend-React_18-FF7900?logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_v3.4-FF9F43?logo=tailwind-css&logoColor=black)](https://tailwindcss.com)
[![Apollo Federation](https://img.shields.io/badge/GraphQL-Federation_2.0-FF7900?logo=graphql&logoColor=white)](https://www.apollographql.com)
[![Tests](https://img.shields.io/badge/Tests-26_Passing-22C55E?logo=checkmarx&logoColor=white)](#-automated-testing)

---

## ⚡ Executive Summary

**Kiwi Engine** is a high-performance developer platform and edge API gateway designed with a **Premium Black & Orange Fintech Design System**. It ingests heterogeneous REST JSON endpoints, deduces strict GraphQL scalars and Apollo Federation `@key` directives in real-time, provides an interactive **Custom REST API Function Studio**, and persists schemas in a local **Endpoint Vault**.

---

## 🎨 Design Identity: Black & Orange

- **Main Background:** `#080808`
- **Secondary Background:** `#101010`
- **Card Background:** `#171717`
- **Elevated Surfaces:** `#202020`
- **Primary Orange:** `#FF7900`
- **Secondary Orange:** `#FF9F43`
- **Borders:** `#292929`
- **Geometry:** Box rectangle shapes (`rounded-[2px]`), static non-animated high-performance interface.

---

## 🚀 Key Modules & Architecture

```text
kiwi-portal/
├── sample-data.json                 # Seed schema data (Stripe, Shopify, GitHub, User Profile)
├── src/
│   ├── services/
│   │   ├── schemaGenerator.js      # FR-01 & FR-02: Recursive JSON-to-SDL & TypeScript generator
│   │   ├── queryExecutor.js        # FR-03 & BR-03: Client AST query tokenizer, validator & mock proxy
│   │   └── storageService.js       # FR-05: LocalStorage vault manager & session memory quota fallback
│   ├── context/
│   │   └── ToastContext.jsx        # Global reactive toast notification system
│   ├── components/
│   │   ├── Navbar.jsx              # Centered navigation (Platform, Workbench, Architecture, Functions, Docs, Security, Dashboard)
│   │   ├── AppHeader.jsx           # Centered application console header with live gateway status
│   │   ├── Sidebar.jsx             # Collapsible dark enterprise navigation sidebar
│   │   ├── Footer.jsx              # Centered footer navigation links & system health
│   │   ├── QuantumHub.jsx          # Live compiler SIMD benchmark & AST visualizer
│   │   └── views/
│   │       ├── PlatformView.jsx    # System overview, benchmarks & edge primitives
│   │       ├── WorkbenchView.jsx   # 5-tab developer studio (Forge, Custom Function, Playground, Vault, SIMD)
│   │       ├── FunctionsView.jsx   # Custom REST API Function Studio & client SDK generator
│   │       ├── ArchitectureView.jsx# 4-stage pipeline visualization
│   │       ├── DocsView.jsx        # Built-in searchable PRD specification & documentation
│   │       ├── SecurityView.jsx    # Enterprise SOC2 / ISO-27001 policies & token encryption
│   │       ├── DashboardView.jsx   # Real-time API telemetry, throughput & p99 latency
│   │       └── AuthView.jsx        # Centered authentication studio
│   └── App.jsx                     # Root application coordinator
├── backend/
│   └── server.js                   # High-throughput Bun API Gateway running on port 8080
└── tests/                          # 26 automated unit & contract tests (Bun native test runner)
    ├── apiforge_prd.test.js        # Strict PRD FR-01 to FR-05 test suite
    ├── presets.test.js             # API payload integrity tests
    ├── compiler_simulation.test.js # Directives & TypeScript generation tests
    └── backend_contract.test.js    # Gateway contract tests
```

---

## 🧪 Automated Testing

```bash
bun test
```

### Test Results:
```text
bun test v1.4.4
✓ 26 pass
✓ 0 fail
✓ 108 expect() calls
Ran 26 tests across 4 files in ~14ms
```

---

## 💻 How to Run Locally

### 1. Install & Run Frontend
```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Or build production static assets
bun run build
```

### 2. Start Backend API Gateway
```bash
bun run backend/server.js
```
The Kiwi Gateway runs on **`http://127.0.0.1:8080`**.
