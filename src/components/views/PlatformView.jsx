import React, { useState } from 'react';
import HeroSection from '../HeroSection';
import { KiwiMark } from '../KiwiLogo';
import {
  Zap, Layers, ShieldCheck, ArrowRight, ChevronDown,
  Terminal, Database, Globe, Lock, Gauge, Cpu
} from 'lucide-react';

/* ─── Featured Work / Client-Style Showcase Data ─── */
const SHOWCASE = [
  {
    client: 'Schema Forge',
    category: 'Developer Tooling',
    description: 'Automatic REST-to-GraphQL schema compilation with zero manual SDL handwriting. SIMD-accelerated type inference at the edge.',
    image: '/assets/kiwi-poster-bg.jpg',
    link: 'forge',
    stats: ['0 LOC manual', '100% automated', 'Apollo Fed 2.0'],
  },
  {
    client: 'Query Playground',
    category: 'Interactive Testing',
    description: 'Real-time GraphQL query execution with live schema introspection, syntax highlighting, and performance profiling built in.',
    image: '/assets/kiwi-poster-bg.jpg',
    link: 'playground',
    stats: ['0.82ms P99', 'Live introspection', 'Visual profiler'],
  },
  {
    client: 'Endpoint Vault',
    category: 'API Management',
    description: 'Secure REST endpoint registry with automatic versioning, health monitoring, and one-click GraphQL conversion.',
    image: '/assets/kiwi-poster-bg.jpg',
    link: 'vault',
    stats: ['99.999% uptime', 'Auto-versioning', 'Health checks'],
  },
];

/* ─── Capability Cards ─── */
const CAPABILITIES = [
  {
    icon: Zap,
    title: 'Zero-Overhead WASM Core',
    desc: 'Compiled into pure WebAssembly and native edge targets. 18,450 req/s with 14MB resident memory.',
  },
  {
    icon: Layers,
    title: 'Vectorized DataLoader',
    desc: 'Eliminates the N+1 query waterfall by auto-vectorizing relational calls into batch fetches.',
  },
  {
    icon: ShieldCheck,
    title: 'Federation 2.0 Ready',
    desc: 'Produces valid Apollo Federation SDL schemas with @key, @shareable, and @requires directives.',
  },
  {
    icon: Database,
    title: 'Zero-Copy Byte Scanner',
    desc: 'SIMD-accelerated parser that infers strict GraphQL scalars from heterogeneous REST JSON responses.',
  },
  {
    icon: Globe,
    title: 'Edge-Native Deployment',
    desc: 'Deploy to 300+ global edge PoPs. Cloudflare Workers, Deno Deploy, and Bun runtime support.',
  },
  {
    icon: Lock,
    title: 'SOC2 Type II Enforced',
    desc: 'Cryptographically enforced audit trails, zero-trust authentication, and ISO 27001 compliance.',
  },
];

/* ─── Benchmarks ─── */
const BENCHMARKS = [
  { metric: 'P99 Latency (10k Concurrency)', legacy: '84.6 ms', kiwi: '0.82 ms', gain: '103×' },
  { metric: 'Edge Throughput (per Core)', legacy: '1,420 req/s', kiwi: '18,450 req/s', gain: '13×' },
  { metric: 'Memory Footprint', legacy: '380 MB', kiwi: '14 MB', gain: '96%↓' },
  { metric: 'N+1 Query Overfetching', legacy: '32 cascades', kiwi: '0', gain: '∞' },
  { metric: 'Manual Schema Code', legacy: '1,200+ LOC', kiwi: '0 Lines', gain: '100%' },
];

