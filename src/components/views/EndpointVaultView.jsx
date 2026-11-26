import React, { useState, useEffect } from 'react';
import {
  Database,
  Search,
  Filter,
  Trash2,
  Edit2,
  Check,
  Copy,
  Download,
  Play,
  RotateCcw,
  Plus,
  FileCode,
  Calendar,
  Globe,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import storageService from '../../services/storageService';
import { useToast } from '../../context/ToastContext';

export default function EndpointVaultView({ onOpenPlayground, onOpenForge }) {
  const { showToast } = useToast();

  const [endpoints, setEndpoints] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMethodFilter, setSelectedMethodFilter] = useState('ALL');

  // Inline rename state
  const [editingId, setEditingId] = useState(null);
  const [editNameText, setEditNameText] = useState('');

  // Expanded cards state (to preview JSON or SDL)
  const [expandedId, setExpandedId] = useState(null);
  const [previewTab, setPreviewTab] = useState('sdl'); // 'sdl' | 'json'

  // Load vault data on mount
  useEffect(() => {
    loadEndpoints();
  }, []);

  const loadEndpoints = () => {
    const data = storageService.getEndpoints();
    setEndpoints(data);
    storageService.syncFromLocalDb().then((synced) => {
      if (synced) setEndpoints(synced);
    });
  };

  // Search and filter logic
  const filteredEndpoints = endpoints.filter((ep) => {
    const matchesSearch =
      ep.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ep.restUrl.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedMethodFilter === 'ALL') return true;
    return true; // if endpoints store method, can filter by method
  });

  // Start inline rename
  const handleStartRename = (ep) => {
    setEditingId(ep.id);
    setEditNameText(ep.name);
  };

  // Save inline rename
  const handleSaveRename = (id) => {
    if (!editNameText.trim()) {
      showToast('Endpoint name cannot be empty.', 'warning');
      return;
    }
    storageService.renameEndpoint(id, editNameText);
    setEditingId(null);
    loadEndpoints();
    showToast(`Renamed endpoint to "${editNameText}".`, 'success');
  };

  // Delete endpoint
  const handleDeleteEndpoint = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}" from Endpoint Vault?`)) {
      storageService.deleteEndpoint(id);
      loadEndpoints();
      showToast(`Deleted "${name}".`, 'info');
    }
  };

  // Copy Schema
  const handleCopySchema = (sdl, name) => {
    navigator.clipboard.writeText(sdl);
    showToast(`Schema for "${name}" copied to clipboard.`, 'success');
  };

  // Export .graphql or .txt file (PRD Section 4 & FR-04)
  const handleExportGraphql = (sdl, name, ext = 'graphql') => {
    const blob = new Blob([sdl], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = (name || 'schema').toLowerCase().replace(/[^a-z0-9]/g, '_');
    link.href = url;
    link.download = `${safeName}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Exported "${safeName}.${ext}".`, 'success');
  };

  // Reset to default sample data (PRD Section 4: Reset Portal & Saved Schemas)
  const handleResetDemoData = () => {
    if (window.confirm('Reset all saved schemas back to initial sample-data.json?')) {
      storageService.resetToSampleData();
      loadEndpoints();
      showToast('Endpoint Vault reset to initial sample-data.json!', 'success');
    }
  };

  // Open in Query Playground
  const handleLaunchPlayground = (ep) => {
    if (onOpenPlayground) {
      onOpenPlayground({
        endpointName: ep.name,
        endpointUrl: ep.restUrl,
        sampleJson: ep.sampleJson,
        generatedSdl: ep.generatedSdl,
      });
    }
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-kiwi uppercase tracking-widest flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" />
              <span>Endpoint Vault // Storage</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono border bg-emerald-500/10 border-emerald-500/30 text-emerald-400">
              PRD FR-05 (localStorage Persistence)
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-white mt-1">
            Endpoint Vault & Schema Repository
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Persisted REST endpoints, synthesized GraphQL SDL schemas, and mock data stored in browser localStorage with sample-data fallback.
          </p>
        </div>

        {/* Global Vault Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleResetDemoData}
            className="px-3 py-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-mono text-xs transition flex items-center gap-1.5"
            title="Reset vault back to initial sample-data.json"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>

          <button
            onClick={onOpenForge}
            className="px-3.5 py-1.5 rounded-xl bg-kiwi text-black font-mono text-xs font-bold hover:bg-kiwi-bright transition shadow-[0_0_15px_rgba(184,255,44,0.25)] flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Forge New Schema</span>
          </button>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-[#0e111a] border border-[#1f2433] rounded-2xl p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
        {/* Search Input */}
        <div className="flex-1 min-w-[260px] relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved endpoints by name or REST URL..."
            className="w-full bg-[#07080e] border border-[#1f2433] rounded-xl pl-9 pr-4 py-2 text-xs font-mono text-zinc-200 focus:border-kiwi outline-none"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 font-mono text-xs text-zinc-400">
          <span className="text-zinc-500 mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </span>
          {['ALL', 'REST', 'FEDERATED'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedMethodFilter(filter)}
              className={`px-3 py-1 rounded-lg transition ${
                selectedMethodFilter === filter
                  ? 'bg-[#181d2c] border border-kiwi/40 text-kiwi font-bold'
                  : 'hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Endpoints List */}
      {filteredEndpoints.length === 0 ? (
        <div className="bg-[#0c0e16] border border-[#1f2433] rounded-2xl p-12 text-center font-mono">
          <Database className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white mb-1">No Endpoints Found</h3>
          <p className="text-xs text-zinc-400 mb-6 max-w-md mx-auto">
            {searchQuery
              ? `No endpoints matched "${searchQuery}". Clear your search or reset sample data.`
              : 'Your Endpoint Vault is currently empty. Synthesize a schema in Schema Forge or restore the initial sample dataset.'}
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={handleResetDemoData}
              className="px-4 py-2 rounded-xl bg-[#161a27] border border-[#262f44] text-zinc-300 hover:text-white text-xs transition"
            >
              Load Sample Data
            </button>
            <button
              onClick={onOpenForge}
              className="px-4 py-2 rounded-xl bg-kiwi text-black font-bold text-xs hover:bg-kiwi-bright transition"
            >
              Create New Schema
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEndpoints.map((ep) => {
            const isEditing = editingId === ep.id;
            const isExpanded = expandedId === ep.id;

            return (
              <div
                key={ep.id}
                className="bg-[#0c0e16] border border-[#1f2433] rounded-2xl overflow-hidden shadow-lg hover:border-[#2a3245] transition-all"
              >
                {/* Main Card Header */}
                <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                  {/* Left: Name and URL */}
                  <div className="flex-1 min-w-[260px]">
                    <div className="flex items-center gap-2 mb-1.5">
                      {isEditing ? (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={editNameText}
                            onChange={(e) => setEditNameText(e.target.value)}
                            className="bg-[#07080e] border border-kiwi px-2 py-0.5 rounded text-sm font-bold text-white font-mono outline-none"
                            autoFocus
                          />
                          <button
                            onClick={() => handleSaveRename(ep.id)}
                            className="p-1 rounded bg-kiwi text-black hover:bg-kiwi-bright"
                            title="Save Rename"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-white font-bold text-base tracking-tight font-sans">
                            {ep.name}
                          </span>
                          <button
                            onClick={() => handleStartRename(ep)}
                            className="text-zinc-500 hover:text-zinc-300 p-0.5 transition"
                            title="Rename Endpoint"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                        </div>
                      )}

                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-kiwi/10 border border-kiwi/30 text-kiwi font-bold">
                        GraphQL SDL
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
                      <span className="flex items-center gap-1 text-zinc-300">
                        <Globe className="w-3 h-3 text-sky-400" />
                        <span className="truncate max-w-sm sm:max-w-md">{ep.restUrl}</span>
                      </span>
                      <span className="text-zinc-600">•</span>
                      <span className="flex items-center gap-1 text-zinc-500">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(ep.createdAt).toLocaleDateString()}</span>
                      </span>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2">
                    {/* Open in Playground */}
                    <button
                      onClick={() => handleLaunchPlayground(ep)}
                      className="px-3 py-1.5 rounded-xl bg-[#141b2b] border border-sky-500/40 text-sky-300 hover:bg-sky-500 hover:text-black font-mono text-xs font-semibold transition flex items-center gap-1.5 shadow-[0_0_12px_rgba(56,189,248,0.2)]"
                      title="Open in GraphQL Query Playground"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Playground</span>
                    </button>

                    {/* Copy Schema */}
                    <button
                      onClick={() => handleCopySchema(ep.generatedSdl, ep.name)}
                      className="p-2 rounded-xl bg-[#161a27] border border-[#262f44] text-zinc-300 hover:text-white transition"
                      title="Copy GraphQL SDL"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>

                    {/* Export .graphql */}
                    <button
                      onClick={() => handleExportGraphql(ep.generatedSdl, ep.name)}
                      className="p-2 rounded-xl bg-[#161a27] border border-[#262f44] text-zinc-300 hover:text-white transition"
                      title="Download .graphql file"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => handleDeleteEndpoint(ep.id, ep.name)}
                      className="p-2 rounded-xl bg-[#1c1216] border border-rose-500/30 text-rose-400 hover:bg-rose-500 hover:text-black transition"
                      title="Delete Endpoint"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    {/* Expand Details Toggle */}
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : ep.id)}
                      className="p-2 rounded-xl bg-[#161a27] border border-[#262f44] text-zinc-400 hover:text-white transition ml-1"
                      title={isExpanded ? 'Collapse' : 'Inspect Code'}
                    >
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Collapsible Code Preview Pane */}
                {isExpanded && (
                  <div className="border-t border-[#1f2433] bg-[#07080e] p-4 font-mono text-xs">
                    <div className="flex items-center gap-2 mb-3">
                      <button
                        onClick={() => setPreviewTab('sdl')}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold transition ${
                          previewTab === 'sdl'
                            ? 'bg-kiwi text-black'
                            : 'text-zinc-400 hover:text-white bg-[#121520]'
                        }`}
                      >
                        Generated GraphQL SDL
                      </button>
                      <button
                        onClick={() => setPreviewTab('json')}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold transition ${
                          previewTab === 'json'
                            ? 'bg-kiwi text-black'
                            : 'text-zinc-400 hover:text-white bg-[#121520]'
                        }`}
                      >
                        Raw REST JSON Payload
                      </button>
                    </div>

                    <pre className="max-h-60 overflow-auto text-zinc-300 leading-relaxed m-0 p-3 bg-[#0a0d14] rounded-xl border border-[#1b212f]">
                      {previewTab === 'sdl' ? ep.generatedSdl : ep.sampleJson}
                    </pre>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
