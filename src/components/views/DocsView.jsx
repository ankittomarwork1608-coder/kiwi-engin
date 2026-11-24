import React, { useState } from 'react';
import { BookOpen, Terminal, Code, Settings, Container, Search } from 'lucide-react';

const DOC_TOPICS = [
  { id: 'apiforge_prd', label: '★ APIForge & Ledger PRD Spec', icon: BookOpen },
  { id: 'quickstart', label: '1. Quickstart Guide', icon: Terminal },
  { id: 'installation', label: '2. Installation via Bun / NPM', icon: Code },
  { id: 'config', label: '3. ledger.config.ts Specification', icon: Settings },
  { id: 'docker', label: '4. Docker & Enterprise Deployment', icon: Container }
];

export default function DocsView() {
  const [activeTopic, setActiveTopic] = useState('quickstart');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 font-sans">
      {/* Top Banner */}
      <div className="pb-6 border-b border-[#292929]">
        <span className="font-mono text-[13px] font-bold text-[#FF7900] uppercase tracking-wider">
          TECHNICAL REFERENCE // v2.4 ENTERPRISE
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
          Payment Ledger &amp; Engine Documentation
        </h1>
        <p className="text-[15px] text-[#B0B0B0] mt-1">
          Complete architecture manuals, PRD verification guides, and production deployment references.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
        {/* Left Sidebar Navigation */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#858585] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#101010] border border-[#292929] rounded-[3px] pl-9 pr-3 py-2.5 text-[15px] text-white placeholder-[#858585] focus:border-[#FF7900] outline-none"
            />
          </div>

          <div className="rounded-[4px] border border-[#292929] bg-[#171717] p-2 space-y-1">
            {DOC_TOPICS.map((topic) => {
              const Icon = topic.icon;
              const active = activeTopic === topic.id;
              return (
                <button
                  key={topic.id}
                  onClick={() => setActiveTopic(topic.id)}
                  className={`w-full px-3.5 py-2.5 rounded-[2px] text-[15px] font-medium text-left flex items-center gap-2.5 transition-colors ${
                    active
                      ? 'bg-[#FF7900] text-black font-semibold'
                      : 'text-[#B0B0B0] hover:text-white hover:bg-[#202020]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-black' : 'text-[#FF7900]'}`} />
                  <span>{topic.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="rounded-[4px] border border-[#292929] bg-[#171717] p-6 sm:p-8 space-y-6">
          {activeTopic === 'apiforge_prd' && (
            <div className="space-y-6">
              <div>
                <span className="px-2 py-0.5 text-[11px] font-mono bg-[#FF7900]/10 text-[#FF9F43] border border-[#FF7900]/30 rounded-[2px] font-semibold">
                  PRD Track: PST_PD_175
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
                  APIForge Portal &amp; Payment Ledger PRD Specification
                </h2>
                <p className="text-[15px] text-[#B0B0B0] mt-1">
                  Product Requirements Document (PRD) specification, functional requirements, and verification criteria.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-[3px] bg-[#101010] border border-[#292929]">
                  <div className="text-[15px] font-bold text-white mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-[1px] bg-[#FF7900]"></span>
                    FR-01: JSON Ingestion &amp; Validation
                  </div>
                  <p className="text-[14px] text-[#B0B0B0] leading-relaxed">
                    Accept raw REST payloads via paste, file upload (.json), or live endpoint URL. Validate JSON with syntax checks: <code className="text-[#FF9F43]">"Invalid JSON format. Check syntax for missing quotes or commas."</code>
                  </p>
                </div>

                <div className="p-5 rounded-[3px] bg-[#101010] border border-[#292929]">
                  <div className="text-[15px] font-bold text-white mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-[1px] bg-[#FF7900]"></span>
                    FR-02: Type Deduction &amp; SDL Generation
                  </div>
                  <p className="text-[14px] text-[#B0B0B0] leading-relaxed">
                    Infers String, Int, Float, Boolean, ID, custom object types, and lists. Empty arrays default to <code className="text-[#FF9F43]">[String]</code> with <code className="text-[#FF9F43]"># Review type</code> notation. Handles nulls and recursion depth up to 5.
                  </p>
                </div>

                <div className="p-5 rounded-[3px] bg-[#101010] border border-[#292929]">
                  <div className="text-[15px] font-bold text-white mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-[1px] bg-[#FF7900]"></span>
                    FR-03: Interactive Mock Playground
                  </div>
                  <p className="text-[14px] text-[#B0B0B0] leading-relaxed">
                    Runs client-side mock query execution against active JSON data. Validates requested query fields against the generated schema and flags <code className="text-[#EF4444]">"Cannot query field 'X' on type 'Y'."</code>
                  </p>
                </div>

                <div className="p-5 rounded-[3px] bg-[#101010] border border-[#292929]">
                  <div className="text-[15px] font-bold text-white mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-[1px] bg-[#FF7900]"></span>
                    FR-05: Endpoint Vault &amp; Persistence
                  </div>
                  <p className="text-[14px] text-[#B0B0B0] leading-relaxed">
                    Persists schemas and endpoints in <code className="text-[#FF7900]">localStorage</code> under <code className="text-[#FF7900]">apiforge_endpoint_vault</code>. Supports inline renaming, export (.graphql), copy SDL, delete, and demo data reset.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-[3px] bg-[#101010] border border-[#FF7900]/30">
                <div className="text-[15px] font-bold text-[#FF9F43] mb-1">Active Demo Roles</div>
                <p className="text-[14px] text-[#B0B0B0]">
                  Switch between <strong>Frontend Developer</strong> (quick schema inspection, copy SDL, mock queries) and <strong>API Team Member</strong> (deep directives, Apollo Federation, field annotation, batching) via the workbench top bar.
                </p>
              </div>
            </div>
          )}

          {activeTopic === 'quickstart' && (
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Quickstart: Initialize Ledger in 60s</h2>
              <p className="text-[15px] text-[#B0B0B0] leading-relaxed">
                Initialize the Kiwi compiler proxy and double-entry ledger inside any payment pipeline. Automatically ingests incoming Stripe, Shopify, or banking payloads into reconciled journal entries.
              </p>

              <div className="p-5 rounded-[3px] bg-[#101010] border border-[#292929] font-mono text-xs text-[#B0B0B0] space-y-2">
                <span className="text-[#858585]"># 1. Install CLI globally using Bun</span>
                <div className="text-[#FF7900] font-bold text-sm">$ bun add -g @kiwihq/engine</div>
                
                <span className="text-[#858585] block pt-3"># 2. Initialize project configuration</span>
                <div className="text-[#FF7900] font-bold text-sm">$ kiwi init --preset stripe,shopify</div>

                <span className="text-[#858585] block pt-3"># 3. Start high-performance edge daemon</span>
                <div className="text-[#FF7900] font-bold text-sm">$ kiwi serve --port 8765 --federation</div>
              </div>
            </div>
          )}

          {activeTopic === 'installation' && (
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Installation Guide</h2>
              <p className="text-[15px] text-[#B0B0B0] leading-relaxed">
                Kiwi is packaged as a high-speed CLI and native WebAssembly runtime. You can install it using Bun, NPM, Homebrew, or standalone pre-built binaries.
              </p>

              <div className="p-5 rounded-[3px] bg-[#101010] border border-[#292929] font-mono text-xs text-[#B0B0B0] leading-relaxed space-y-2">
                <div># Install with Bun</div>
                <div className="text-white text-sm font-semibold">$ bun add -d @kiwihq/engine</div>
                <div className="pt-2"># Install with NPM</div>
                <div className="text-white text-sm font-semibold">$ npm install -g @kiwihq/engine</div>
                <div className="pt-2"># Verify installation</div>
                <div className="text-white text-sm font-semibold">$ kiwi --version</div>
                <div className="text-[#FF7900] font-bold text-sm">&gt; kiwi-engine v2.4.0 (darwin-arm64 rust-wasm)</div>
              </div>
            </div>
          )}

          {activeTopic === 'config' && (
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">ledger.config.ts Specification</h2>
              <p className="text-[15px] text-[#B0B0B0] leading-relaxed">
                Configure your upstream REST endpoints, DataLoader batch limits, and Apollo Federation supergraph registry in full type-safety.
              </p>

              <pre className="p-5 rounded-[3px] bg-[#101010] border border-[#292929] font-mono text-xs text-[#FF9F43] overflow-x-auto">
{`import { defineConfig } from '@kiwihq/engine';

export default defineConfig({
  ledgerName: 'enterprise-clearing',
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
      path: '/v1/settlements',
      type: 'Settlement',
      primaryKey: 'id',
    }
  ]
});`}
              </pre>
            </div>
          )}

          {activeTopic === 'docker' && (
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Docker &amp; Enterprise Production Deployment</h2>
              <p className="text-[15px] text-[#B0B0B0] leading-relaxed">
                Deploy Kiwi as a lightweight sidecar container next to your REST backend or Kubernetes gateway.
              </p>

              <pre className="p-5 rounded-[3px] bg-[#101010] border border-[#292929] font-mono text-xs text-[#FF9F43] overflow-x-auto">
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
