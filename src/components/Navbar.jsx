import React, { useState, useEffect } from 'react';
import {
  Layers,
  Terminal,
  Cpu,
  FileCode,
  BookOpen,
  ShieldCheck,
  BarChart3,
  ChevronDown,
  Menu,
  X,
  UserCheck,
  MailCheck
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
    <header className="sticky top-0 z-50 bg-[#080808] border-b border-[#292929] select-none">
      {/* Primary Brand & Top Actions Row */}
      <div className="w-full px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4">
        
        {/* Brand: Kiwi Engine */}
        <div
          onClick={() => handleSelect('platform')}
          className="flex items-center gap-3 cursor-pointer shrink-0 min-w-[220px]"
        >
          <div className="w-9 h-9 bg-[#171717] border border-[#FF7900]/40 rounded-[2px] flex items-center justify-center shrink-0">
            <KiwiMark className="w-5 h-5" color="#FF7900" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-xl tracking-tight font-sans">
                KIWI <span className="text-[#FF7900]">ENGINE</span>
              </span>
              <span className="hidden sm:inline px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-[2px] bg-[#171717] border border-[#292929] text-[#FF9F43]">
                v2.4
              </span>
            </div>
            <span className="text-[11px] text-[#858585] font-mono hidden md:inline">
              Real-Time GraphQL Compiler &amp; Federation Gateway
            </span>
          </div>
        </div>

        {/* Large Desktop Navigation Links — CENTER-ALIGNED */}
        <nav className="hidden xl:flex items-center justify-center gap-1.5 bg-[#101010] p-1.5 border border-[#292929] rounded-[3px] mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`px-3.5 py-1.5 text-[14px] font-semibold rounded-[2px] transition-colors flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#FF7900] text-black shadow-sm font-bold'
                    : 'text-[#B0B0B0] hover:text-white hover:bg-[#171717]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-black' : 'text-[#858585]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Section */}
        <div className="flex items-center justify-end gap-3 shrink-0 min-w-[220px]">
          {/* Role Dropdown */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="px-3 py-2 bg-[#171717] hover:bg-[#202020] text-white border border-[#292929] rounded-[2px] text-xs font-mono flex items-center gap-2 transition-colors"
            >
              <UserCheck className="w-3.5 h-3.5 text-[#FF7900]" />
              <span className="max-w-[130px] truncate">{activeRole}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#858585]" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-[#171717] border border-[#292929] rounded-[3px] shadow-2xl py-1 z-50 font-mono text-xs">
                <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-[#858585] border-b border-[#292929]">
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
                        : 'text-[#B0B0B0] hover:bg-[#202020] hover:text-white'
                    }`}
                  >
                    <span>{role}</span>
                    {activeRole === role && <span>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sign In CTA */}
          <button
            onClick={() => handleSelect('login')}
            className="px-4 py-2 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[15px] rounded-[2px] transition-colors"
          >
            Sign In
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-[#858585] hover:text-white border border-[#292929] rounded-[2px] bg-[#171717]"
            title="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Sub-Bar for Screens under xl: Always Visible, Scrollable, AND PERFECTLY CENTER-ALIGNED */}
      <div className="xl:hidden bg-[#101010] border-t border-[#292929] px-4 py-2.5 overflow-x-auto scrollbar-none w-full flex items-center justify-center">
        <div className="flex items-center justify-center gap-1.5 min-w-max mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`px-3 py-1.5 text-xs font-semibold font-mono rounded-[2px] transition-colors flex items-center gap-1.5 shrink-0 ${
                  active
                    ? 'bg-[#FF7900] text-black font-bold shadow-sm'
                    : 'text-[#B0B0B0] bg-[#171717] hover:text-white hover:bg-[#202020] border border-[#292929]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-black' : 'text-[#858585]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#101010] border-t border-[#292929] px-4 py-4 space-y-2 flex flex-col items-center">
          <div className="w-full max-w-sm space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`w-full justify-center px-4 py-3 rounded-[2px] text-[15px] font-semibold flex items-center gap-3 transition-colors ${
                    active
                      ? 'bg-[#FF7900] text-black font-bold'
                      : 'text-[#B0B0B0] hover:bg-[#171717] hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-black' : 'text-[#858585]'}`} />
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
