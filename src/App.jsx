import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FintechLandingView from './components/views/FintechLandingView';
import DashboardView from './components/views/DashboardView';
import TransactionsView from './components/views/TransactionsView';
import WorkbenchView from './components/views/WorkbenchView';
import SettingsView from './components/views/SettingsView';
import AuthView from './components/views/AuthView';
import ArchitectureView from './components/views/ArchitectureView';
import FunctionsView from './components/views/FunctionsView';
import DocsView from './components/views/DocsView';
import { ToastProvider } from './context/ToastContext';

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [activePlaygroundEndpoint, setActivePlaygroundEndpoint] = useState(null);
  const [workbenchSubTab, setWorkbenchSubTab] = useState('forge');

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

  const handleOpenPlayground = (endpoint) => {
    setActivePlaygroundEndpoint(endpoint || null);
    setCurrentView('workbench');
    setWorkbenchSubTab('playground');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#080808] text-white flex flex-col font-sans selection:bg-[#FF7900] selection:text-black">
        {/* Navigation */}
        <Navbar currentView={currentView} onNavigate={handleNavigate} />
        
        {/* Main Content Area */}
        <main className="flex-1 bg-[#080808]">
          {(currentView === 'landing' || currentView === 'platform') && (
            <FintechLandingView onNavigate={handleNavigate} />
          )}

          {currentView === 'dashboard' && (
            <DashboardView onNavigate={handleNavigate} />
          )}

          {currentView === 'transactions' && (
            <TransactionsView onNavigate={handleNavigate} />
          )}

          {currentView === 'workbench' && (
            <WorkbenchView 
              initialSubTab={workbenchSubTab} 
              initialEndpoint={activePlaygroundEndpoint} 
            />
          )}

          {currentView === 'settings' && (
            <SettingsView onNavigate={handleNavigate} />
          )}

          {(currentView === 'login' || currentView === 'auth') && (
            <AuthView onNavigate={handleNavigate} />
          )}

          {currentView === 'architecture' && <ArchitectureView />}
          {currentView === 'functions' && <FunctionsView />}
          {currentView === 'docs' && <DocsView onNavigate={handleNavigate} />}
        </main>

        {/* Static Footer */}
        <Footer onNavigate={handleNavigate} />
      </div>
    </ToastProvider>
  );
}
