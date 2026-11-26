import React, { useState } from 'react';
import { Sparkles, Play, Database, Cpu, Zap } from 'lucide-react';
import SchemaForgeView from './SchemaForgeView';
import QueryPlaygroundView from './QueryPlaygroundView';
import EndpointVaultView from './EndpointVaultView';
import PlaygroundView from './PlaygroundView';
import FunctionsView from './FunctionsView';

export default function WorkbenchView({ initialSubTab = 'forge', initialEndpoint = null }) {
  const [activeTab, setActiveTab] = useState(initialSubTab);
  const [playgroundEndpoint, setPlaygroundEndpoint] = useState(initialEndpoint);

  const handleOpenPlaygroundFromForge = (endpointData) => {
    setPlaygroundEndpoint(endpointData);
    setActiveTab('playground');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPlaygroundFromVault = (endpoint) => {
    setPlaygroundEndpoint(endpoint);
    setActiveTab('playground');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenForgeFromVaultOrPlayground = () => {
    setActiveTab('forge');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVault = () => {
    setActiveTab('vault');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tabs = [
    { id: 'forge', label: 'Schema Forge', icon: Sparkles, desc: 'REST ➔ GraphQL SDL' },
    { id: 'custom', label: 'Custom REST Function', icon: Zap, desc: 'Interactive Function Studio' },
    { id: 'playground', label: 'Query Playground', icon: Play, desc: 'Mock Query Proxy & AST' },
    { id: 'vault', label: 'Endpoint Vault', icon: Database, desc: 'Schema Repository & Sync' },
    { id: 'rust', label: 'Kiwi Engine (SIMD)', icon: Cpu, desc: 'Zero-Copy Compiler' },
  ];

  return (
    <div className="min-h-screen">
      {/* Workbench Sub-Navigation Bar */}
      <div className="bg-[#080808]/75 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          {/* Sub-tabs pills with clean wrap & 0.3s transition */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-[3px] bg-white/[0.02] border border-white/10 backdrop-blur-md">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-[2px] text-xs font-mono font-medium transition-all duration-300 ease-in-out hover:-translate-y-0.5 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#FF7900]/15 text-[#FF7900] border border-[#FF7900]/50 shadow-[0_0_12px_rgba(255,121,0,0.25)] font-bold'
                      : 'text-white/60 hover:text-white hover:bg-white/[0.06] border border-transparent hover:border-white/10'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#FF7900]' : 'text-white/40'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Render Active Workbench Sub-view */}
      <div>
        {activeTab === 'forge' && (
          <SchemaForgeView
            onOpenPlayground={handleOpenPlaygroundFromForge}
            onOpenVault={handleOpenVault}
          />
        )}
        {activeTab === 'custom' && <FunctionsView />}
        {activeTab === 'playground' && (
          <QueryPlaygroundView
            initialEndpointData={playgroundEndpoint}
            onOpenForge={handleOpenForgeFromVaultOrPlayground}
          />
        )}
        {activeTab === 'vault' && (
          <EndpointVaultView
            onOpenPlayground={handleOpenPlaygroundFromVault}
            onOpenForge={handleOpenForgeFromVaultOrPlayground}
          />
        )}
        {activeTab === 'rust' && <PlaygroundView />}
      </div>
    </div>
  );
}
