import React, { useState } from 'react';
import HeroSection from '../HeroSection';
import { Cpu, Zap, Layers, ShieldCheck, Check, ArrowRight, HelpCircle, ChevronDown } from 'lucide-react';

const BENCHMARKS = [
  { metric: 'P99 Latency (10k Concurrency)', legacy: '84.6 ms', kiwi: '0.82 ms', gain: '103x Faster' },
  { metric: 'Edge Throughput (per Core)', legacy: '1,420 req/s', kiwi: '18,450 req/s', gain: '13x Higher' },
  { metric: 'Memory Footprint (Resident)', legacy: '380 MB Node.js', kiwi: '14 MB Rust WASM', gain: '96% Smaller' },
  { metric: 'N+1 Query Overfetching', legacy: '32 HTTP Cascades', kiwi: '0 (DataLoader Vector)', gain: 'Eliminated' },
  { metric: 'Manual Schema Handcrafting', legacy: '1,200+ LOC/Service', kiwi: '0 Lines (Automatic AST)', gain: '100% Automated' }
];

const FAQS = [
  {
    q: 'How does Kiwi Engine convert untyped REST JSON into typed GraphQL schemas without boilerplate?',
    a: 'Kiwi inspects heterogeneous REST response samples at the edge using a SIMD-accelerated zero-copy byte scanner. It deduces strict GraphQL scalars (IDs, RFC-3339 DateTimes, Enums, nested Objects) and generates Apollo Federation @key directives automatically.'
  },
  {
    q: 'Does Kiwi Engine cause any latency overhead when proxying requests?',
    a: 'No. The compiler compiles your REST endpoints into a native Rust/WASM binary that evaluates queries in 0.82ms P99 overhead, compared to 80-120ms with traditional Node.js schema stitchers.'
  },
  {
    q: 'Can I export the generated schemas and TypeScript interfaces?',
    a: 'Yes! You can export pure GraphQL SDL files, Apollo Federation subgraphs, TypeScript types, Go structs, or Rust serde models directly from the CLI or workbench.'
  },
  {
    q: 'How does Kiwi eliminate the GraphQL N+1 problem?',
    a: 'Kiwi automatically synthesizes vectorized DataLoaders in memory. When nested relationships (e.g., /orders ➔ /customers) are requested, Kiwi batches individual IDs into a single upstream request (/customers?ids=1,2,3).'
  }
];

export default function PlatformView({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-[#080808] text-white font-sans">
      {/* Hero Section with QuantumHub */}
      <HeroSection onNavigate={onNavigate} />

      {/* Compiler Primitives Matrix */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#292929]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-[13px] font-bold text-[#FF7900] uppercase tracking-wider">
            CORE ENGINE PRIMITIVES
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-2">
            Engineered for Extreme Edge Performance
          </h2>
          <p className="text-[#B0B0B0] mt-2 text-[16px]">
            Replace dozens of fragile REST wrappers with a unified, self-optimizing GraphQL edge compiler.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-[4px] bg-[#171717] border border-[#292929]">
            <div className="w-12 h-12 rounded-[2px] bg-[#FF7900]/10 border border-[#FF7900]/30 text-[#FF7900] flex items-center justify-center mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Zero-Overhead WASM Core</h3>
            <p className="text-[15px] text-[#B0B0B0] leading-relaxed">
              Compiled into pure WebAssembly and native edge targets. Operates at 18,450 req/s with under 14MB resident memory footprint.
            </p>
          </div>

          <div className="p-8 rounded-[4px] bg-[#171717] border border-[#292929]">
            <div className="w-12 h-12 rounded-[2px] bg-[#FF7900]/10 border border-[#FF7900]/30 text-[#FF7900] flex items-center justify-center mb-6">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Vectorized DataLoader Batching</h3>
            <p className="text-[15px] text-[#B0B0B0] leading-relaxed">
              Eliminates the catastrophic N+1 query waterfall by auto-vectorizing relational calls into unified batch fetches.
            </p>
          </div>

          <div className="p-8 rounded-[4px] bg-[#171717] border border-[#292929]">
            <div className="w-12 h-12 rounded-[2px] bg-[#FF7900]/10 border border-[#FF7900]/30 text-[#FF7900] flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Federation 2.0 Subgraph Ready</h3>
            <p className="text-[15px] text-[#B0B0B0] leading-relaxed">
              Produces valid Apollo Federation SDL schemas with @key, @shareable, and @requires directives for multi-team supergraphs.
            </p>
          </div>
        </div>
      </section>

      {/* Live Benchmark Comparison Table */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#292929]">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-mono text-[13px] font-bold text-[#FF7900] uppercase tracking-wider">
            VERIFIED BENCHMARKS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-2">
            Kiwi WASM vs. Legacy Node GraphQL Proxies
          </h2>
        </div>

        <div className="rounded-[4px] border border-[#292929] bg-[#171717] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-[15px]">
              <thead className="bg-[#101010] border-b border-[#292929] text-[13px] font-mono text-[#858585] uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-6 font-medium">Performance Metric</th>
                  <th className="py-4 px-6 text-[#EF4444] font-medium">Legacy Node.js Gateway</th>
                  <th className="py-4 px-6 text-[#FF7900] font-medium">Kiwi Engine (Bun/WASM)</th>
                  <th className="py-4 px-6 text-right font-medium">Advantage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#292929] text-[#B0B0B0]">
                {BENCHMARKS.map((b, i) => (
                  <tr key={i} className="hover:bg-[#101010] transition-colors">
                    <td className="py-4 px-6 font-semibold text-white">{b.metric}</td>
                    <td className="py-4 px-6 text-[#858585]">{b.legacy}</td>
                    <td className="py-4 px-6 text-[#FF7900] font-bold font-mono">{b.kiwi}</td>
                    <td className="py-4 px-6 text-right font-bold text-[#22C55E]">{b.gain}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-[#292929]">
        <div className="text-center mb-12">
          <span className="font-mono text-[13px] font-bold text-[#FF7900] uppercase tracking-wider">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight mt-2">
            Engine Capabilities &amp; Architecture
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-[3px] border border-[#292929] bg-[#171717] overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left text-[16px] font-semibold text-white hover:text-[#FF7900] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#858585] transition-transform ${isOpen ? 'rotate-180 text-[#FF7900]' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-[15px] text-[#B0B0B0] leading-relaxed border-t border-[#292929] pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center border-t border-[#292929]">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
          Ready to Supercharge Your APIs with Kiwi Engine?
        </h2>
        <p className="text-[#B0B0B0] max-w-2xl mx-auto mb-8 text-[16px]">
          Start compiling REST payloads into Apollo Federation subgraphs in seconds with zero configuration.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('workbench')}
            className="px-8 py-3.5 rounded-[2px] font-semibold text-[16px] bg-[#FF7900] text-black hover:bg-[#E66B00] transition-colors"
          >
            Open Developer Workbench →
          </button>
          <button
            onClick={() => onNavigate('docs')}
            className="px-8 py-3.5 rounded-[2px] font-medium text-[16px] bg-[#171717] text-white border border-[#292929] hover:bg-[#202020] transition-colors"
          >
            Read Documentation
          </button>
        </div>
      </section>
    </div>
  );
}
