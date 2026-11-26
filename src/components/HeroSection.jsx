import React, { useState } from 'react';
import { ArrowRight, Copy, Check } from 'lucide-react';
import { KiwiMark } from './KiwiLogo';

/**
 * Vivid Motion–inspired cinematic hero.
 * Full-screen poster background, giant editorial serif headline,
 * floating Kiwi logo, and minimal bottom metadata bar.
 */
export default function HeroSection({ onNavigate }) {
  const [isCopied, setIsCopied] = useState(false);

  const copyCli = () => {
    navigator.clipboard.writeText('bun add -g @kiwihq/engine');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section className="relative w-full h-[100vh] min-h-[640px] overflow-hidden select-none">
      {/* Full-bleed Cinematic Poster Background */}
      <img
        src="/assets/kiwi-poster-bg.jpg"
        alt="Kiwi Engine Cinematic"
        className="absolute inset-0 w-full h-full object-cover object-center"
        draggable={false}
      />

      {/* Dark atmospheric overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/60 via-[#080808]/20 to-[#080808]/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/50 via-transparent to-transparent" />

      {/* Hero Content — split layout: editorial left + featured right */}
      <div className="relative z-10 h-full flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-10">
        {/* Top bar: subtle brand pill */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <KiwiMark className="w-5 h-5" color="#FF7900" />
            <span
              className="text-lg sm:text-xl text-white/90 tracking-tight"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Kiwi Engine<sup className="text-[9px] font-sans ml-0.5 text-white/50">®</sup>
            </span>
          </div>
        </div>

        {/* Middle: Giant editorial headline */}
        <div className="flex-1 flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-16 py-12 lg:py-0">
          {/* Left editorial column */}
          <div className="max-w-xl lg:max-w-2xl">
            {/* Category tag */}
            <span className="text-[13px] font-mono text-white/50 uppercase tracking-[0.2em] block mb-4">
              Featured product
            </span>

            {/* Giant serif headline — Vivid Motion style */}
            <h1
              className="text-5xl sm:text-6xl lg:text-[5.5rem] xl:text-[6.5rem] leading-[0.95] tracking-tight text-white mb-8"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              REST→GraphQL<br />
              <em className="italic text-[#FF7900]">Compiler</em>
            </h1>

            {/* Sub-description */}
            <p className="text-base sm:text-lg text-white/65 max-w-lg leading-relaxed mb-8 font-sans">
              The high-performance edge compiler for hyper-scale API architectures. Zero-copy SIMD engine. Automatic Apollo Federation schemas. Sub-millisecond latency.
            </p>

            {/* CTA row */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('workbench')}
                className="group px-7 py-3.5 rounded-[2px] font-semibold text-[15px] bg-[#FF7900] text-black hover:bg-[#FF8C1A] shadow-[0_0_24px_rgba(255,121,0,0.28)] hover:shadow-[0_0_34px_rgba(255,121,0,0.45)] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
              >
                <span>Open Workbench</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>

              <button
                onClick={() => onNavigate('login')}
                className="group px-7 py-3.5 rounded-[2px] font-medium text-[15px] bg-white/[0.08] backdrop-blur-md text-white border border-white/15 hover:bg-white/[0.14] hover:border-white/30 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
              >
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Copyable CLI */}
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#080808]/70 backdrop-blur-md border border-white/15 hover:border-[#FF7900]/40 text-white/60 font-mono text-xs shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-colors duration-300">
              <span className="text-[#FF7900] font-bold">$</span>
              <span className="text-white/90">bun add -g @kiwihq/engine</span>
              <button
                onClick={copyCli}
                className="ml-2 text-white/40 hover:text-[#FF7900] transition-colors"
                title="Copy Command"
              >
                {isCopied ? <Check className="w-3.5 h-3.5 text-[#22C55E]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Right: Floating cinematic logo display — Vakeso-style */}
          <div className="hidden lg:flex flex-1 items-center justify-center">
            <div className="relative">
              {/* Warm ambient glow behind logo */}
              <div className="absolute inset-0 w-80 h-80 bg-[#FF7900]/15 blur-[100px] rounded-full" />

              {/* Logo + wordmark lockup */}
              <div className="relative flex items-center gap-5">
                <KiwiMark className="w-20 h-20 drop-shadow-[0_8px_32px_rgba(255,121,0,0.5)]" color="#FF7900" />
                <span className="text-6xl xl:text-7xl font-bold text-white tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
                  Kiwi
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom metadata bar — editorial footer strip */}
        <div className="flex items-center justify-between text-[12px] font-mono text-white/40 tracking-wider uppercase border-t border-white/10 pt-5">
          <span>REST → GRAPHQL COMPILER</span>
          <span className="text-[#FF7900]/70 font-bold">KIWI ENGINE V2.4</span>
        </div>
      </div>
    </section>
  );
}
