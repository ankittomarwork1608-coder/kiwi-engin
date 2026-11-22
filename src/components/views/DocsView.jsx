import React, { useState } from 'react';
import { BookOpen, Terminal, Code, Settings, Container, Search } from 'lucide-react';

const DOC_TOPICS = [
  { id: 'apiforge_prd', label: '★ APIForge Portal PRD Spec', icon: BookOpen },
  { id: 'quickstart', label: '1. Quickstart Guide', icon: Terminal },
  { id: 'installation', label: '2. Installation via Bun / NPM', icon: Code },
  { id: 'config', label: '3. kiwi.config.ts Specification', icon: Settings },
  { id: 'docker', label: '4. Docker & Kubernetes Deployment', icon: Container }
];

export default function DocsView() {
  const [activeTopic, setActiveTopic] = useState('quickstart');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="mb-8">
        <span className="font-mono text-xs font-bold text-kiwi uppercase tracking-widest">
          Documentation // v2.4 GA
        </span>
        <h1 className="text-3xl font-extrabold text-white mt-1">
          Kiwi Engine Technical Reference
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8">
        
        {/* Left Sidebar Navigation */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search docs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0c0e16] border border-[#1f2433] rounded-lg pl-9 pr-3 py-2 text-xs font-mono text-zinc-300 focus:border-kiwi outline-none"
            />
          </div>

          <div className="rounded-xl border border-[#1f2433] bg-[#0c0e16] p-2 space-y-1">
            {DOC_TOPICS.map((topic) => {
              const Icon = topic.icon;
              const active = activeTopic === topic.id;
              return (
                <button
                  key={topic.id}
                  onClick={() => setActiveTopic(topic.id)}
                  className={`w-full px-3 py-2 rounded-lg text-xs font-medium text-left flex items-center gap-2 transition ${
                    active
                      ? 'bg-kiwi text-black font-semibold shadow-[0_0_15px_rgba(184,255,44,0.3)]'
                      : 'text-zinc-400 hover:text-white hover:bg-[#141826]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-black' : 'text-kiwi'}`} />
                  <span>{topic.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="rounded-xl border border-[#1f2433] bg-[#0c0e16] p-6 sm:p-8 space-y-6">
          {activeTopic === 'apiforge_prd' && (
            <div className="space-y-6">
              <div>
                <span className="px-2 py-0.5 text-[10px] font-mono bg-kiwi/10 text-kiwi border border-kiwi/20 rounded">
                  PRD Track: PST_PD_175
                </span>
                <h2 className="text-2xl font-bold text-white mt-2">APIForge Portal: REST-to-GraphQL SDL &amp; Mock Playground</h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Product Requirements Document (PRD) specification, functional requirements, and verification criteria.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#07080d] border border-[#1f2433]">
                  <div className="text-xs font-bold text-white mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-kiwi"></span>
                    FR-01: JSON Ingestion &amp; Validation
                  </div>
                  <p className="text-xs text-zinc-400">
                    Accept raw REST payloads via paste, file upload (.json), or live endpoint URL. Validate JSON with syntax checks: <code className="text-amber-300">"Invalid JSON format. Check syntax for missing quotes or commas."</code>
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#07080d] border border-[#1f2433]">
                  <div className="text-xs font-bold text-white mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-kiwi"></span>
                    FR-02: Type Deduction &amp; SDL Generation
                  </div>
                  <p className="text-xs text-zinc-400">
                    Infers String, Int, Float, Boolean, ID, custom object types, and lists. Empty arrays default to <code className="text-amber-300">[String]</code> with <code className="text-amber-300"># Review type</code> notation. Handles nulls and recursion depth up to 5.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#07080d] border border-[#1f2433]">
                  <div className="text-xs font-bold text-white mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-kiwi"></span>
                    FR-03: Interactive Mock Playground
                  </div>
                  <p className="text-xs text-zinc-400">
                    Runs client-side mock query execution against active JSON data. Validates requested query fields against the generated schema and flags <code className="text-rose-400">"Cannot query field 'X' on type 'Y'."</code>
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#07080d] border border-[#1f2433]">
                  <div className="text-xs font-bold text-white mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-kiwi"></span>
                    FR-05: Endpoint Vault &amp; Persistence
                  </div>
                  <p className="text-xs text-zinc-400">
                    Persists schemas and endpoints in <code className="text-kiwi">localStorage</code> under <code className="text-kiwi">apiforge_endpoint_vault</code>. Supports inline renaming, export (.graphql), copy SDL, delete, and demo data reset.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#07080d] border border-kiwi/20">
                <div className="text-xs font-bold text-kiwi mb-1">Active Demo Roles</div>
                <p className="text-xs text-zinc-300">
                  Switch between <strong>Frontend Developer</strong> (quick schema inspection, copy SDL, mock queries) and <strong>API Team Member</strong> (deep directives, Apollo Federation, field annotation, batching) via the top navigation bar.
                </p>
              </div>
            </div>
          )}
          {activeTopic === 'quickstart' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Quickstart: From Zero to GraphQL in 60s</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Initialize a new Kiwi compiler proxy inside any existing REST repository. Kiwi automatically watches incoming traffic or OpenAPI specs and compiles live GraphQL SDL definitions.
              </p>

              <div className="p-4 rounded-lg bg-[#07080d] border border-[#1f2433] font-mono text-xs text-zinc-300">
                <span className="text-zinc-500"># 1. Install Kiwi CLI globally using Bun</span>
                <div className="text-kiwi font-bold mt-1">$ bun add -g @kiwihq/engine</div>
                
                <span className="text-zinc-500 block mt-4"># 2. Initialize project configuration</span>
                <div className="text-kiwi font-bold mt-1">$ kiwi init --preset stripe,shopify</div>

                <span className="text-zinc-500 block mt-4"># 3. Start high-performance edge daemon</span>
                <div className="text-kiwi font-bold mt-1">$ kiwi serve --port 8765 --federation</div>
              </div>
            </div>
          )}

          {activeTopic === 'installation' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Installation Guide</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Kiwi is packaged as a high-speed CLI and native WebAssembly runtime. You can install it using Bun, NPM, Homebrew, or standalone pre-built binaries.
              </p>

              <div className="p-4 rounded-lg bg-[#07080d] border border-[#1f2433] font-mono text-xs text-emerald-300/90 leading-relaxed">
                <div># Install with Bun</div>
                <div className="text-white">$ bun add -d @kiwihq/engine</div>
                <div className="mt-3"># Install with NPM</div>
                <div className="text-white">$ npm install -g @kiwihq/engine</div>
                <div className="mt-3"># Verify installation</div>
                <div className="text-white">$ kiwi --version</div>
                <div className="text-kiwi font-bold">&gt; kiwi-engine v2.4.0 (darwin-arm64 rust-wasm)</div>
              </div>
            </div>
          )}

          {activeTopic === 'config' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">kiwi.config.ts Specification</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Configure your upstream REST endpoints, DataLoader batch limits, and Apollo Federation supergraph registry in full type-safety.
              </p>

              <pre className="p-4 rounded-lg bg-[#07080d] border border-[#1f2433] font-mono text-xs text-emerald-300/90 overflow-x-auto">
{`import { defineConfig } from '@kiwihq/engine';

export default defineConfig({
  subgraphName: 'billing-service',
  federationVersion: '2.0',
  port: 8765,
  cache: {
    redis: 'redis://127.0.0.1:6379',
    defaultTtl: 300,
  },
  batching: {
    maxBatchSize: 100,
    windowMs: 5,
  },
  routes: [
    {
      path: '/v1/customers',
      type: 'Customer',
      primaryKey: 'id',
    }
  ]
});`}
              </pre>
            </div>
          )}

          {activeTopic === 'docker' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Docker &amp; Production Deployment</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Deploy Kiwi as a lightweight sidecar container next to your REST backend or Kubernetes gateway.
              </p>

              <pre className="p-4 rounded-lg bg-[#07080d] border border-[#1f2433] font-mono text-xs text-emerald-300/90 overflow-x-auto">
{`FROM oven/bun:alpine AS builder
WORKDIR /app
COPY package.json bun.lockb ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

FROM scratch
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 8765
CMD ["kiwi-engine", "--listen", "0.0.0.0:8765"]`}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
