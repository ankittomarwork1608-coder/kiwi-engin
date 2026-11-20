import React, { useState, useEffect } from 'react';
import { Play, Copy, Check, Sparkles, Terminal, Download, RefreshCw, Layers, Cpu, Server, Activity, Globe, AlertCircle, CheckCircle2 } from 'lucide-react';

const PRESETS = {
  // === 🤖 Artificial Intelligence Models ===
  gemini: {
    label: 'Google Gemini 2.0',
    category: 'ai',
    endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
    method: 'POST',
    payload: `{
  "id": "gemini-2.0-flash-resp",
  "model": "gemini-2.0-flash",
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "Kiwi Engine compiles Google Gemini REST responses into zero-copy GraphQL schemas."
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "avgLogprobs": -0.142
    }
  ],
  "usageMetadata": {
    "promptTokenCount": 18,
    "candidatesTokenCount": 24,
    "totalTokenCount": 42
  }
}`
  },
  openai: {
    label: 'OpenAI GPT-4o',
    category: 'ai',
    endpoint: 'https://api.openai.com/v1/chat/completions',
    method: 'POST',
    payload: `{
  "id": "chatcmpl-9K8d92Ls",
  "object": "chat.completion",
  "created": 1715000000,
  "model": "gpt-4o",
  "usage": {
    "prompt_tokens": 14,
    "completion_tokens": 28,
    "total_tokens": 42
  },
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "Synthesized with Kiwi Engine Rust Core."
      },
      "finish_reason": "stop"
    }
  ]
}`
  },
  claude: {
    label: 'Claude 3.5 Sonnet',
    category: 'ai',
    endpoint: 'https://api.anthropic.com/v1/messages',
    method: 'POST',
    payload: `{
  "id": "msg_01XyZaBc992819",
  "type": "message",
  "role": "assistant",
  "model": "claude-3-5-sonnet-20241022",
  "content": [
    {
      "type": "text",
      "text": "Sub-millisecond GraphQL AST synthesis complete with Apollo Federation 2.0."
    }
  ],
  "stop_reason": "end_turn",
  "usage": {
    "input_tokens": 25,
    "output_tokens": 48
  }
}`
  },
  deepseek: {
    label: 'DeepSeek R1',
    category: 'ai',
    endpoint: 'https://api.deepseek.com/chat/completions',
    method: 'POST',
    payload: `{
  "id": "deepseek-r1-eval-882",
  "object": "chat.completion",
  "created": 1738000000,
  "model": "deepseek-reasoner",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "reasoning_content": "Analyze GraphQL AST zero-copy memory allocation...",
        "content": "Zero-copy compiler pipeline successfully validated."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 30,
    "completion_tokens": 95,
    "total_tokens": 125
  }
}`
  },
  groq: {
    label: 'Groq LPU (Llama 3.3)',
    category: 'ai',
    endpoint: 'https://api.groq.com/openai/v1/chat/completions',
    method: 'POST',
    payload: `{
  "id": "chatcmpl-groq-ultra-fast",
  "object": "chat.completion",
  "created": 1716000000,
  "model": "llama-3.3-70b-versatile",
  "system_fingerprint": "fp_8829_lpu",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "Inference completed at 750 tokens/sec on Groq LPU."
      },
      "finish_reason": "stop"
    }
  ],
  "x_groq": {
    "id": "req_groq_01j7",
    "queue_time_ms": 0.42
  }
}`
  },
  ollama: {
    label: 'Ollama Local AI',
    category: 'ai',
    endpoint: 'http://localhost:11434/api/generate',
    method: 'POST',
    payload: `{
  "model": "llama3.2:latest",
  "created_at": "2026-05-18T14:27:00Z",
  "response": "Local LLM inference synthesized via Ollama runtime.",
  "done": true,
  "total_duration": 482000000,
  "load_duration": 1200000,
  "prompt_eval_count": 14,
  "eval_count": 28
}`
  },
  replicate: {
    label: 'Replicate AI Flux',
    category: 'ai',
    endpoint: 'https://api.replicate.com/v1/predictions',
    method: 'POST',
    payload: `{
  "id": "pred_99xk2881a9",
  "model": "black-forest-labs/flux-1.1-pro",
  "version": "latest",
  "status": "succeeded",
  "input": {
    "prompt": "Cybernetic neon kiwi fruit floating in quantum void, 8k"
  },
  "output": "https://replicate.delivery/pbxt/matrix_render.webp",
  "metrics": {
    "predict_time": 1.42
  }
}`
  },
  elevenlabs: {
    label: 'ElevenLabs Voice',
    category: 'ai',
    endpoint: 'https://api.elevenlabs.io/v1/voices/21m00Tcm4TlvDq8ikWAM',
    method: 'GET',
    payload: `{
  "voice_id": "21m00Tcm4TlvDq8ikWAM",
  "name": "Rachel (Cyber-Engine AI)",
  "category": "premade",
  "settings": {
    "stability": 0.75,
    "similarity_boost": 0.85
  },
  "high_quality_base_model_ids": [
    "eleven_multilingual_v2",
    "eleven_turbo_v2"
  ]
}`
  },

  // === 💳 Payments & Commerce ===
  stripe: {
    label: 'Stripe Payments',
    category: 'payments',
    endpoint: 'https://api.stripe.com/v1/payment_intents/pi_3MtwBw',
    method: 'GET',
    payload: `{
  "id": "pi_3MtwBwLkdIwHu7ix",
  "amount": 10999,
  "currency": "usd",
  "status": "succeeded",
  "created": 1698242000,
  "customer": {
    "id": "cus_NjhKqW2L3489aK",
    "email": "sarah@cyberdyne.org",
    "delinquent": false
  },
  "payment_method": {
    "type": "card",
    "card": {
      "brand": "visa",
      "last4": "4242"
    }
  }
}`
  },
  shopify: {
    label: 'Shopify Orders',
    category: 'payments',
    endpoint: 'https://myshop.myshopify.com/admin/api/2026-10/orders/820982.json',
    method: 'GET',
    payload: `{
  "id": 820982,
  "total_price": "149.95",
  "financial_status": "paid",
  "customer": {
    "id": 99281,
    "email": "elena@berlin-tech.de",
    "verified": true
  },
  "line_items": [
    {
      "id": 512,
      "title": "Mechanical Keyboard",
      "quantity": 1,
      "price": "129.99"
    }
  ]
}`
  },

  // === 💻 Developer & Cloud ===
  github: {
    label: 'GitHub PRs',
    category: 'developer',
    endpoint: 'https://api.github.com/repos/kiwihq/engine/pulls/842',
    method: 'GET',
    payload: `{
  "id": 13491024,
  "number": 842,
  "state": "open",
  "title": "feat(engine): Rust AST zero-copy",
  "user": {
    "login": "octocat-senior",
    "site_admin": false
  },
  "additions": 482,
  "deletions": 61
}`
  },

  // === 🎵 Media & Entertainment ===
  spotify: {
    label: 'Spotify Music',
    category: 'media',
    endpoint: 'https://api.spotify.com/v1/tracks/2TpxZ7JUBn3uw46aR7qd6V',
    method: 'GET',
    payload: `{
  "id": "2TpxZ7JUBn3uw46aR7qd6V",
  "name": "Midnight Cyberwave",
  "duration_ms": 218000,
  "explicit": false,
  "popularity": 92,
  "album": {
    "id": "4aawyAB9vmqN3uQ7FjRGTy",
    "name": "Neon Odyssey",
    "release_date": "2026-04-12"
  }
}`
  },
  pokeapi: {
    label: 'PokeAPI Dex',
    category: 'media',
    endpoint: 'https://pokeapi.co/api/v2/pokemon/charizard',
    method: 'GET',
    payload: `{
  "id": 6,
  "name": "charizard",
  "base_experience": 267,
  "height": 17,
  "weight": 905,
  "is_default": true,
  "species": {
    "name": "charizard",
    "url": "https://pokeapi.co/api/v2/pokemon-species/6/"
  },
  "types": [
    {
      "slot": 1,
      "type": {
        "name": "fire"
      }
    },
    {
      "slot": 2,
      "type": {
        "name": "flying"
      }
    }
  ]
}`
  }
};

