import React, { useState, useEffect } from 'react';
import {
  Terminal,
  Shield,
  BookOpen,
  Layers,
  Play,
  Cpu,
  Menu,
  X,
  Database,
  Sparkles,
  UserCheck,
  ChevronDown,
  RotateCcw,
  Zap,
} from 'lucide-react';
import storageService from '../services/storageService';
import { useToast } from '../context/ToastContext';
import NeonLogo from './NeonLogo';

export default function Navbar({ currentView, onNavigate }) {
  const { showToast } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeRole, setActiveRole] = useState('Frontend Developer');
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [neonMode, setNeonMode] = useState(() => {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem('apiforge_neon_mode') || 'low';
    }
    return 'low';
  });

  useEffect(() => {
    setActiveRole(storageService.getActiveRole());
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-neon', neonMode);
      try {
        localStorage.setItem('apiforge_neon_mode', neonMode);
      } catch (e) {}
    }
  }, [neonMode]);

  const cycleNeonMode = () => {
    const next = neonMode === 'low' ? 'vivid' : neonMode === 'vivid' ? 'muted' : 'low';
    setNeonMode(next);
    showToast(`Neon Glow set to: ${next.toUpperCase()}`, 'info');
  };

  const handleRoleSwitch = (newRole) => {
    storageService.setActiveRole(newRole);
    setActiveRole(newRole);
    setRoleDropdownOpen(false);
    showToast(`Switched active demo role to: ${newRole}`, 'info');
  };

  const navItems = [
    { id: 'platform', label: 'Platform', icon: Cpu },
    { id: 'forge', label: 'Schema Forge', icon: Sparkles },
    { id: 'playground', label: 'Query Playground', icon: Play },
    { id: 'vault', label: 'Endpoint Vault', icon: Database },
    { id: 'architecture', label: 'Architecture', icon: Layers },
    { id: 'auth', label: 'Security & Auth', icon: Shield },
    { id: 'docs', label: 'Docs', icon: BookOpen },
  ];

  const handleSelect = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const handleResetPortal = () => {
    if (window.confirm('Reset all saved schemas back to initial sample-data.json?')) {
      storageService.resetToSampleData();
      showToast('APIForge Portal reset to initial sample data.', 'success');
      // Trigger view refresh if on vault
      if (currentView === 'vault') {
        onNavigate('platform');
        setTimeout(() => onNavigate('vault'), 50);
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#090A0F]/90 backdrop-blur-xl border-b border-[#1b202e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand with Neon Feel Logo */}
        <div
          onClick={() => handleSelect('platform')}
          className="cursor-pointer"
        >
          <NeonLogo />
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#0e111a] p-1 rounded-xl border border-[#1f2433]">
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

        {/* Right Section: Role Switcher & Action Buttons */}
        <div className="flex items-center gap-2.5">
          {/* Demo Role Selector (PRD Section 4) */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-[#141826] border border-[#273046] text-zinc-300 hover:text-white flex items-center gap-1.5 transition"
              title="Select Active Role (Demo Sign-In)"
            >
              <UserCheck className="w-3.5 h-3.5 text-kiwi" />
              <span className="text-[11px] font-bold text-white truncate max-w-[120px]">{activeRole}</span>
              <ChevronDown className="w-3 h-3 text-zinc-500" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-[#0e111a] border border-[#273046] rounded-xl shadow-2xl z-50 p-1.5 font-mono text-xs">
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider px-2.5 py-1 block">
                  Select Active Demo Role
                </span>
                {['Frontend Developer', 'API Team Member'].map((role) => (
                  <button
                    key={role}
                    onClick={() => handleRoleSwitch(role)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition flex items-center justify-between ${
                      activeRole === role
                        ? 'bg-kiwi/10 text-kiwi font-bold'
                        : 'text-zinc-300 hover:bg-[#181d2c] hover:text-white'
                    }`}
                  >
                    <span>{role}</span>
                    {activeRole === role && <span className="w-1.5 h-1.5 rounded-full bg-kiwi" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Neon Feel Mode Selector (Vivid / Low / Muted) */}
          <button
            onClick={cycleNeonMode}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-[#141826] border border-[#273046] hover:border-kiwi/50 text-zinc-300 hover:text-white transition group"
            title="Toggle Neon Feel: Low (subtle) / Vivid (high-glow) / Muted"
          >
            <Zap className={`w-3.5 h-3.5 transition-colors ${
              neonMode === 'vivid' ? 'text-kiwi animate-pulse' : neonMode === 'low' ? 'text-amber-300' : 'text-zinc-500'
            }`} />
            <span className="text-[11px] text-zinc-400">
              Neon: <span className="font-bold text-white capitalize">{neonMode}</span>
            </span>
          </button>

          {/* Quick Reset Demo Button (PRD Section 4) */}
          <button
            onClick={handleResetPortal}
            className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono text-zinc-400 hover:text-rose-400 bg-[#121520] border border-[#22283a] hover:border-rose-500/40 transition"
            title="Reset Portal & Saved Schemas"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>

          {/* Launch Studio Button */}
          <button
            onClick={() => handleSelect('forge')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-kiwi text-black hover:bg-kiwi-bright transition shadow-[0_0_15px_rgba(184,255,44,0.25)] flex items-center gap-1.5"
          >
            <span>Schema Forge</span>
            <span className="text-black font-mono">→</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-400 hover:text-white rounded-lg bg-[#141826] border border-[#22283a]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c0e16] border-b border-[#1f2433] px-4 py-3 space-y-1">
          {/* Role selector in mobile */}
          <div className="pb-2 mb-2 border-b border-[#1f2433] flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-400">Active Role:</span>
            <div className="flex gap-1">
              {['Frontend Developer', 'API Team Member'].map((role) => (
                <button
                  key={role}
                  onClick={() => handleRoleSwitch(role)}
                  className={`px-2 py-0.5 rounded text-[10px] ${
                    activeRole === role ? 'bg-kiwi text-black font-bold' : 'text-zinc-400 bg-[#141826]'
                  }`}
                >
                  {role.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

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

          <div className="pt-2 border-t border-[#1f2433]">
            <button
              onClick={handleResetPortal}
              className="w-full text-left px-3 py-2 text-xs font-mono text-rose-400 hover:bg-rose-500/10 rounded-lg flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Portal & Saved Schemas</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
