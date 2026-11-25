import React, { useState, useEffect } from 'react';
import {
  Layers, Terminal, Cpu, FileCode, BookOpen, ShieldCheck,
  BarChart3, ChevronDown, UserCheck, MailCheck, LayoutGrid
} from 'lucide-react';
import storageService from '../services/storageService';
import { useToast } from '../context/ToastContext';
import { KiwiMark } from './KiwiLogo';

export default function Navbar({ currentView, onNavigate }) {
  const { showToast } = useToast();
  const [activeRole, setActiveRole] = useState('Frontend Developer');
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  useEffect(() => {
    const role = storageService.getActiveRole();
    if (role) setActiveRole(role);
  }, []);

  const handleRoleSwitch = (newRole) => {
    storageService.setActiveRole(newRole);
    setActiveRole(newRole);
    setRoleDropdownOpen(false);
    showToast(`Switched active role: ${newRole}`, 'info');
  };

  const navItems = [
    { id: 'platform', label: 'Platform', icon: Layers },
    { id: 'workbench', label: 'Workbench', icon: Terminal },
    { id: 'architecture', label: 'Architecture', icon: Cpu },
    { id: 'functions', label: 'Functions', icon: FileCode },
    { id: 'docs', label: 'Docs', icon: BookOpen },
    { id: 'security', label: 'Security', icon: ShieldCheck },
    { id: 'verify', label: 'Email Verify', icon: MailCheck },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  ];

  const handleSelect = (id) => {
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#080808]/75 backdrop-blur-xl border-b border-white/10 select-none">
      {/* Primary Brand & Top Actions Row */}
      <div className="w-full px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">

        {/* Brand: Kiwi Engine — Vivid Motion style serif */}
        <div
          onClick={() => handleSelect('platform')}
          className="flex items-center gap-2.5 cursor-pointer shrink-0"
        >
          <KiwiMark className="w-5 h-5" color="#FF7900" />
          <span
            className="text-lg sm:text-xl text-white/90 tracking-tight"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            Kiwi Engine<sup className="text-[9px] font-sans ml-0.5 text-white/40">®</sup>
          </span>
        </div>

        {/* Large Desktop Navigation — Transparent & Slide-Up Hover */}
        <nav className="hidden xl:flex items-center justify-center gap-1.5 bg-white/[0.02] backdrop-blur-md p-1 border border-white/10 rounded-[3px]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`px-3 py-1.5 text-[12px] font-medium tracking-wide rounded-[2px] transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-1.5 shrink-0 ${
                  active
                    ? 'bg-[#FF7900]/15 text-[#FF7900] border border-[#FF7900]/50 shadow-[0_0_12px_rgba(255,121,0,0.25)] font-semibold'
                    : 'bg-transparent text-white/65 hover:text-white hover:bg-white/[0.06] border border-white/10 hover:border-white/25'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#FF7900]' : 'text-white/40'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Section */}
        <div className="flex items-center justify-end gap-3 shrink-0">
          {/* Role Dropdown */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="px-3 py-1.5 bg-transparent hover:bg-white/5 text-white/60 hover:text-white/90 border border-white/10 rounded-[2px] text-[11px] font-mono flex items-center gap-2 transition-colors"
            >
              <UserCheck className="w-3 h-3 text-[#FF7900]" />
              <span className="max-w-[120px] truncate">{activeRole}</span>
              <ChevronDown className="w-3 h-3 text-white/30" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-[#101010]/95 border border-white/10 rounded-[3px] shadow-2xl py-1 z-50 font-mono text-xs backdrop-blur-xl">
                <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-white/30 border-b border-white/8">
                  Demo Role Switcher
                </div>
                {[
                  'Frontend Developer',
                  'API Team Member',
                  'Platform Architect',
                  'Security Engineer'
                ].map((role) => (
                  <button
                    key={role}
                    onClick={() => handleRoleSwitch(role)}
                    className={`w-full text-left px-3 py-2 transition-colors flex items-center justify-between ${
                      activeRole === role
                        ? 'bg-[#FF7900]/20 text-[#FF7900] font-bold'
                        : 'text-white/50 hover:bg-white/5 hover:text-white/80'
                    }`}
                  >
                    <span>{role}</span>
                    {activeRole === role && <span>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sign In / HOME pill */}
          <button
            onClick={() => handleSelect('login')}
            className="px-3.5 py-1.5 bg-white/[0.04] hover:bg-white/[0.08] text-white/80 hover:text-white border border-white/10 font-mono text-[11px] tracking-wider uppercase rounded-[2px] transition-colors flex items-center gap-2"
          >
            <span>HOME</span>
            <LayoutGrid className="w-3 h-3 text-[#FF7900]" />
          </button>
        </div>
      </div>

      {/* Features Sub-Bar for Screens under xl — Transparent & Perfectly Aligned */}
      <div className="xl:hidden border-t border-white/8 bg-[#080808]/60 backdrop-blur-xl px-3 sm:px-6 py-2">
        <div className="flex items-center justify-start sm:justify-center gap-1.5 max-w-5xl mx-auto overflow-x-auto scrollbar-none py-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`px-3 py-1.5 text-[11px] sm:text-[12px] font-medium rounded-[2px] transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-1.5 shrink-0 ${
                  active
                    ? 'bg-[#FF7900]/15 text-[#FF7900] border border-[#FF7900]/50 shadow-[0_0_12px_rgba(255,121,0,0.25)] font-semibold'
                    : 'bg-transparent text-white/65 hover:text-white hover:bg-white/[0.06] border border-white/10 hover:border-white/25'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#FF7900]' : 'text-white/40'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
