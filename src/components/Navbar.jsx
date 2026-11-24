import React, { useState, useEffect } from 'react';
import {
  Layers,
  BarChart3,
  FileText,
  Terminal,
  Settings,
  Shield,
  UserCheck,
  ChevronDown,
  Menu,
  X,
  Lock,
  ArrowRight
} from 'lucide-react';
import storageService from '../services/storageService';
import { useToast } from '../context/ToastContext';

export default function Navbar({ currentView, onNavigate }) {
  const { showToast } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeRole, setActiveRole] = useState('Financial Controller');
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
    { id: 'landing', label: 'Home', icon: Layers },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'transactions', label: 'Transactions & Ledger', icon: FileText },
    { id: 'workbench', label: 'Workbench', icon: Terminal },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleSelect = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#080808] border-b border-[#292929]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4 py-3">
        
        {/* Brand */}
        <div
          onClick={() => handleSelect('landing')}
          className="flex items-center gap-3 cursor-pointer select-none"
        >
          <div className="w-8 h-8 bg-[#FF7900] rounded-[2px] flex items-center justify-center font-bold text-black text-base shadow-sm">
            L
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-xl tracking-tight font-sans">
                PAYMENT<span className="text-[#FF7900]">LEDGER</span>
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-[2px] bg-[#171717] border border-[#292929] text-[#FF7900]">
                ENTERPRISE
              </span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links (Larger 15-16px text) */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-[#101010] p-1.5 border border-[#292929] rounded-[3px]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`px-4 py-2 text-[15px] font-semibold rounded-[2px] transition-colors flex items-center gap-2 ${
                  active
                    ? 'bg-[#FF7900] text-black shadow-sm'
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
        <div className="flex items-center gap-3">
          {/* Role Dropdown */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="px-3 py-2 bg-[#171717] border border-[#292929] hover:border-[#FF7900] text-white text-[14px] font-medium rounded-[3px] flex items-center gap-2 transition-colors"
            >
              <UserCheck className="w-4 h-4 text-[#FF7900]" />
              <span className="truncate max-w-[130px]">{activeRole}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#858585]" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-52 bg-[#171717] border border-[#292929] rounded-[3px] shadow-2xl z-50 p-1.5 text-[14px]">
                <span className="text-[11px] font-medium text-[#858585] uppercase tracking-wider px-3 py-1.5 block">
                  Switch Active Role
                </span>
                {['Financial Controller', 'Ledger Auditor', 'Frontend Developer', 'API Team Member'].map((r) => (
                  <button
                    key={r}
                    onClick={() => handleRoleSwitch(r)}
                    className={`w-full text-left px-3 py-2 rounded-[2px] text-[14px] transition-colors flex items-center justify-between ${
                      activeRole === r ? 'bg-[#FF7900] text-black font-semibold' : 'text-[#B0B0B0] hover:text-white hover:bg-[#202020]'
                    }`}
                  >
                    <span>{r}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Login CTA Box Button */}
          <button
            onClick={() => handleSelect('login')}
            className={`px-4 py-2 font-semibold text-[15px] rounded-[3px] transition-colors flex items-center gap-2 ${
              currentView === 'login' || currentView === 'auth'
                ? 'bg-[#202020] text-white border border-[#FF7900]'
                : 'bg-[#FF7900] hover:bg-[#E66B00] text-black shadow-sm'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Sign In</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#858585] hover:text-white bg-[#171717] border border-[#292929] rounded-[3px]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#101010] border-t border-[#292929] px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-[2px] text-[15px] font-semibold flex items-center gap-3 ${
                  active ? 'bg-[#FF7900] text-black' : 'text-[#B0B0B0] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