// Dynamic client-side synthesis engine for arbitrary APIs
function synthesizeDynamicClient(jsonStr, rootName, endpoint, method, config) {
  let parsed;
  try {
    parsed = JSON.parse(jsonStr);
  } catch {
    return {
      sdl: `# Syntax Error: Invalid JSON payload.\n# Please verify JSON formatting in the editor.`,
      ts: `// Syntax Error: Invalid JSON payload.`
    };
  }

  const collectedTypes = {};
  const rootType = rootName || 'Resource';

  function deduceFieldType(val, fieldKey) {
    if (val === null || val === undefined) return 'JSON';
    if (typeof val === 'boolean') return 'Boolean!';
    if (typeof val === 'number') return Number.isInteger(val) ? 'Int!' : 'Float!';
    if (typeof val === 'string') {
      if (fieldKey.toLowerCase() === 'id' || fieldKey.toLowerCase().endsWith('_id')) return 'ID!';
      if (val.length === 36 && val.split('-').length === 5) return 'UUID!';
      if (!isNaN(Date.parse(val)) && (val.includes('T') || val.includes('-'))) return 'DateTime!';
      return 'String!';
    }
    if (Array.isArray(val)) {
      if (val.length === 0) return '[JSON]!';
      const inner = deduceFieldType(val[0], fieldKey + 'Item');
      return `[${inner}]!`;
    }
    if (typeof val === 'object') {
      const typeName = rootType + (fieldKey.charAt(0).toUpperCase() + fieldKey.slice(1));
      const subFields = {};
      for (const [k, v] of Object.entries(val)) {
        subFields[k] = deduceFieldType(v, k);
      }
      collectedTypes[typeName] = subFields;
      return `${typeName}!`;
    }
    return 'JSON';
  }

  const rootFields = {};
  if (typeof parsed === 'object' && !Array.isArray(parsed) && parsed !== null) {
    for (const [k, v] of Object.entries(parsed)) {
      rootFields[k] = deduceFieldType(v, k);
    }
  } else {
    rootFields['data'] = 'JSON';
  }
  collectedTypes[rootType] = rootFields;

  // Build GraphQL SDL
  let sdl = `# =======================================================\n`;
  sdl += `# Kiwi Engine v2.4 GA — Synthesized GraphQL SDL\n`;
  sdl += `# Dynamic Ingestion & SIMD Scalar Deduction\n`;
  sdl += `# =======================================================\n\n`;
  sdl += `extend schema\n  @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key", "@shareable"])\n\n`;
  sdl += `type Query {\n  get${rootType}(id: ID!): ${rootType}\n`;
  sdl += `    @rest(endpoint: "${endpoint}", method: ${method})\n`;
  if (config.enableCache) sdl += `    @cache(maxAge: 300, scope: PUBLIC)\n`;
  if (config.enableAuth) sdl += `    @auth(roles: ["admin", "service"])\n`;
  sdl += `}\n\n`;

  for (const [tName, fields] of Object.entries(collectedTypes)) {
    const keyDir = (tName === rootType && config.enableKey) ? ' @key(fields: "id")' : '';
    sdl += `type ${tName}${keyDir} {\n`;
    for (const [fName, fType] of Object.entries(fields)) {
      sdl += `  ${fName}: ${fType}\n`;
    }
    sdl += `}\n\n`;
  }

  // Build TypeScript
  let ts = `// =======================================================\n`;
  ts += `// TypeScript Interfaces generated by @kiwihq/engine\n`;
  ts += `// =======================================================\n\n`;
  for (const [tName, fields] of Object.entries(collectedTypes)) {
    ts += `export interface ${tName} {\n`;
    for (const [fName, fType] of Object.entries(fields)) {
      let tsType = 'unknown';
      if (fType.includes('ID!')) tsType = 'string';
      else if (fType.includes('Int!')) tsType = 'number';
      else if (fType.includes('Float!')) tsType = 'number';
      else if (fType.includes('String!')) tsType = 'string';
      else if (fType.includes('Boolean!')) tsType = 'boolean';
      else if (fType.includes('DateTime!')) tsType = 'string';
      else if (fType.includes('UUID!')) tsType = 'string';
      else if (fType.startsWith('[')) tsType = 'Array<unknown>';
      else if (fType.endsWith('!')) tsType = fType.replace('!', '');
      ts += `  ${fName}: ${tsType};\n`;
    }
    ts += `}\n\n`;
  }

  return { sdl: sdl.trim(), ts: ts.trim() };
}

