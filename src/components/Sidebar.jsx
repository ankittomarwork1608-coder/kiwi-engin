import React from 'react';
import {
  LayoutDashboard,
  ReceiptText,
  Code2,
  Cpu,
  FileText,
  BookOpen,
  Settings,
  ChevronLeft,
  ChevronRight,
  Globe,
  LogOut,
  Plus,
  ShieldCheck,
  Building2
} from 'lucide-react';

export default function Sidebar({
  currentView,
  onNavigate,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile
}) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: 'LIVE' },
    { id: 'transactions', label: 'Ledger & Transactions', icon: ReceiptText, badge: '124k' },
    { id: 'workbench', label: 'Workbench (PRD)', icon: Code2, badge: 'Studio' },
    { id: 'architecture', label: 'Pipeline Architecture', icon: Cpu },
    { id: 'functions', label: 'Functions & Rules', icon: FileText },
    { id: 'docs', label: 'Documentation', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/80 z-40 lg:hidden backdrop-blur-sm"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-[#101010] border-r border-[#292929] transition-all duration-200 select-none ${
          isCollapsed ? 'w-20' : 'w-72'
        } ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Header / Brand */}
        <div className="h-20 border-b border-[#292929] px-4 flex items-center justify-between">
          <div
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            {/* Rectangular Box Logo */}
            <div className="w-10 h-10 rounded-[2px] bg-[#FF7900] text-black font-extrabold flex items-center justify-center font-mono text-lg shadow-[0_0_15px_rgba(255,121,0,0.25)] shrink-0">
              KL
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-base tracking-tight font-sans">
                    KIWI LEDGER
                  </span>
                  <span className="px-1.5 py-0.5 rounded-[2px] bg-[#202020] border border-[#292929] text-[10px] font-mono text-[#FF9F43] uppercase tracking-wider font-semibold">
                    FINTECH
                  </span>
                </div>
                <div className="text-xs text-[#858585] font-mono truncate">
                  Enterprise Ledger v2.4
                </div>
              </div>
            )}
          </div>

          {/* Collapse/Expand Toggle on Desktop */}
          <button
            onClick={onToggleCollapse}
            aria-label="Toggle sidebar"
            className="hidden lg:flex w-7 h-7 rounded-[2px] bg-[#171717] hover:bg-[#202020] border border-[#292929] items-center justify-center text-[#B0B0B0] hover:text-white transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4 text-[#FF7900]" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-[#B0B0B0]" />
            )}
          </button>
        </div>

        {/* Quick Action Button */}
        {!isCollapsed && (
          <div className="p-4 border-b border-[#292929]">
            <button
              onClick={() => onNavigate('transactions')}
              className="w-full py-2.5 px-3 rounded-[2px] bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Record Journal Entry</span>
            </button>
          </div>
        )}

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <div className="px-3 pb-2 text-[11px] font-mono uppercase tracking-wider text-[#858585]">
            {!isCollapsed ? 'Platform Navigation' : '•'}
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  if (onCloseMobile) onCloseMobile();
                }}
                title={item.label}
                className={`w-full flex items-center gap-3.5 px-3 py-3 rounded-[2px] text-left transition-colors relative ${
                  isActive
                    ? 'bg-[#171717] text-white border-l-4 border-[#FF7900] font-semibold'
                    : 'text-[#B0B0B0] hover:bg-[#171717]/60 hover:text-white font-medium'
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    isActive ? 'text-[#FF7900]' : 'text-[#858585]'
                  }`}
                />
                {!isCollapsed && (
                  <div className="flex-1 flex items-center justify-between overflow-hidden">
                    <span className="text-[15px] truncate font-sans tracking-tight">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span
                        className={`text-[11px] font-mono px-2 py-0.5 rounded-[2px] font-semibold uppercase ${
                          isActive
                            ? 'bg-[#FF7900]/20 text-[#FF9F43] border border-[#FF7900]/40'
                            : 'bg-[#202020] text-[#858585] border border-[#292929]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}

          {/* Section Divider */}
          <div className="pt-4 pb-2 px-3 text-[11px] font-mono uppercase tracking-wider text-[#858585]">
            {!isCollapsed ? 'Public & External' : '•'}
          </div>

          <button
            onClick={() => {
              onNavigate('landing');
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center gap-3.5 px-3 py-2.5 rounded-[2px] text-left text-[#B0B0B0] hover:bg-[#171717]/60 hover:text-white transition-colors"
          >
            <Globe className="w-5 h-5 text-[#858585] shrink-0" />
            {!isCollapsed && (
              <span className="text-[15px] font-medium font-sans">
                Public Website
              </span>
            )}
          </button>
        </div>

        {/* User Profile & Organization Footer */}
        <div className="border-t border-[#292929] p-3 bg-[#0d0d0d]">
          {!isCollapsed ? (
            <div className="flex items-center justify-between gap-2 p-2 rounded-[2px] bg-[#171717] border border-[#292929]">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-9 h-9 rounded-[2px] bg-[#202020] border border-[#FF7900]/40 text-[#FF9F43] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  AV
                </div>
                <div className="overflow-hidden">
                  <div className="text-sm font-semibold text-white truncate flex items-center gap-1.5">
                    <span>Alex Vance</span>
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#22C55E]" />
                  </div>
                  <div className="text-xs text-[#858585] truncate font-mono">
                    Lead Ledger Architect
                  </div>
                </div>
              </div>
              <button
                onClick={() => onNavigate('login')}
                title="Sign Out / Switch"
                className="p-1.5 text-[#858585] hover:text-[#FF7900] rounded-[2px] hover:bg-[#202020] transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onNavigate('login')}
              title="Alex Vance (Sign Out)"
              className="w-full flex justify-center py-2 text-[#858585] hover:text-[#FF7900]"
            >
              <LogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
