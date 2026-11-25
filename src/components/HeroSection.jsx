import React, { useState } from 'react';
import KiwiAnimation from './KiwiAnimation';
import { ArrowRight, Copy, Check, Terminal, ShieldCheck, Cpu } from 'lucide-react';

export default function HeroSection({ onNavigate }) {
  const [isCopied, setIsCopied] = useState(false);

  const copyCli = () => {
    navigator.clipboard.writeText('bun add -g @kiwihq/engine');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section className="relative pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden font-sans">
      {/* Subtle Static Orange Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#FF7900]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Hero Header Content */}
      <div className="text-center max-w-4xl mx-auto relative z-10 mb-14">
        {/* Rectangular Box Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] bg-[#171717] border border-[#292929] text-[13px] font-mono text-[#B0B0B0] mb-6">
          <span className="w-2 h-2 rounded-[1px] bg-[#FF7900]" />
          <span>Kiwi Engine v2.4 // Zero-Copy SIMD REST-to-GraphQL Compiler</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight mb-6 font-sans">
          Transform Heterogeneous REST Into <span className="text-[#FF7900]">Federated GraphQL</span> in <span className="text-[#FF9F43]">Sub-Milliseconds</span>
        </h1>

        {/* Description */}
        <p className="text-lg sm:text-xl text-[#B0B0B0] max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
          The high-performance edge compiler engineered for hyper-scale API architectures. Ingest untyped JSON endpoints, automatically eliminate N+1 cascades, and synthesize Apollo Federation schemas with zero runtime overhead.
        </p>

        {/* CTA Button Group (Rectangular Box Shapes) */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('workbench')}
            className="px-7 py-3.5 rounded-[2px] font-semibold text-[16px] bg-[#FF7900] text-black hover:bg-[#E66B00] transition-colors flex items-center gap-2 shadow-sm"
          >
            <span>Launch Developer Workbench</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onNavigate('dashboard')}
            className="px-7 py-3.5 rounded-[2px] font-medium text-[16px] bg-[#171717] text-white border border-[#292929] hover:bg-[#202020] transition-colors flex items-center gap-2"
          >
            <Cpu className="w-4 h-4 text-[#FF7900]" />
            <span>Engine Telemetry</span>
          </button>

          {/* Copyable CLI Command */}
          <div className="flex items-center gap-2 px-4 py-3 rounded-[2px] bg-[#101010] border border-[#292929] text-[#B0B0B0] font-mono text-xs">
            <span className="text-[#FF7900] font-bold">$</span>
            <span className="text-white">bun add -g @kiwihq/engine</span>
            <button
              onClick={copyCli}
              className="ml-2 text-[#858585] hover:text-[#FF7900] transition-colors"
              title="Copy Command"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-[#22C55E]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Centered Feature Shortcuts Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-mono text-[#858585] uppercase tracking-wider mr-1">
            Engine Features:
          </span>
          {[
            { id: 'platform', label: 'Platform' },
            { id: 'workbench', label: 'Workbench' },
            { id: 'architecture', label: 'Architecture' },
            { id: 'functions', label: 'Functions' },
            { id: 'docs', label: 'Docs' },
            { id: 'security', label: 'Security' },
            { id: 'verify', label: 'Email Verify' },
            { id: 'dashboard', label: 'Dashboard' }
          ].map((feat) => (
            <button
              key={feat.id}
              onClick={() => onNavigate(feat.id)}
              className="px-3.5 py-1.5 rounded-[2px] bg-[#171717] hover:bg-[#202020] hover:text-[#FF7900] border border-[#292929] text-[#B0B0B0] hover:border-[#FF7900]/40 text-xs font-mono font-medium transition-colors"
            >
              {feat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Centerpiece Animation */}
      <KiwiAnimation />
    </section>
  );
}
