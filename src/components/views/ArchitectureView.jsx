import React from 'react';
import { Cpu, ArrowDown, Database, Zap, Layers, Network, Terminal } from 'lucide-react';

const PHASES = [
  {
    step: '01',
    name: 'Lexical Ingestion & SIMD Scanner',
    subtitle: 'Zero-Copy Streaming Byte Parser',
    latency: '0.12ms',
    color: 'text-[#FF7900]',
    borderColor: 'border-[#FF7900]/40',
    bgColor: 'bg-[#FF7900]/10',
    description: 'Ingests untyped HTTP/1.1 and HTTP/2 JSON stream chunks without allocating intermediary string heap objects. Operates using AVX-512 / ARM Neon vector instructions to scan field delimiters in parallel.'
  },
  {
    step: '02',
    name: 'Dynamic Type & Scalar Deduction',
    subtitle: 'Automated GraphQL Schema Heuristics',
    latency: '0.24ms',
    color: 'text-[#FF9F43]',
    borderColor: 'border-[#FF9F43]/40',
    bgColor: 'bg-[#FF9F43]/10',
    description: 'Inspects numeric and string formats. Distinguishes ISO-8601 timestamps, UUID/CUID entity IDs, geographic coordinates, and floating currency values, converting them into typed GraphQL custom scalars.'
  },
  {
    step: '03',
    name: 'Vectorized DataLoader Batching',
    subtitle: 'N+1 Cascading Request Killer',
    latency: '0.18ms',
    color: 'text-[#FF7900]',
    borderColor: 'border-[#FF7900]/40',
    bgColor: 'bg-[#FF7900]/10',
    description: 'Identifies nested parent-child foreign keys. Automatically vectors discrete downstream requests into a single batch request (e.g. converting 100 GET /users/:id calls into 1 single GET /users?ids=...).'
  },
  {
    step: '04',
    name: 'Federation Gateway Synthesizer',
    subtitle: 'Apollo Federation v2.0 Subgraphs',
    latency: '0.28ms',
    color: 'text-[#22C55E]',
    borderColor: 'border-[#22C55E]/40',
    bgColor: 'bg-[#22C55E]/10',
    description: 'Generates production-grade SDL files containing @key(fields: "id"), @shareable, and @requires directives, allowing seamless integration into Apollo Router, Hive Gateway, or Grafbase.'
  }
];

export default function ArchitectureView() {
  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 font-sans">
      {/* Header */}
      <div className="pb-6 border-b border-[#292929]">
        <span className="font-mono text-[13px] font-bold text-[#FF7900] uppercase tracking-wider">
          ENGINE INTERNALS // PIPELINE ARCHITECTURE
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
          The 4-Phase Compiler Architecture
        </h1>
        <p className="text-[15px] text-[#B0B0B0] mt-1 leading-relaxed">
          How Kiwi transforms raw, chaotic JSON streams into high-throughput, Apollo-compliant federated GraphQL subgraphs in under 1 millisecond.
        </p>
      </div>

      {/* 4 Steps Timeline */}
      <div className="space-y-6 max-w-4xl mx-auto relative">
        {PHASES.map((phase, idx) => (
          <div
            key={idx}
            className={`p-6 sm:p-8 rounded-[4px] bg-[#171717] border ${phase.borderColor} shadow-sm relative overflow-hidden`}
          >
            {/* Top row */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 rounded-[2px] font-mono text-xs font-extrabold ${phase.bgColor} ${phase.color}`}>
                  PHASE {phase.step}
                </span>
                <h3 className="text-xl font-bold text-white">{phase.name}</h3>
              </div>
              <span className="font-mono text-xs text-[#B0B0B0] px-3 py-1 rounded-[2px] bg-[#101010] border border-[#292929]">
                P99 Overhead: <strong className={phase.color}>{phase.latency}</strong>
              </span>
            </div>

            <p className="font-mono text-xs text-[#858585] mb-3">{phase.subtitle}</p>
            <p className="text-[15px] text-[#B0B0B0] leading-relaxed">{phase.description}</p>
          </div>
        ))}
      </div>

      {/* Deep-Dive Technical Comparison */}
      <div className="mt-16 p-8 rounded-[4px] bg-[#171717] border border-[#292929] max-w-4xl mx-auto">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#FF7900]" />
          <span>SIMD Memory Zero-Copy Model</span>
        </h3>
        <p className="text-[15px] text-[#B0B0B0] leading-relaxed mb-6">
          Traditional JavaScript-based GraphQL gateways allocate millions of small object wrappers during response serialisation, triggering constant V8 garbage collection spikes. Kiwi operates directly on the raw network buffer inside WebAssembly linear memory, reusing pre-allocated arenas and guaranteeing zero heap fragmentation.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
          <div className="p-5 rounded-[3px] bg-[#101010] border border-[#EF4444]/40">
            <div className="text-[#EF4444] font-bold mb-2 text-sm">❌ Legacy Node.js Relay</div>
            <ul className="space-y-2 text-[#858585]">
              <li>• Heap allocations per JSON key</li>
              <li>• V8 Garbage Collection stops: 40-90ms</li>
              <li>• Manual schema boilerplate maintenance</li>
              <li>• Unchecked N+1 waterfall requests</li>
            </ul>
          </div>
          <div className="p-5 rounded-[3px] bg-[#101010] border border-[#FF7900]/40">
            <div className="text-[#FF7900] font-bold mb-2 text-sm">✅ Kiwi Bun + Rust WASM Engine</div>
            <ul className="space-y-2 text-white">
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
