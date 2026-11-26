import React, { useState, useEffect } from 'react';
import {
  ChevronDown, UserCheck, LayoutGrid, RefreshCw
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

  const handleSelect = (id) => {
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#080808]/75 backdrop-blur-xl border-b border-white/10 select-none">
      {/* Primary Brand & Top Actions Row */}
      <div className="w-full px-6 sm:px-10 lg:px-16 h-18 py-3.5 flex items-center justify-between gap-4">

        {/* Brand: Kiwi Engine — Vivid Motion style serif */}
        <div
          onClick={() => handleSelect('platform')}
          className="flex items-center gap-3 cursor-pointer shrink-0"
        >
          <KiwiMark className="w-6 h-6" color="#FF7900" />
          <span
            className="text-xl sm:text-2xl text-white tracking-tight"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            Kiwi Engine<sup className="text-[10px] font-sans ml-0.5 text-white/40">®</sup>
          </span>
        </div>

        {/* Right Action Section */}
        <div className="flex items-center justify-end gap-3.5 shrink-0">
          {/* Role Dropdown */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="px-3.5 py-2 bg-transparent hover:bg-white/5 text-white/60 hover:text-white/90 border border-white/10 rounded-[2px] text-xs font-mono flex items-center gap-2 transition-colors"
            >
              <UserCheck className="w-3.5 h-3.5 text-[#FF7900]" />
              <span className="max-w-[130px] truncate">{activeRole}</span>
              <ChevronDown className="w-3.5 h-3.5 text-white/30" />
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

          {/* Reload Page Button */}
          <button
            onClick={() => window.location.reload()}
            className="p-2 bg-white/[0.04] hover:bg-white/[0.08] text-white/70 hover:text-white border border-white/10 rounded-[2px] transition-all duration-300"
            title="Reload Application"
          >
            <RefreshCw className="w-3.5 h-3.5 hover:rotate-180 transition-transform duration-500" />
          </button>

          {/* HOME / Sign In pill button */}
          <button
            onClick={() => handleSelect('login')}
            className="px-4 py-2 bg-white/[0.04] hover:bg-white/[0.08] text-white/90 hover:text-white border border-white/10 font-mono text-xs tracking-wider uppercase rounded-[2px] transition-colors flex items-center gap-2"
          >
            <span>HOME</span>
            <LayoutGrid className="w-3.5 h-3.5 text-[#FF7900]" />
          </button>
        </div>
      </div>
    </header>
  );
}
