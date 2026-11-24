import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-[#292929] bg-[#080808] py-12 px-4 sm:px-6 lg:px-8 text-[#B0B0B0] font-sans text-[15px]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-[#FF7900] rounded-[2px] flex items-center justify-center font-bold text-black text-sm">
            L
          </div>
          <div className="text-[15px]">
            <span className="font-bold text-white tracking-tight">Payment Ledger</span>
            <span className="text-[#858585] mx-2">•</span>
            <span className="text-[#858585]">Institutional Financial Architecture v2.4</span>
          </div>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap items-center gap-6 text-[15px]">
          <button onClick={() => onNavigate('landing')} className="hover:text-[#FF7900] transition-colors">Home</button>
          <button onClick={() => onNavigate('dashboard')} className="hover:text-[#FF7900] transition-colors">Dashboard</button>
          <button onClick={() => onNavigate('transactions')} className="hover:text-[#FF7900] transition-colors">Ledger</button>
          <button onClick={() => onNavigate('workbench')} className="hover:text-[#FF7900] transition-colors">Workbench</button>
          <button onClick={() => onNavigate('settings')} className="hover:text-[#FF7900] transition-colors">Settings</button>
          <button onClick={() => onNavigate('login')} className="hover:text-[#FF7900] transition-colors">Sign In</button>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2 text-[14px]">
          <span className="w-2 h-2 rounded-[1px] bg-[#22C55E]" />
          <span className="text-white font-medium">Reconciliation Engine: Operational</span>
        </div>
      </div>
    </footer>
  );
}
