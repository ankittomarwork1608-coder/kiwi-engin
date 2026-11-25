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
      <div className="bg-[#101010] border-b border-[#292929] px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-col xl:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
            <span className="w-2 h-2 rounded-[1px] bg-[#FF7900]" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              Developer Workbench //
            </span>
            <span className="text-xs font-mono text-[#858585] hidden sm:inline">
              REST-to-GraphQL Studio &amp; Proxy Testing
            </span>
          </div>

          {/* Sub-tabs pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-[2px] bg-[#080808] border border-[#292929]">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-[2px] text-xs font-mono font-medium transition-colors flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#FF7900] text-black font-bold'
                      : 'text-[#B0B0B0] hover:text-white hover:bg-[#171717]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-black' : 'text-[#B0B0B0]'}`} />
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
