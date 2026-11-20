import React from 'react';
import { Cpu, ArrowDown, Database, Zap, Layers, Network, Terminal } from 'lucide-react';

const PHASES = [
  {
    step: '01',
    name: 'Lexical Ingestion & SIMD Scanner',
    subtitle: 'Zero-Copy Streaming Byte Parser',
    latency: '0.12ms',
    color: 'text-kiwi',
    borderColor: 'border-kiwi/40',
    bgColor: 'bg-kiwi/10',
    description: 'Ingests untyped HTTP/1.1 and HTTP/2 JSON stream chunks without allocating intermediary string heap objects. Operates using AVX-512 / ARM Neon vector instructions to scan field delimiters in parallel.'
  },
  {
    step: '02',
    name: 'Dynamic Type & Scalar Deduction',
    subtitle: 'Automated GraphQL Schema Heuristics',
    latency: '0.24ms',
    color: 'text-sky-400',
    borderColor: 'border-sky-400/40',
    bgColor: 'bg-sky-400/10',
    description: 'Inspects numeric and string formats. Distinguishes ISO-8601 timestamps, UUID/CUID entity IDs, geographic coordinates, and floating currency values, converting them into typed GraphQL custom scalars.'
  },
  {
    step: '03',
    name: 'Vectorized DataLoader Batching',
    subtitle: 'N+1 Cascading Request Killer',
    latency: '0.18ms',
    color: 'text-purple-400',
    borderColor: 'border-purple-400/40',
    bgColor: 'bg-purple-400/10',
    description: 'Identifies nested parent-child foreign keys. Automatically vectors discrete downstream requests into a single batch request (e.g. converting 100 GET /users/:id calls into 1 single GET /users?ids=...).'
  },
  {
    step: '04',
    name: 'Federation Gateway Synthesizer',
    subtitle: 'Apollo Federation v2.0 Subgraphs',
    latency: '0.28ms',
    color: 'text-emerald-400',
    borderColor: 'border-emerald-400/40',
    bgColor: 'bg-emerald-400/10',
    description: 'Generates production-grade SDL files containing @key(fields: "id"), @shareable, and @requires directives, allowing seamless integration into Apollo Router, Hive Gateway, or Grafbase.'
  }
];

export default function ArchitectureView() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="font-mono text-xs font-bold text-kiwi uppercase tracking-widest">
          Engine Internals
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
          The 4-Phase Compiler Architecture
        </h1>
        <p className="text-zinc-400 mt-3 text-sm sm:text-base leading-relaxed">
          How Kiwi transforms raw, chaotic JSON streams into high-throughput, Apollo-compliant federated GraphQL subgraphs in under 1 millisecond.
        </p>
      </div>

      {/* 4 Steps Timeline */}
      <div className="space-y-6 max-w-4xl mx-auto relative">
        {PHASES.map((phase, idx) => (
          <div
            key={idx}
            className={`p-6 sm:p-8 rounded-xl bg-[#0c0e16] border ${phase.borderColor} shadow-xl relative overflow-hidden transition-all hover:scale-[1.01]`}
          >
            {/* Top row */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 rounded font-mono text-xs font-extrabold ${phase.bgColor} ${phase.color}`}>
                  PHASE {phase.step}
                </span>
                <h3 className="text-xl font-bold text-white">{phase.name}</h3>
              </div>
              <span className="font-mono text-xs text-zinc-400 px-3 py-1 rounded bg-[#131622] border border-[#22283a]">
                P99 Overhead: <strong className={phase.color}>{phase.latency}</strong>
              </span>
            </div>

            <p className="font-mono text-xs text-zinc-500 mb-3">{phase.subtitle}</p>
            <p className="text-sm text-zinc-300 leading-relaxed">{phase.description}</p>
          </div>
        ))}
      </div>

      {/* Deep-Dive Technical Comparison */}
      <div className="mt-16 p-8 rounded-2xl bg-[#0a0c13] border border-[#1f2433] max-w-4xl mx-auto">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-kiwi" />
          <span>SIMD Memory Zero-Copy Model</span>
        </h3>
        <p className="text-sm text-zinc-400 leading-relaxed mb-6">
          Traditional JavaScript-based GraphQL gateways allocate millions of small object wrappers during response serialisation, triggering constant V8 garbage collection spikes. Kiwi operates directly on the raw network buffer inside WebAssembly linear memory, reusing pre-allocated arenas and guaranteeing zero heap fragmentation.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
          <div className="p-4 rounded-lg bg-[#07080d] border border-rose-500/30">
            <div className="text-rose-400 font-bold mb-2">❌ Legacy Node.js Relay</div>
            <ul className="space-y-1.5 text-zinc-400">
              <li>• Heap allocations per JSON key</li>
              <li>• V8 Garbage Collection stops: 40-90ms</li>
              <li>• Manual schema boilerplate maintenance</li>
              <li>• Unchecked N+1 waterfall requests</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-[#07080d] border border-kiwi/40">
            <div className="text-kiwi font-bold mb-2">✅ Kiwi Bun + Rust WASM Engine</div>
            <ul className="space-y-1.5 text-zinc-300">
              <li>• Zero-copy linear memory buffers</li>
              <li>• Deterministic execution: 0.82ms P99</li>
              <li>• Automated AST scalar deduction</li>
              <li>• Auto-vectorized DataLoader batching</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
