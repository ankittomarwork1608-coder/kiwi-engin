import React from 'react';
import {
  Menu,
  Search,
  Bell,
  CheckCircle2,
  ChevronRight,
  Shield,
  Layers
} from 'lucide-react';

export default function AppHeader({
  currentView,
  onOpenMobile,
  onNavigate
}) {
  const getBreadcrumbTitle = () => {
    switch (currentView) {
      case 'platform':
        return 'Platform & Engine Primitives';
      case 'dashboard':
        return 'Executive Financial Dashboard';
      case 'transactions':
        return 'General Ledger & Settlements';
      case 'workbench':
        return 'Developer Workbench & PRD Studio';
      case 'architecture':
        return 'Compiler Pipeline Architecture';
      case 'functions':
        return 'Directives, SDKs & Smart Rules';
      case 'docs':
        return 'Developer & API Documentation';
      case 'security':
        return 'Enterprise Security & Compliance';
      case 'settings':
        return 'Organization & Security Settings';
      default:
        return 'Kiwi Engine Console';
    }
  };

  return (
    <header className="h-16 bg-[#101010] border-b border-[#292929] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger Button */}
        <button
          onClick={onOpenMobile}
          className="lg:hidden p-2 rounded-[2px] bg-[#171717] border border-[#292929] text-[#B0B0B0] hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-sm font-mono">
          <span className="text-[#858585] hidden sm:inline">Kiwi Engine</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#858585] hidden sm:inline" />
          <span className="text-white font-semibold">{getBreadcrumbTitle()}</span>
        </div>
      </div>

      {/* Center/Right Action items */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Search Bar */}
        <div className="relative hidden md:block w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#858585]" />
          <input
            type="text"
            placeholder="Search transactions, accounts (⌘K)..."
            className="w-full pl-9 pr-3 py-1.5 rounded-[2px] bg-[#171717] border border-[#292929] text-xs text-white placeholder-[#858585] focus:outline-none focus:border-[#FF7900]"
          />
        </div>

        {/* Environment Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#171717] border border-[#292929] text-xs font-mono">
          <span className="w-2 h-2 rounded-[1px] bg-[#22C55E]" />
          <span className="text-[#B0B0B0]">Live Core</span>
        </div>

        {/* Audit Status */}
        <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#202020] border border-[#292929] text-xs font-mono text-[#FF9F43]">
          <Shield className="w-3.5 h-3.5 text-[#FF7900]" />
          <span>Double-Entry Balanced</span>
        </div>

        {/* Notifications */}
        <button
          onClick={() => onNavigate('settings')}
          className="p-2 rounded-[2px] bg-[#171717] hover:bg-[#202020] border border-[#292929] text-[#B0B0B0] hover:text-white relative transition-colors"
          title="Notification Center"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-[1px] bg-[#FF7900]" />
        </button>

        {/* Workbench Quick Toggle */}
        <button
          onClick={() => onNavigate('workbench')}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] bg-[#171717] hover:bg-[#202020] border border-[#292929] text-xs font-mono text-white transition-colors"
        >
          <Layers className="w-3.5 h-3.5 text-[#FF7900]" />
          <span>PRD Studio</span>
        </button>
      </div>
    </header>
  );
}