/* ─── FAQs ─── */
const FAQS = [
  {
    q: 'How does Kiwi convert untyped REST JSON into typed GraphQL schemas?',
    a: 'Kiwi inspects heterogeneous REST response samples using a SIMD-accelerated zero-copy byte scanner. It deduces strict GraphQL scalars (IDs, RFC-3339 DateTimes, Enums, nested Objects) and generates Apollo Federation @key directives automatically.',
  },
  {
    q: 'Does Kiwi Engine cause any latency overhead?',
    a: 'No. The compiler produces a native Rust/WASM binary that evaluates queries in 0.82ms P99, compared to 80–120ms with traditional Node.js schema stitchers.',
  },
  {
    q: 'Can I export the generated schemas?',
    a: 'Yes — pure GraphQL SDL files, Apollo Federation subgraphs, TypeScript types, Go structs, or Rust serde models directly from the CLI or workbench.',
  },
  {
    q: 'How does Kiwi eliminate the GraphQL N+1 problem?',
    a: 'Kiwi automatically synthesizes vectorized DataLoaders in memory. When nested relationships are requested, Kiwi batches individual IDs into a single upstream request.',
  },
];

export default function PlatformView({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [hoveredShowcase, setHoveredShowcase] = useState(null);

  return (
    <div className="bg-[#080808] text-white font-sans">
      {/* ═══════ CINEMATIC HERO ═══════ */}
      <HeroSection onNavigate={onNavigate} />

      {/* ═══════ FEATURED WORK SHOWCASE — Vivid Motion Grid ═══════ */}
      <section className="py-24 px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto">
        {/* Section header — editorial style */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
          <div>
            <span className="text-[13px] font-mono text-white/40 uppercase tracking-[0.2em] block mb-3">
              Featured work
            </span>
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Engine<br />
              <em className="italic text-[#FF7900]">Capabilities</em>
            </h2>
          </div>
          <button
            onClick={() => onNavigate('workbench')}
            className="text-[14px] font-mono text-white/50 hover:text-[#FF7900] transition-colors flex items-center gap-2 self-start sm:self-auto"
          >
            <span>View all tools</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Showcase cards — cinematic image + overlay */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SHOWCASE.map((item, i) => (
            <button
              key={i}
              onClick={() => onNavigate(item.link)}
              onMouseEnter={() => setHoveredShowcase(i)}
              onMouseLeave={() => setHoveredShowcase(null)}
              className="group relative aspect-[16/10] rounded-none overflow-hidden bg-[#101010] border border-[#292929] hover:border-[#FF7900]/40 transition-all duration-300 text-left"
            >
              {/* Background image */}
              <img
                src={item.image}
                alt={item.client}
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                  hoveredShowcase === i ? 'scale-110' : 'scale-100'
                }`}
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/45 to-transparent" />

              {/* Logo overlay — upper center */}
              <div className="absolute inset-0 pb-24 flex items-center justify-center opacity-25 group-hover:opacity-45 transition-opacity duration-300">
                <KiwiMark className="w-12 h-12" color="#FF7900" />
              </div>

              {/* Content overlay — bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <span className="text-[11px] font-mono text-[#FF7900]/70 uppercase tracking-[0.15em] block mb-1.5">
                  {item.category}
                </span>
                <h3
                  className="text-2xl sm:text-3xl text-white mb-2 tracking-tight"
                  style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                >
                  {item.client}
                </h3>
                <p className="text-[13px] text-white/55 leading-relaxed mb-3 line-clamp-2">
                  {item.description}
                </p>

                {/* Stat chips */}
                <div className="flex flex-wrap gap-2">
                  {item.stats.map((s, j) => (
                    <span
                      key={j}
                      className="px-2.5 py-1 text-[10px] font-mono font-bold text-white/70 bg-white/8 backdrop-blur-sm border border-white/10 rounded-none uppercase tracking-wider"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover arrow indicator */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-none bg-white/10 backdrop-blur-sm border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowRight className="w-4 h-4 text-white" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ═══════ CAPABILITIES GRID — Editorial Cards ═══════ */}
      <section className="py-24 px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto border-t border-[#292929]">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
          <div>
            <span className="text-[13px] font-mono text-white/40 uppercase tracking-[0.2em] block mb-3">
              Core engine primitives
            </span>
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Engineered for<br />
              <em className="italic text-[#FF7900]">Performance</em>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#292929] rounded-[3px] overflow-hidden">
          {CAPABILITIES.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <div
                key={i}
                className="p-8 sm:p-10 bg-[#101010] hover:bg-[#171717] transition-colors duration-300 group"
              >
                <div className="w-11 h-11 rounded-[2px] bg-[#FF7900]/10 border border-[#FF7900]/25 text-[#FF7900] flex items-center justify-center mb-6 group-hover:bg-[#FF7900]/20 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 tracking-tight">{cap.title}</h3>
                <p className="text-[14px] text-white/50 leading-relaxed">{cap.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══════ BENCHMARK COMPARISON TABLE ═══════ */}
      <section className="py-24 px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto border-t border-[#292929]">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
          <div>
            <span className="text-[13px] font-mono text-white/40 uppercase tracking-[0.2em] block mb-3">
              Verified benchmarks
            </span>
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Kiwi WASM vs.<br />
              <em className="italic text-[#FF7900]">Legacy</em> Proxies
            </h2>
          </div>
        </div>

        <div className="rounded-[3px] border border-[#292929] bg-[#101010] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead className="bg-[#080808] border-b border-[#292929] text-[11px] font-mono text-white/35 uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-6 font-medium">Metric</th>
                  <th className="py-4 px-6 font-medium text-[#EF4444]/70">Legacy</th>
                  <th className="py-4 px-6 font-medium text-[#FF7900]">Kiwi</th>
                  <th className="py-4 px-6 text-right font-medium">Δ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#292929]/60">
                {BENCHMARKS.map((b, i) => (
                  <tr key={i} className="hover:bg-[#171717] transition-colors">
                    <td className="py-4 px-6 font-medium text-white/90">{b.metric}</td>
                    <td className="py-4 px-6 text-white/35 font-mono">{b.legacy}</td>
                    <td className="py-4 px-6 text-[#FF7900] font-bold font-mono">{b.kiwi}</td>
                    <td className="py-4 px-6 text-right font-bold text-[#22C55E] font-mono">{b.gain}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══════ FAQ SECTION ═══════ */}
      <section className="py-24 px-6 sm:px-10 lg:px-16 max-w-[900px] mx-auto border-t border-[#292929]">
        <div className="mb-14">
          <span className="text-[13px] font-mono text-white/40 uppercase tracking-[0.2em] block mb-3">
            Questions & answers
          </span>
          <h2
            className="text-4xl sm:text-5xl tracking-tight text-white"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            Engine<br />
            <em className="italic text-[#FF7900]">FAQ</em>
          </h2>
        </div>

        <div className="space-y-px">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="border-b border-[#292929] transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full py-6 flex items-start justify-between text-left text-[16px] font-medium text-white/80 hover:text-white transition-colors gap-4"
                >
                  <span className="leading-relaxed">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-white/30 shrink-0 mt-1.5 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#FF7900]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-6 text-[15px] text-white/45 leading-relaxed pr-8">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══════ BOTTOM CTA — Cinematic Full-Width ═══════ */}
      <section className="relative py-32 px-6 sm:px-10 lg:px-16 overflow-hidden">
        {/* Background poster echo */}
        <img
          src="/assets/kiwi-poster-bg.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-[#080808]/60" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <KiwiMark className="w-10 h-10 mx-auto mb-6" color="#FF7900" />
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white mb-6"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            Ready to <em className="italic text-[#FF7900]">supercharge</em><br />your APIs?
          </h2>
          <p className="text-base text-white/50 max-w-xl mx-auto mb-10 leading-relaxed">
            Start compiling REST payloads into Apollo Federation subgraphs in seconds. Zero configuration required.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('workbench')}
              className="px-8 py-4 rounded-[2px] font-semibold text-[16px] bg-[#FF7900] text-black hover:bg-[#E66B00] transition-colors flex items-center gap-2"
            >
              <span>Open Developer Workbench</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('login')}
              className="px-8 py-4 rounded-[2px] font-medium text-[16px] bg-white/8 backdrop-blur-sm text-white border border-white/15 hover:bg-white/15 transition-colors"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
