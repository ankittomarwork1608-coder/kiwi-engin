import React, { useState } from 'react';
import { Terminal, Shield, BookOpen, Layers, Play, Cpu, Menu, X } from 'lucide-react';

export default function Navbar({ currentView, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'platform', label: 'Platform', icon: Cpu },
    { id: 'playground', label: 'Workbench', icon: Play },
    { id: 'architecture', label: 'Architecture', icon: Layers },
    { id: 'functions', label: 'Functions', icon: Terminal },
    { id: 'docs', label: 'Docs', icon: BookOpen },
    { id: 'auth', label: 'Security & Auth', icon: Shield },
  ];

  const handleSelect = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#090A0F]/85 backdrop-blur-xl border-b border-[#1b202e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand */}
        <div 
          onClick={() => handleSelect('platform')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-kiwi flex items-center justify-center font-extrabold text-black text-sm shadow-[0_0_15px_rgba(184,255,44,0.4)] group-hover:scale-105 transition-transform">
            🥝
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-white text-base tracking-tight font-sans">
                KIWI<span className="text-kiwi">HQ</span>
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold rounded bg-kiwi/15 border border-kiwi/30 text-kiwi">
                v2.4
              </span>
            </div>
            <span className="text-[10px] font-mono text-zinc-500 hidden sm:inline">
              REST ➔ GraphQL Compiler
            </span>
          </div>
        </div>

        {/* Desktop Navigation Pill Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-[#0e111a] p-1 rounded-xl border border-[#1f2433]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  active
                    ? 'bg-kiwi text-black font-semibold shadow-[0_0_15px_rgba(184,255,44,0.3)]'
                    : 'text-zinc-400 hover:text-white hover:bg-[#151926]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-black' : 'text-zinc-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => handleSelect('auth')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[#141826] border border-kiwi/30 text-kiwi hover:bg-kiwi hover:text-black transition-all"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>3-Step Verify</span>
          </button>

          <button
            onClick={() => handleSelect('playground')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-kiwi text-black hover:bg-kiwi-bright transition shadow-[0_0_15px_rgba(184,255,44,0.25)] flex items-center gap-1.5"
          >
            <span>Launch Studio</span>
            <span className="text-black font-mono">→</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-white rounded-lg bg-[#141826] border border-[#22283a]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c0e16] border-b border-[#1f2433] px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2.5 text-left ${
                  active
                    ? 'bg-kiwi text-black font-semibold'
                    : 'text-zinc-300 hover:bg-[#141826]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-black' : 'text-kiwi'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
