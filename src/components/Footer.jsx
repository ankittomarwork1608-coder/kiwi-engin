import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { KiwiMark } from './KiwiLogo';

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-[#292929] bg-[#080808] py-12 px-4 sm:px-6 lg:px-8 text-[#B0B0B0] font-sans text-[15px]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#171717] border border-[#FF7900]/40 rounded-[2px] flex items-center justify-center shrink-0">
            <KiwiMark className="w-4 h-4" color="#FF7900" />
          </div>
          <div className="text-[15px]">
            <span className="font-bold text-white tracking-tight">KIWI ENGINE</span>
            <span className="text-[#858585] mx-2">•</span>
            <span className="text-[#858585]">Real-Time GraphQL Compiler &amp; Apollo Federation Engine v2.4</span>
          </div>
        </div>

        {/* Quick Nav Links — Centered */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-[15px]">
          <button onClick={() => onNavigate('platform')} className="hover:text-[#FF7900] transition-colors">Platform</button>
          <button onClick={() => onNavigate('workbench')} className="hover:text-[#FF7900] transition-colors">Workbench</button>
          <button onClick={() => onNavigate('architecture')} className="hover:text-[#FF7900] transition-colors">Architecture</button>
          <button onClick={() => onNavigate('functions')} className="hover:text-[#FF7900] transition-colors">Functions</button>
          <button onClick={() => onNavigate('docs')} className="hover:text-[#FF7900] transition-colors">Docs</button>
          <button onClick={() => onNavigate('security')} className="hover:text-[#FF7900] transition-colors">Security</button>
          <button onClick={() => onNavigate('verify')} className="hover:text-[#FF7900] transition-colors">Email Verify</button>
          <button onClick={() => onNavigate('dashboard')} className="hover:text-[#FF7900] transition-colors">Dashboard</button>
          <button onClick={() => onNavigate('login')} className="hover:text-[#FF7900] transition-colors">Sign In</button>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2 text-[14px]">
          <span className="w-2 h-2 rounded-[1px] bg-[#22C55E]" />
          <span className="text-white font-medium">Compiler Engine: Operational</span>
        </div>
      </div>
    </footer>
  );
}
