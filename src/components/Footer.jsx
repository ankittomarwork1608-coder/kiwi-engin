import React from 'react';
import { Terminal, Shield, Zap, Layers } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-[#1b202e] bg-[#07080c] py-12 px-4 sm:px-6 lg:px-8 text-zinc-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Brand & Status */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded bg-kiwi flex items-center justify-center font-extrabold text-black text-xs">
            🥝
          </div>
          <div>
            <span className="font-bold text-white tracking-tight">Kiwi Engine v2.4</span>
            <span className="text-zinc-600 mx-2">•</span>
            <span className="text-zinc-500">Bun + React + Tailwind</span>
          </div>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap items-center gap-4 text-zinc-400">
          <button onClick={() => onNavigate('platform')} className="hover:text-kiwi transition">Platform</button>
          <button onClick={() => onNavigate('workbench')} className="hover:text-kiwi transition">Workbench</button>
          <button onClick={() => onNavigate('architecture')} className="hover:text-kiwi transition">Architecture</button>
          <button onClick={() => onNavigate('functions')} className="hover:text-kiwi transition">Functions</button>
          <button onClick={() => onNavigate('docs')} className="hover:text-kiwi transition">Docs</button>
          <button onClick={() => onNavigate('security')} className="hover:text-kiwi transition">Security</button>
        </div>

        {/* Live Status Indicator */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-kiwi shadow-[0_0_8px_#B8FF2C] animate-beacon" />
          <span className="text-white font-semibold">Edge Gateway: 100% Operational</span>
        </div>
      </div>
    </footer>
  );
}
