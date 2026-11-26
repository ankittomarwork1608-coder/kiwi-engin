import React from 'react';
import {
  Menu,
  Search,
  Bell,
  ChevronRight,
  Shield,
  Layers,
  Terminal,
  Cpu,
  FileCode,
  BookOpen,
  ShieldCheck,
  BarChart3,
  Zap,
  MailCheck,
  RefreshCw
} from 'lucide-react';

export default function AppHeader({
  currentView,
  onOpenMobile,
  onNavigate
}) {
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

  const getBreadcrumbTitle = () => {
    switch (currentView) {
      case 'platform':
        return 'Platform & Engine Primitives';
      case 'dashboard':
        return 'Engine Performance & Telemetry';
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
      case 'verify':
        return 'Plunk Email Verification Studio';
      case 'settings':
        return 'Organization & API Settings';
      default:
        return 'Kiwi Engine Console';
    }
  };

  return (
    <header className="bg-[#101010] border-b border-[#292929] sticky top-0 z-30 select-none">
      <div className="h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 shrink-0">
          {/* Mobile Hamburger Button */}
          <button
            onClick={onOpenMobile}
            className="lg:hidden p-2 rounded-[2px] bg-[#171717] border border-[#292929] text-[#B0B0B0] hover:text-white"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-sm font-mono">
            <button
              onClick={() => onNavigate('platform')}
              className="text-[#858585] hover:text-[#FF7900] transition-colors hidden sm:inline"
            >
              Kiwi Engine
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#858585] hidden sm:inline" />
            <span className="text-white font-semibold">{getBreadcrumbTitle()}</span>
          </div>
        </div>

        {/* Center: Large Desktop Navigation Links — CENTER-ALIGNED & TRANSPARENT */}
        <nav className="hidden 2xl:flex items-center justify-center gap-1 bg-white/[0.02] backdrop-blur-md p-1 border border-white/10 rounded-[3px] mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-1.5 text-xs font-mono font-medium rounded-[2px] transition-all duration-300 ease-in-out hover:-translate-y-0.5 flex items-center gap-1.5 shrink-0 ${
                  active
                    ? 'bg-[#FF7900]/15 text-[#FF7900] border border-[#FF7900]/50 shadow-[0_0_12px_rgba(255,121,0,0.25)] font-bold'
                    : 'bg-transparent text-white/60 hover:text-white hover:bg-white/[0.06] border border-transparent hover:border-white/10'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#FF7900]' : 'text-white/40'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Center/Right Action items */}
        <div className="flex items-center justify-end gap-3 sm:gap-4 shrink-0">
          {/* Search Bar */}
          <div className="relative hidden 2xl:block w-56">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#858585]" />
            <input
              type="text"
              placeholder="Search (⌘K)..."
              className="w-full pl-9 pr-3 py-1.5 rounded-[2px] bg-[#171717] border border-[#292929] text-xs text-white placeholder-[#858585] focus:outline-none focus:border-[#FF7900]"
            />
          </div>

          {/* Environment Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#171717] border border-[#292929] text-xs font-mono">
            <span className="w-2 h-2 rounded-[1px] bg-[#22C55E]" />
            <span className="text-[#B0B0B0]">Live Core :8080</span>
          </div>

          {/* SIMD Status */}
          <div className="hidden 2xl:flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#202020] border border-[#292929] text-xs font-mono text-[#FF9F43]">
            <Zap className="w-3.5 h-3.5 text-[#FF7900]" />
            <span>SIMD Active</span>
          </div>

          {/* Quick Reload Button */}
          <button
            onClick={() => window.location.reload()}
            className="p-2 rounded-[2px] bg-[#171717] hover:bg-[#202020] border border-[#292929] hover:border-white/20 text-[#B0B0B0] hover:text-white transition-all duration-300"
            title="Reload Application"
          >
            <RefreshCw className="w-4 h-4 hover:rotate-180 transition-transform duration-500" />
          </button>

          {/* Notifications */}
          <button
            onClick={() => onNavigate('settings')}
            className="p-2 rounded-[2px] bg-[#171717] hover:bg-[#202020] border border-[#292929] text-[#B0B0B0] hover:text-white relative transition-colors"
            title="Notification Center"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-[1px] bg-[#FF7900]" />
          </button>
        </div>
      </div>

      {/* Sub-Bar for Navigation — Clean Wrap with 0.3s Transition */}
      <div className="2xl:hidden bg-[#080808]/75 backdrop-blur-xl border-t border-white/8 px-4 py-2.5">
        <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-5xl mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-1.5 text-xs font-mono font-medium rounded-[2px] transition-all duration-300 ease-in-out hover:-translate-y-0.5 flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#FF7900]/15 text-[#FF7900] border border-[#FF7900]/50 shadow-[0_0_12px_rgba(255,121,0,0.25)] font-bold'
                    : 'bg-transparent text-white/60 hover:text-white hover:bg-white/[0.06] border border-white/10 hover:border-white/25'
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