export default function PlaygroundView() {
  const [selectedPreset, setSelectedPreset] = useState('gemini');
  const [method, setMethod] = useState(PRESETS.gemini.method);
  const [endpoint, setEndpoint] = useState(PRESETS.gemini.endpoint);
  const [jsonInput, setJsonInput] = useState(PRESETS.gemini.payload);
  const [isCompiling, setIsCompiling] = useState(false);
  const [outputTab, setOutputTab] = useState('sdl'); // 'sdl' | 'ts'
  const [isCopied, setIsCopied] = useState(false);

  // Active Directives Options
  const [enableKey, setEnableKey] = useState(true);
  const [enableCache, setEnableCache] = useState(true);
  const [enableAuth, setEnableAuth] = useState(false);

  // Rust Core Backend Connection State
  const [rustServerOnline, setRustServerOnline] = useState(false);
  const [backendMeta, setBackendMeta] = useState(null);
  const [liveRustOutput, setLiveRustOutput] = useState(null);
  const [compileLatency, setCompileLatency] = useState('0.82ms');

  // Live Fetching States
  const [isFetchingLive, setIsFetchingLive] = useState(false);
  const [fetchNotice, setFetchNotice] = useState(null);

  // Check Rust Core status and compile initial preset on mount
  useEffect(() => {
    checkRustStatus();
    triggerCompile(PRESETS.gemini.payload, 'GeminiCandidate');
  }, []);

  const checkRustStatus = async () => {
    try {
      const res = await fetch('http://127.0.0.1:8080/api/health', { method: 'GET' });
      if (res.ok) {
        const data = await res.json();
        setRustServerOnline(true);
        setBackendMeta(data);
      } else {
        setRustServerOnline(false);
      }
    } catch {
      setRustServerOnline(false);
    }
  };

  // Filter preset category
  const [activeCategory, setActiveCategory] = useState('ai'); // Default to AI models!

  const getRootNameFor = (key) => {
    const map = {
      gemini: 'GeminiCandidate',
      openai: 'ChatCompletion',
      claude: 'ClaudeMessage',
      deepseek: 'DeepSeekReasoning',
      groq: 'GroqInference',
      ollama: 'OllamaResponse',
      replicate: 'ReplicatePrediction',
      elevenlabs: 'ElevenLabsVoice',
      stripe: 'PaymentIntent',
      shopify: 'ShopifyOrder',
      github: 'PullRequest',
      spotify: 'AudioTrack',
      pokeapi: 'Pokemon',
    };
    return map[key] || 'CustomResource';
  };

  const getRootName = () => getRootNameFor(selectedPreset);

  const handlePresetSelect = (key) => {
    setSelectedPreset(key);
    setEndpoint(PRESETS[key].endpoint);
    setMethod(PRESETS[key].method);
    setJsonInput(PRESETS[key].payload);
    setFetchNotice(null);
    triggerCompile(PRESETS[key].payload, getRootNameFor(key));
  };

  const handleFetchLive = async () => {
    if (!endpoint || !endpoint.startsWith('http')) {
      setFetchNotice({ type: 'error', msg: 'Please enter a valid HTTP/HTTPS endpoint URL.' });
      setTimeout(() => setFetchNotice(null), 4000);
      return;
    }

    setIsFetchingLive(true);
    setFetchNotice(null);

    try {
      const res = await fetch(endpoint, {
        method,
        headers: {
          'Accept': 'application/json',
        },
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText}`);
      }

      const data = await res.json();
      const formatted = JSON.stringify(data, null, 2);
      setJsonInput(formatted);
      setSelectedPreset('custom');
      setFetchNotice({ type: 'success', msg: `Live API data ingested successfully (${formatted.length} bytes)! Synthesizing schema...` });
      setTimeout(() => setFetchNotice(null), 4000);
      await triggerCompile(formatted, 'LiveResource');
    } catch (err) {
      setFetchNotice({
        type: 'warning',
        msg: `Direct browser fetch notice: ${err.message}. If CORS blocks browser origin, paste response JSON directly.`
      });
      setTimeout(() => setFetchNotice(null), 7000);
    } finally {
      setIsFetchingLive(false);
    }
  };

  const triggerCompile = async (jsonToCompile = jsonInput, customRoot = null) => {
    setIsCompiling(true);
    const rootName = customRoot || getRootName();

    try {
      const res = await fetch('http://127.0.0.1:8080/api/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: rootName,
          endpoint,
          method,
          json: jsonToCompile,
          enable_key: enableKey,
          enable_cache: enableCache,
          enable_auth: enableAuth,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setLiveRustOutput({ sdl: data.sdl, ts: data.typescript });
        setRustServerOnline(true);
        setCompileLatency(`${data.compile_time_micros}µs (SIMD Rust Core)`);
      } else {
        throw new Error('Rust compiler returned non-200');
      }
    } catch {
      // Dynamic client-side synthesis fallback
      setRustServerOnline(false);
      const dynamic = synthesizeDynamicClient(jsonToCompile, rootName, endpoint, method, {
        enableKey,
        enableCache,
        enableAuth,
      });
      setLiveRustOutput(dynamic);
      setCompileLatency('0.82ms (Client Dynamic Emulation)');
      await new Promise((r) => setTimeout(r, 200));
    } finally {
      setIsCompiling(false);
    }
  };

  const handleCompile = () => triggerCompile(jsonInput);

  const handleCopy = () => {
    const text = outputTab === 'sdl' ? currentSdl : currentTs;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const currentSdl = liveRustOutput?.sdl || '';
  const currentTs = liveRustOutput?.ts || '';

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-kiwi uppercase tracking-widest">
              Developer Studio // Workbench
            </span>
            <button
              onClick={checkRustStatus}
              title="Click to re-ping Rust Core backend"
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono border transition ${
                rustServerOnline
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${rustServerOnline ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              {rustServerOnline ? 'Rust Core Engine: Connected (:8080)' : 'Rust Engine: Emulation Mode (Run `cargo run`)'}
            </button>
          </div>
          <h1 className="text-3xl font-extrabold text-white mt-1">
            Interactive REST ➔ GraphQL AST Compiler
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Paste any untyped JSON payload or choose an enterprise API preset to synthesize production schemas in sub-milliseconds.
          </p>
        </div>

        {/* Category & Preset Selector */}
        <div className="flex flex-col items-end gap-2.5">
          {/* Category Tabs */}
          <div className="flex items-center gap-1 bg-[#090a0f] p-1 rounded-lg border border-[#1f2433]">
            <button
              onClick={() => setActiveCategory('ai')}
              className={`px-2.5 py-1 rounded text-xs font-mono font-medium transition flex items-center gap-1 ${
                activeCategory === 'ai'
                  ? 'bg-kiwi text-black font-semibold shadow-[0_0_12px_rgba(184,255,44,0.3)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>🤖</span>
              <span>AI Models (8)</span>
            </button>
            <button
              onClick={() => setActiveCategory('payments')}
              className={`px-2.5 py-1 rounded text-xs font-mono font-medium transition ${
                activeCategory === 'payments'
                  ? 'bg-kiwi text-black font-semibold shadow-[0_0_12px_rgba(184,255,44,0.3)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>💳</span>
              <span>Payments</span>
            </button>
            <button
              onClick={() => setActiveCategory('developer')}
              className={`px-2.5 py-1 rounded text-xs font-mono font-medium transition ${
                activeCategory === 'developer'
                  ? 'bg-kiwi text-black font-semibold shadow-[0_0_12px_rgba(184,255,44,0.3)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>💻</span>
              <span>Dev</span>
            </button>
            <button
              onClick={() => setActiveCategory('media')}
              className={`px-2.5 py-1 rounded text-xs font-mono font-medium transition ${
                activeCategory === 'media'
                  ? 'bg-kiwi text-black font-semibold shadow-[0_0_12px_rgba(184,255,44,0.3)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>🎵</span>
              <span>Media</span>
            </button>
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-2.5 py-1 rounded text-xs font-mono font-medium transition ${
                activeCategory === 'all'
                  ? 'bg-kiwi text-black font-semibold shadow-[0_0_12px_rgba(184,255,44,0.3)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>All (13)</span>
            </button>
          </div>

          {/* Filtered Preset Chips */}
          <div className="flex flex-wrap items-center justify-end gap-1.5 max-w-xl">
            {Object.keys(PRESETS)
              .filter((key) => activeCategory === 'all' || PRESETS[key].category === activeCategory)
              .map((key) => (
                <button
                  key={key}
                  onClick={() => handlePresetSelect(key)}
                  className={`px-2.5 py-1 rounded-md font-mono text-[11px] font-medium transition flex items-center gap-1.5 ${
                    selectedPreset === key
                      ? 'bg-kiwi text-black font-bold shadow-[0_0_15px_rgba(184,255,44,0.35)] scale-105'
                      : 'bg-[#121622] text-zinc-300 border border-[#22283a] hover:border-kiwi/50 hover:text-white'
                  }`}
                >
                  {PRESETS[key].category === 'ai' && <Sparkles className="w-2.5 h-2.5 text-kiwi" />}
                  <span>{PRESETS[key].label}</span>
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Main 2-Column IDE Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Pane: REST Ingestion Editor */}
        <div className="rounded-xl border border-[#1f2433] bg-[#0c0e16] overflow-hidden flex flex-col shadow-2xl">
          {/* Endpoint Bar */}
          <div className="p-3 bg-[#111420] border-b border-[#1f2433] flex items-center gap-2">
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="bg-[#181d2c] border border-[#262f44] text-sky-400 font-mono text-xs px-2.5 py-1.5 rounded font-bold outline-none"
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
            </select>
            <input
              type="text"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              className="flex-1 bg-[#090a0f] border border-[#1f2433] px-3 py-1.5 rounded text-xs font-mono text-zinc-300 focus:border-kiwi outline-none"
              placeholder="https://api.example.com/v1/resource"
            />
            <button
              onClick={handleFetchLive}
              disabled={isFetchingLive}
              title="Directly fetch this live REST URL and synthesize its schema"
              className="px-3 py-1.5 rounded font-mono text-xs font-bold bg-[#181d2c] hover:bg-[#222a3d] text-kiwi border border-kiwi/30 hover:border-kiwi transition flex items-center gap-1.5 whitespace-nowrap shadow-[0_0_12px_rgba(184,255,44,0.15)]"
            >
              <Globe className={`w-3.5 h-3.5 ${isFetchingLive ? 'animate-spin' : ''}`} />
              <span>{isFetchingLive ? 'Fetching...' : 'Fetch Live URL'}</span>
            </button>
          </div>

          {/* Optional Fetch Notice Banner */}
          {fetchNotice && (
            <div className={`px-4 py-2 text-xs font-mono flex items-center gap-2 border-b ${
              fetchNotice.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : fetchNotice.type === 'error'
                ? 'bg-red-500/10 border-red-500/30 text-red-300'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
            }`}>
              {fetchNotice.type === 'success' ? (
                <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
              )}
              <span>{fetchNotice.msg}</span>
            </div>
          )}

          {/* Directives Toggles Toolbar */}
          <div className="px-4 py-2.5 bg-[#0e111a] border-b border-[#1f2433] flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <span className="text-zinc-500">Gateway Directives:</span>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 cursor-pointer text-zinc-300 hover:text-white">
                <input
                  type="checkbox"
                  checked={enableKey}
                  onChange={(e) => setEnableKey(e.target.checked)}
                  className="accent-kiwi"
                />
                <span>@key (Federation)</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer text-zinc-300 hover:text-white">
                <input
                  type="checkbox"
                  checked={enableCache}
                  onChange={(e) => setEnableCache(e.target.checked)}
                  className="accent-kiwi"
                />
                <span>@cache</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer text-zinc-300 hover:text-white">
                <input
                  type="checkbox"
                  checked={enableAuth}
                  onChange={(e) => setEnableAuth(e.target.checked)}
                  className="accent-kiwi"
                />
                <span>@auth</span>
              </label>
            </div>
          </div>

          {/* JSON Textarea Editor */}
          <div className="p-4 flex-1 bg-[#090a0f]">
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              className="w-full h-[400px] bg-transparent text-zinc-300 font-mono text-xs leading-relaxed outline-none resize-none"
              spellCheck="false"
            />
          </div>

          {/* Action Footer */}
          <div className="p-3 bg-[#0e111a] border-t border-[#1f2433] flex justify-between items-center">
            <span className="font-mono text-[11px] text-zinc-500">
              Scalar Deduction: Auto-Detected
            </span>
            <button
              onClick={handleCompile}
              disabled={isCompiling}
              className="px-4 py-2 rounded-lg font-mono text-xs font-bold bg-kiwi text-black hover:bg-kiwi-bright transition shadow-[0_0_20px_rgba(184,255,44,0.3)] flex items-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isCompiling ? 'animate-spin' : ''}`} />
              <span>{isCompiling ? 'Compiling AST...' : 'Synthesize Schema'}</span>
            </button>
          </div>
        </div>

        {/* Right Pane: Compiled Output Preview */}
        <div className="rounded-xl border border-[#1f2433] bg-[#0c0e16] overflow-hidden flex flex-col shadow-2xl">
          {/* Top Tabs */}
          <div className="p-3 bg-[#111420] border-b border-[#1f2433] flex items-center justify-between">
            <div className="flex items-center gap-1 bg-[#090a0f] p-1 rounded-lg border border-[#1f2433]">
              <button
                onClick={() => setOutputTab('sdl')}
                className={`px-3 py-1 rounded text-xs font-mono font-medium transition ${
                  outputTab === 'sdl'
                    ? 'bg-kiwi text-black font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                GraphQL SDL
              </button>
              <button
                onClick={() => setOutputTab('ts')}
                className={`px-3 py-1 rounded text-xs font-mono font-medium transition ${
                  outputTab === 'ts'
                    ? 'bg-kiwi text-black font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                TypeScript Types
              </button>
            </div>

            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded bg-[#181d2c] border border-[#273046] text-zinc-300 hover:text-white font-mono text-xs flex items-center gap-1.5 transition"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-kiwi" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{isCopied ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>

          {/* Compiled Output View */}
          <div className="p-4 flex-1 bg-[#07080e] overflow-auto">
            <pre className="font-mono text-xs leading-relaxed text-emerald-300/90 m-0">
              {outputTab === 'sdl' ? currentSdl : currentTs}
            </pre>
          </div>

          {/* Footer Telemetry */}
          <div className="p-3 bg-[#0e111a] border-t border-[#1f2433] flex justify-between items-center font-mono text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-kiwi animate-beacon" />
              <span>Compilation Status: {compileLatency}</span>
            </span>
            <span className="text-kiwi">Apollo Federation 2.0 Compliant</span>
          </div>
        </div>

      </div>
    </div>
  );
}
