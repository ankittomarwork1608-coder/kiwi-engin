import React, { useState, useEffect } from 'react';
import QuantumHub from './QuantumHub';
import { ArrowRight, Copy, Check, Terminal, Sparkles, Shield, Cpu } from 'lucide-react';

const DYNAMIC_WORDS = [
  '0.82ms',
  'Zero N+1',
  'Pure Rust WASM',
  '1 Single Click',
  'Apollo Federation',
  'Zero Boilerplate'
];

export default function HeroSection({ onNavigate }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % DYNAMIC_WORDS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const copyCli = () => {
    navigator.clipboard.writeText('bun add -g @kiwihq/engine');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Floating Kinetic AST Tokens */}
      <div className="hidden lg:block absolute top-12 left-6 px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#0e111a]/80 backdrop-blur-md border border-kiwi/30 text-kiwi shadow-xl animate-float pointer-events-none">
        ✦ AST Synthesizer: Active
      </div>
      <div className="hidden lg:block absolute top-28 right-8 px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#0e111a]/80 backdrop-blur-md border border-sky-400/30 text-sky-400 shadow-xl animate-float pointer-events-none [animation-delay:-2s]">
        ⚡ P99: 0.82ms (Vectorized)
      </div>
      <div className="hidden lg:block absolute bottom-36 left-8 px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#0e111a]/80 backdrop-blur-md border border-purple-400/30 text-purple-400 shadow-xl animate-float pointer-events-none [animation-delay:-4s]">
        🛡️ DataLoader Auto-Batched
      </div>
      <div className="hidden lg:block absolute bottom-44 right-10 px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#0e111a]/80 backdrop-blur-md border border-kiwi/30 text-kiwi shadow-xl animate-float pointer-events-none [animation-delay:-1.5s]">
        🚀 Bun + Rust WASM: 42k RPS
      </div>

      {/* Hero Header Content */}
      <div className="text-center max-w-4xl mx-auto">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-kiwi/10 border border-kiwi/30 text-kiwi text-xs font-mono font-semibold mb-6">
          <span className="w-2 h-2 rounded-full bg-kiwi animate-beacon" />
          <span>Kiwi v2.4 // Built with Bun, React &amp; Tailwind</span>
        </div>

        {/* Hero Title with Kinetic Word Switcher */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-6">
          Transform Heterogeneous REST Into Federated GraphQL in{' '}
          <span className="text-kiwi drop-shadow-[0_0_25px_rgba(184,255,44,0.45)] transition-all inline-block min-w-[220px]">
            {DYNAMIC_WORDS[wordIndex]}
          </span>
        </h1>

        {/* Developer Description */}
        <p className="text-lg sm:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed mb-8">
          The high-performance edge compiler engineered for hyper-scale platforms. Ingest untyped JSON endpoints, automatically eliminate N+1 cascades, and synthesize Apollo Federation schemas with zero runtime overhead.
        </p>

        {/* CTA Button Group */}
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <button
            onClick={() => onNavigate('playground')}
            className="px-6 py-3 rounded-lg font-semibold text-sm bg-kiwi text-black hover:bg-kiwi-bright transition-all shadow-[0_0_30px_rgba(184,255,44,0.35)] hover:scale-105 flex items-center gap-2"
          >
            <span>Launch Interactive Workbench</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onNavigate('architecture')}
            className="px-6 py-3 rounded-lg font-semibold text-sm bg-[#131622] text-zinc-200 border border-[#262c3f] hover:border-kiwi/40 hover:text-white transition-all flex items-center gap-2"
          >
            <Cpu className="w-4 h-4 text-kiwi" />
            <span>Compiler Architecture</span>
          </button>

          {/* Copyable CLI Command */}
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0c0e16] border border-[#22283a] text-zinc-300 font-mono text-xs">
            <span className="text-kiwi font-bold">$</span>
            <span>bun add -g @kiwihq/engine</span>
            <button
              onClick={copyCli}
              className="p-1 hover:text-kiwi text-zinc-400 transition"
              title="Copy install command"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-kiwi" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Animated Number Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-12 pt-8 border-t border-[#1b202e] font-mono">
          <div className="text-center">
            <div className="text-3xl font-extrabold text-white text-kiwi-glow">0.82ms</div>
            <div className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">P99 Proxy Overhead</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-white text-kiwi-glow">18,450 req/s</div>
            <div className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">Throughput per Edge Core</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-white text-kiwi-glow">0 Schemas</div>
            <div className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">Zero Manual Types</div>
          </div>
        </div>
      </div>

      {/* Visual Focal Point: Center of Attraction */}
      <QuantumHub />
    </section>
  );
}
