import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import AppHeader from './components/AppHeader';
import PlatformView from './components/views/PlatformView';
import DashboardView from './components/views/DashboardView';
import WorkbenchView from './components/views/WorkbenchView';
import SecurityView from './components/views/SecurityView';
import SettingsView from './components/views/SettingsView';
import AuthView from './components/views/AuthView';
import ArchitectureView from './components/views/ArchitectureView';
import FunctionsView from './components/views/FunctionsView';
import DocsView from './components/views/DocsView';
import EmailVerifyView from './components/views/EmailVerifyView';
import { ToastProvider } from './context/ToastContext';

export default function App() {
  const [currentView, setCurrentView] = useState('platform');
  const [activePlaygroundEndpoint, setActivePlaygroundEndpoint] = useState(null);
  const [workbenchSubTab, setWorkbenchSubTab] = useState('forge');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (view) => {
    if (view === 'forge') {
      setCurrentView('workbench');
      setWorkbenchSubTab('forge');
    } else if (view === 'playground') {
      setCurrentView('workbench');
      setWorkbenchSubTab('playground');
    } else if (view === 'vault') {
      setCurrentView('workbench');
      setWorkbenchSubTab('vault');
    } else {
      setCurrentView(view);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const isPlatformView = currentView === 'platform' || currentView === 'landing';
  const isAuthView = currentView === 'login' || currentView === 'auth';

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#080808] text-white flex flex-col font-sans selection:bg-[#FF7900] selection:text-black">
        {/* PUBLIC PLATFORM VIEW: Dedicated top navbar and footer */}
        {isPlatformView && (
          <>
            <Navbar currentView={currentView} onNavigate={handleNavigate} />
            <main className="flex-1 bg-[#080808]">
              <PlatformView onNavigate={handleNavigate} />
            </main>
            <Footer onNavigate={handleNavigate} />
          </>
        )}

        {/* AUTHENTICATION VIEW: Centered minimal card */}
        {isAuthView && (
          <main className="min-h-screen flex items-center justify-center bg-[#080808]">
            <AuthView onNavigate={handleNavigate} />
          </main>
        )}

        {/* ENTERPRISE WORKBENCH & APPLICATION VIEWS: Sidebar + AppHeader layout */}
        {!isPlatformView && !isAuthView && (
          <div className="min-h-screen flex bg-[#080808]">
            {/* Dark Sidebar */}
            <Sidebar
              currentView={currentView}
              onNavigate={handleNavigate}
              isCollapsed={isSidebarCollapsed}
              onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              isMobileOpen={isMobileMenuOpen}
              onCloseMobile={() => setIsMobileMenuOpen(false)}
            />

            {/* Main Application Area */}
            <div
              className={`flex-1 min-w-0 flex flex-col min-h-screen transition-all duration-200 overflow-x-hidden ${
                isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'
              }`}
            >
              {/* App Header */}
              <AppHeader
                currentView={currentView}
                onOpenMobile={() => setIsMobileMenuOpen(true)}
                onNavigate={handleNavigate}
              />

              {/* View Content */}
              <main className="flex-1 min-w-0 bg-[#080808]">
                {currentView === 'workbench' && (
                  <WorkbenchView
                    initialSubTab={workbenchSubTab}
                    initialEndpoint={activePlaygroundEndpoint}
                  />
                )}

                {currentView === 'dashboard' && (
                  <DashboardView onNavigate={handleNavigate} />
                )}

                {currentView === 'security' && <SecurityView />}

                {currentView === 'architecture' && <ArchitectureView />}
                {currentView === 'functions' && <FunctionsView />}
                {currentView === 'docs' && <DocsView onNavigate={handleNavigate} />}
                {currentView === 'verify' && <EmailVerifyView />}
                {currentView === 'settings' && (
                  <SettingsView onNavigate={handleNavigate} />
                )}
              </main>

              {/* Enterprise Sub-Footer */}
              <footer className="h-14 border-t border-[#292929] bg-[#101010] px-6 flex items-center justify-between text-xs text-[#858585] font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-[1px] bg-[#FF7900]" />
                  <span>Kiwi Engine v2.4 — Zero-Copy SIMD REST-to-GraphQL Compiler</span>
                </div>
                <div className="hidden sm:flex items-center gap-4">
                  <span className="text-[#B0B0B0]">Security SLA 99.999%</span>
                  <span>SOC2 Type II Enforced</span>
                  <button
                    onClick={() => handleNavigate('platform')}
                    className="hover:text-white transition-colors"
                  >
                    Platform Overview
                  </button>
                </div>
              </footer>
            </div>
          </div>
        )}
      </div>
    </ToastProvider>
  );
}
