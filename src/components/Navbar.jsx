import React, { useState, useEffect } from 'react';
import {
  Layers, Terminal, Cpu, FileCode, BookOpen, ShieldCheck,
  BarChart3, ChevronDown, Menu, X, UserCheck, MailCheck, LayoutGrid
} from 'lucide-react';
import storageService from '../services/storageService';
import { useToast } from '../context/ToastContext';
import { KiwiMark } from './KiwiLogo';

export default function Navbar({ currentView, onNavigate }) {
  const { showToast } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#080808]/90 backdrop-blur-xl border-b border-white/8 select-none">
      {/* Primary Brand & Top Actions Row */}
      <div className="w-full px-6 sm:px-10 lg:px-16 h-16 flex items-center justify-between gap-4">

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

        {/* Large Desktop Navigation — Minimal Underline Style */}
        <nav className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors relative ${
                  active
                    ? 'text-white'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span className="absolute bottom-0 left-3.5 right-3.5 h-[1.5px] bg-[#FF7900]" />
                )}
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
              className="px-3 py-1.5 bg-transparent hover:bg-white/5 text-white/50 hover:text-white/80 border border-white/10 rounded-[2px] text-[11px] font-mono flex items-center gap-2 transition-colors"
            >
              <UserCheck className="w-3 h-3 text-[#FF7900]" />
              <span className="max-w-[120px] truncate">{activeRole}</span>
              <ChevronDown className="w-3 h-3 text-white/30" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-[#101010] border border-white/10 rounded-[3px] shadow-2xl py-1 z-50 font-mono text-xs backdrop-blur-xl">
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
                        ? 'bg-[#FF7900] text-black font-bold'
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
            className="px-4 py-2 bg-white/8 hover:bg-white/12 text-white/80 hover:text-white border border-white/10 font-mono text-[11px] tracking-wider uppercase rounded-[2px] transition-colors flex items-center gap-2"
          >
            <span>HOME</span>
            <LayoutGrid className="w-3 h-3 text-[#FF7900]" />
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-white/40 hover:text-white border border-white/10 rounded-[2px]"
            title="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Sub-Bar for Screens under xl */}
      <div className="xl:hidden bg-[#080808] border-t border-white/5 px-4 py-2.5 overflow-x-auto scrollbar-none w-full flex items-center justify-center">
        <div className="flex items-center justify-center gap-1 min-w-max mx-auto">
          {navItems.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`px-3 py-1.5 text-[11px] font-medium rounded-[2px] transition-colors shrink-0 ${
                  active
                    ? 'bg-[#FF7900] text-black font-bold'
                    : 'text-white/40 hover:text-white/70 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#080808] border-t border-white/5 px-4 py-4 space-y-2 flex flex-col items-center">
          <div className="w-full max-w-sm space-y-1">
            {navItems.map((item) => {
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`w-full justify-center px-4 py-3 rounded-[2px] text-[14px] font-medium flex items-center gap-3 transition-colors ${
                    active
                      ? 'bg-[#FF7900] text-black font-bold'
                      : 'text-white/50 hover:bg-white/5 hover:text-white/80'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
