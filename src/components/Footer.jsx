import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { KiwiMark } from './KiwiLogo';

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-white/8 bg-[#080808] text-white/40 font-sans">
      {/* Main footer content */}
      <div className="px-6 sm:px-10 lg:px-16 py-16 max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          {/* Brand column */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <KiwiMark className="w-5 h-5" color="#FF7900" />
              <span
                className="text-lg text-white/80 tracking-tight"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                Kiwi Engine<sup className="text-[9px] font-sans ml-0.5 text-white/30">®</sup>
              </span>
            </div>
            <p className="text-[13px] text-white/30 leading-relaxed">
              Real-Time GraphQL Compiler & Apollo Federation Engine. Zero-copy SIMD architecture for hyper-scale API infrastructure.
            </p>
          </div>

          {/* Nav columns */}
          <div className="flex flex-wrap gap-12 sm:gap-16">
            <div>
              <span className="text-[11px] font-mono text-white/25 uppercase tracking-[0.15em] block mb-4">Product</span>
              <div className="space-y-2.5">
                <button onClick={() => onNavigate('platform')} className="block text-[13px] text-white/40 hover:text-white transition-colors">Platform</button>
                <button onClick={() => onNavigate('workbench')} className="block text-[13px] text-white/40 hover:text-white transition-colors">Workbench</button>
                <button onClick={() => onNavigate('architecture')} className="block text-[13px] text-white/40 hover:text-white transition-colors">Architecture</button>
                <button onClick={() => onNavigate('dashboard')} className="block text-[13px] text-white/40 hover:text-white transition-colors">Dashboard</button>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono text-white/25 uppercase tracking-[0.15em] block mb-4">Developer</span>
              <div className="space-y-2.5">
                <button onClick={() => onNavigate('docs')} className="block text-[13px] text-white/40 hover:text-white transition-colors">Documentation</button>
                <button onClick={() => onNavigate('functions')} className="block text-[13px] text-white/40 hover:text-white transition-colors">Functions</button>
                <button onClick={() => onNavigate('verify')} className="block text-[13px] text-white/40 hover:text-white transition-colors">Email Verify</button>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono text-white/25 uppercase tracking-[0.15em] block mb-4">Company</span>
              <div className="space-y-2.5">
                <button onClick={() => onNavigate('security')} className="block text-[13px] text-white/40 hover:text-white transition-colors">Security</button>
                <button onClick={() => onNavigate('login')} className="block text-[13px] text-white/40 hover:text-white transition-colors">Sign In</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar — SOC2 compliance strip */}
      <div className="border-t border-white/5 px-6 sm:px-10 lg:px-16 py-5">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-white/25 tracking-wider uppercase">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]/60" />
            <span>SOC2 Type II & ISO 27001 Cryptographically Enforced</span>
          </div>
          <div className="flex items-center gap-6">
            <span>REST → GRAPHQL COMPILER</span>
            <span className="text-[#FF7900]/50 font-bold">KIWI ENGINE V2.4</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
