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
    q: 'How does Kiwi convert untyped REST JSON into typed GraphQL schemas without boilerplate?',
    a: 'Kiwi inspects heterogeneous REST response samples at the edge using a SIMD-accelerated zero-copy byte scanner. It deduces strict GraphQL scalars (IDs, RFC-3339 DateTimes, Enums, nested Objects) and generates Apollo Federation @key directives automatically.'
  },
  {
    q: 'Does Kiwi cause any latency overhead when proxying requests?',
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
    <div>
      {/* Hero Section with Centerpiece */}
      <HeroSection onNavigate={onNavigate} />

      {/* Compiler Primitives Matrix */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#1b202e]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-kiwi uppercase tracking-widest">
            Core Engine Primitives
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            Engineered for Extreme Edge Performance
          </h2>
          <p className="text-zinc-400 mt-3 text-base">
            Replace dozens of fragile REST wrappers with a unified, self-optimizing GraphQL edge compiler.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-[#0d1018] border border-[#1f2433] hover:border-kiwi/40 transition group">
            <div className="w-10 h-10 rounded-lg bg-kiwi/10 border border-kiwi/30 text-kiwi flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Zero-Overhead WASM Core</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Compiled into pure WebAssembly and native edge targets. Operates at 18,450 req/s with under 14MB resident memory footprint.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#0d1018] border border-[#1f2433] hover:border-kiwi/40 transition group">
            <div className="w-10 h-10 rounded-lg bg-sky-400/10 border border-sky-400/30 text-sky-400 flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Vectorized DataLoader Batching</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Eliminates the catastrophic N+1 query waterfall by auto-vectorizing relational calls into unified batch fetches.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#0d1018] border border-[#1f2433] hover:border-kiwi/40 transition group">
            <div className="w-10 h-10 rounded-lg bg-purple-400/10 border border-purple-400/30 text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Federation 2.0 Subgraph Ready</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Produces valid Apollo Federation SDL schemas with @key, @shareable, and @requires directives for multi-team supergraphs.
            </p>
          </div>
        </div>
      </section>

      {/* Live Benchmark Comparison Table */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#1b202e]">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-mono text-xs font-bold text-kiwi uppercase tracking-widest">
            Verified Benchmarks
          </span>
          <h2 className="text-3xl font-extrabold text-white mt-2">
            Kiwi WASM vs. Legacy Node GraphQL Proxies
          </h2>
        </div>

        <div className="rounded-xl border border-[#1f2433] bg-[#0c0e16] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-[#121622] border-b border-[#1f2433] text-zinc-400 uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-5">Performance Metric</th>
                  <th className="py-3.5 px-5 text-rose-400">Legacy Node.js Gateway</th>
                  <th className="py-3.5 px-5 text-kiwi">Kiwi Engine (Bun/WASM)</th>
                  <th className="py-3.5 px-5 text-right">Advantage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1b202e] text-zinc-300">
                {BENCHMARKS.map((b, i) => (
                  <tr key={i} className="hover:bg-[#111420] transition">
                    <td className="py-3.5 px-5 font-semibold text-white">{b.metric}</td>
                    <td className="py-3.5 px-5 text-rose-300">{b.legacy}</td>
                    <td className="py-3.5 px-5 text-kiwi font-bold">{b.kiwi}</td>
                    <td className="py-3.5 px-5 text-right font-bold text-emerald-400">{b.gain}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-[#1b202e]">
        <div className="text-center mb-12">
          <span className="font-mono text-xs font-bold text-kiwi uppercase tracking-widest">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl font-extrabold text-white mt-2">
            Everything You Need to Know
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-lg border border-[#1f2433] bg-[#0c0e16] overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left text-sm font-semibold text-white hover:text-kiwi transition"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform ${isOpen ? 'rotate-180 text-kiwi' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs text-zinc-400 leading-relaxed border-t border-[#1a1f2e] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-2xl bg-gradient-to-r from-[#0e121d] via-[#101422] to-[#0d101a] border border-kiwi/30 p-8 sm:p-12 text-center overflow-hidden shadow-[0_0_50px_rgba(184,255,44,0.1)]">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Ready to Supercharge Your APIs?
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto mb-8 text-sm sm:text-base">
            Start compiling REST payloads into Apollo Federation subgraphs in seconds with zero configuration.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('playground')}
              className="px-6 py-3 rounded-lg font-semibold text-sm bg-kiwi text-black hover:bg-kiwi-bright transition shadow-[0_0_25px_rgba(184,255,44,0.3)]"
            >
              Open Interactive Workbench →
            </button>
            <button
              onClick={() => onNavigate('docs')}
              className="px-6 py-3 rounded-lg font-semibold text-sm bg-[#151926] text-white border border-[#272e42] hover:border-kiwi/40 transition"
            >
              Read Documentation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
