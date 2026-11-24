import React, { useState } from 'react';
import { Sparkles, Play, Database, Cpu } from 'lucide-react';
import SchemaForgeView from './SchemaForgeView';
import QueryPlaygroundView from './QueryPlaygroundView';
import EndpointVaultView from './EndpointVaultView';
import PlaygroundView from './PlaygroundView';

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
    { id: 'playground', label: 'Query Playground', icon: Play, desc: 'Mock Query Proxy & AST' },
    { id: 'vault', label: 'Endpoint Vault', icon: Database, desc: 'Schema Repository & Sync' },
    { id: 'rust', label: 'Rust Engine (SIMD)', icon: Cpu, desc: 'Zero-Copy Compiler' },
  ];

  return (
    <div className="min-h-screen">
      {/* Workbench Sub-Navigation Bar */}
      <div className="sticky top-16 z-40 bg-[#090a0f]/95 backdrop-blur-md border-b border-[#1b202e] px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-kiwi animate-ping" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              Developer Workbench //
            </span>
            <span className="text-xs font-mono text-zinc-400 hidden md:inline">
              REST-to-GraphQL Studio &amp; Proxy Testing
            </span>
          </div>

          {/* Sub-tabs pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0c0e16] border border-[#1f2433]">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-kiwi text-black font-bold shadow-[0_0_15px_rgba(184,255,44,0.35)]'
                      : 'text-zinc-400 hover:text-white hover:bg-[#141824]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-black' : 'text-zinc-400'}`} />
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
