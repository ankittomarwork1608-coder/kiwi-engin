import React, { useState } from 'react';
import WaveformCanvas from './WaveformCanvas';
import { Zap, Activity, Cpu, Sparkles, Terminal, ArrowRight, ShieldCheck } from 'lucide-react';

const PRESETS = {
  stripe: {
    id: 'stripe',
    name: 'Stripe API',
    icon: '⚡',
    type: 'PaymentIntent v1',
    ingestTime: '0.38ms',
    compileTime: '0.78ms',
    json: `{
  "id": "pi_3MtwBwLkdIwHu7ix",
  "amount": 10999,
  "currency": "usd",
  "status": "succeeded",
  "created": "2026-10-22T14:32:00Z",
  "customer": {
    "id": "cus_NjhKqW2L3489aK",
    "email": "sarah@cyberdyne.org"
  },
  "payment_method": {
    "type": "card",
    "last4": "4242"
  }
}`,
    sdl: `# Compiled via Kiwi Zero-Copy Core
type PaymentIntent @key(fields: "id") {
  id: ID!
  amount: Int!
  currency: String!
  status: String!
  created: DateTime!
  customer: Customer!
  payment_method: PaymentMethod!
}

type Customer {
  id: ID!
  email: Email!
}`
  },
  shopify: {
    id: 'shopify',
    name: 'Shopify Order',
    icon: '🛍️',
    type: 'Order Graph',
    ingestTime: '0.42ms',
    compileTime: '0.65ms',
    json: `{
  "id": "gid://shopify/Order/820982",
  "total_price": "149.95",
  "financial_status": "paid",
  "customer": {
    "email": "elena@berlin-tech.de",
    "verified": true
  },
  "line_items": [
    {
      "title": "Mechanical Keyboard",
      "quantity": 1,
      "price": 129.99
    }
  ]
}`,
    sdl: `# Deductions: CurrencyScalar & Relay Keys
type ShopifyOrder @key(fields: "id") {
  id: ID!
  total_price: Float!
  financial_status: String!
  customer: Customer!
  line_items: [LineItem!]!
}

type LineItem {
  title: String!
  quantity: Int!
  price: Float!
}`
  },
  github: {
    id: 'github',
    name: 'GitHub PR',
    icon: '🐙',
    type: 'PullRequest v3',
    ingestTime: '0.35ms',
    compileTime: '0.58ms',
    json: `{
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
}`,
    sdl: `# Deductions: Strict Enums & IDs
type PullRequest @key(fields: "id") {
  id: ID!
  number: Int!
  state: PRState!
  title: String!
  user: GitHubUser!
  additions: Int!
  deletions: Int!
}

type GitHubUser {
  login: String!
  site_admin: Boolean!
}`
  },
  aws: {
    id: 'aws',
    name: 'AWS CloudWatch',
    icon: '☁️',
    type: 'Alarm Telemetry',
    ingestTime: '0.31ms',
    compileTime: '0.49ms',
    json: `{
  "alarm_name": "Gateway-P99-Critical",
  "state_value": "ALARM",
  "metric_name": "Duration",
  "threshold": 25.0,
  "dimensions": [
    { "name": "Stage", "value": "prod" }
  ]
}`,
    sdl: `# Deductions: Vector Dimension Map
type CloudWatchAlarm {
  alarm_name: String!
  state_value: String!
  metric_name: String!
  threshold: Float!
  dimensions: [Dimension!]!
}

type Dimension {
  name: String!
  value: String!
}`
  }
};

export default function QuantumHub() {
  const [activePreset, setActivePreset] = useState('stripe');
  const [isOverclocked, setIsOverclocked] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const [graphMode, setGraphMode] = useState('wasm'); // 'wasm' | 'legacy'

  const current = PRESETS[activePreset];

  const handlePulse = () => {
    setIsPulsing(true);
    setTimeout(() => setIsPulsing(false), 700);
  };

  return (
    <div className="relative bg-[#090A10] border border-kiwi-border rounded-2xl overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.8)] mt-14 transition-all duration-300 hover:border-kiwi/50 hover:shadow-[0_35px_120px_rgba(0,0,0,0.9),0_0_60px_rgba(184,255,44,0.12)]">
      {/* Laser Scanning Top Bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-kiwi to-transparent opacity-80 animate-border-sweep pointer-events-none z-20" />

      {/* Control & Telemetry Bar */}
      <div className="bg-[#0e111a] border-b border-[#1f2433] px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 relative z-10">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-kiwi shadow-[0_0_12px_#B8FF2C] animate-beacon" />
          <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
            Quantum AST Reactor // Real-Time Ingestion Core
          </span>
        </div>

        {/* Preset Selector Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {Object.values(PRESETS).map((p) => {
            const active = activePreset === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActivePreset(p.id)}
                className={`px-3 py-1.5 rounded-md font-mono text-xs transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  active
                    ? 'bg-kiwi/15 border border-kiwi text-kiwi font-semibold shadow-[0_0_15px_rgba(184,255,44,0.2)]'
                    : 'bg-[#121622] border border-[#23293a] text-zinc-400 hover:text-white hover:border-kiwi/40'
                }`}
              >
                <span>{p.icon}</span>
                <span>{p.name}</span>
              </button>
            );
          })}
        </div>

        {/* Overclock Toggle */}
        <button
          onClick={() => setIsOverclocked(!isOverclocked)}
          className={`px-3.5 py-1.5 rounded-md font-mono text-xs font-bold transition-all flex items-center gap-2 ${
            isOverclocked
              ? 'bg-kiwi text-black shadow-[0_0_25px_rgba(184,255,44,0.6)] scale-105'
              : 'bg-kiwi/10 border border-kiwi/40 text-kiwi hover:bg-kiwi hover:text-black hover:border-kiwi'
          }`}
        >
          <Zap className={`w-3.5 h-3.5 ${isOverclocked ? 'animate-bounce' : ''}`} />
          <span>{isOverclocked ? '⚡ OVERCLOCKED: 42,900 RPS' : '🔥 Overclock Engine'}</span>
        </button>
      </div>

      {/* Tri-Chamber Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px_1fr] min-h-[460px] bg-[#07080d]">
        
        {/* Chamber 1: REST Ingestion Stream */}
        <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-[#1f2433]">
          <div className="bg-[#0c0e16] border-b border-[#1f2433] px-4 py-2.5 flex items-center justify-between font-mono text-xs text-zinc-400">
            <span className="flex items-center gap-1.5 text-zinc-300">
              <Terminal className="w-3.5 h-3.5 text-sky-400" />
              <span>Incoming REST Stream</span>
            </span>
            <span className="text-sky-400 font-semibold">{current.ingestTime} HTTP/2</span>
          </div>
          <div className="p-4 flex-1 overflow-x-auto font-mono text-xs leading-relaxed text-zinc-300 bg-[#08090e]">
            <pre className="m-0 text-zinc-400">{current.json}</pre>
          </div>
        </div>

        {/* Chamber 2: Visual Centerpiece (The Reactor Core) */}
        <div className="relative bg-gradient-to-b from-[#0e121d] via-[#090a10] to-[#0a0d16] border-b lg:border-b-0 lg:border-r border-[#1f2433] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
          {/* Laser Conduit Across */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-kiwi to-transparent -translate-y-1/2 pointer-events-none opacity-60">
            <div className="absolute -top-[2px] w-6 h-1.5 rounded-full bg-white shadow-[0_0_14px_3px_#B8FF2C] animate-photon" />
          </div>

          {/* Reactor Core Orb */}
          <div 
            onClick={handlePulse}
            className={`w-28 h-28 relative grid place-items-center mb-5 cursor-pointer transition-transform duration-300 group ${
              isPulsing ? 'scale-125' : 'hover:scale-110'
            } ${isOverclocked ? 'animate-pulse' : ''}`}
            title="Click to pulse reactor core"
          >
            {/* Outer rotating dashed ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-kiwi/40 animate-spin-slow" />
            {/* Middle counter-rotating ring */}
            <div className="absolute inset-2.5 rounded-full border-[1.5px] border-kiwi/20 border-t-kiwi border-b-kiwi animate-spin-reverse" />
            {/* Inner pulsing glow aura */}
            <div className={`absolute inset-5 rounded-full bg-kiwi/20 blur-md transition-all ${
              isOverclocked ? 'bg-kiwi/40 scale-125' : 'animate-glow-pulse'
            }`} />
            
            {/* Central Kiwi Glyph */}
            <div className={`w-14 h-14 rounded-full bg-[#090A0F] border-2 border-kiwi flex items-center justify-center text-xl z-10 shadow-[0_0_25px_rgba(184,255,44,0.4)] group-hover:shadow-[0_0_35px_#B8FF2C] transition-shadow ${
              isPulsing ? 'border-white shadow-[0_0_50px_#B8FF2C]' : ''
            }`}>
              🥝
            </div>
          </div>

          {/* Reactor HUD Telemetry */}
          <div className="w-full space-y-1.5 font-mono text-[11px] mb-4">
            <div className="flex justify-between items-center px-2.5 py-1 rounded bg-black/40 border border-[#1f2433]">
              <span className="text-zinc-500">P99 LATENCY:</span>
              <strong className="text-kiwi">{isOverclocked ? '0.38ms (JIT)' : current.compileTime}</strong>
            </div>
            <div className="flex justify-between items-center px-2.5 py-1 rounded bg-black/40 border border-[#1f2433]">
              <span className="text-zinc-500">THROUGHPUT:</span>
              <strong className="text-kiwi">{isOverclocked ? '42,900 req/s' : '18,450 req/s'}</strong>
            </div>
            <div className="flex justify-between items-center px-2.5 py-1 rounded bg-black/40 border border-[#1f2433]">
              <span className="text-zinc-500">N+1 BATCH:</span>
              <strong className="text-sky-400">Vectorized</strong>
            </div>
          </div>

          {/* Pulse Core Button */}
          <button
            onClick={handlePulse}
            className="w-full py-2 px-3 rounded-md font-mono text-xs font-bold bg-[#141724] border border-kiwi/40 text-kiwi hover:bg-kiwi hover:text-black transition-all shadow-[0_0_15px_rgba(184,255,44,0.15)] flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isPulsing ? '⚡ Transmitting Laser...' : '⚡ Pulse Reactor Core'}</span>
          </button>
        </div>

        {/* Chamber 3: Synthesized GraphQL SDL Output */}
        <div className="flex flex-col">
          <div className="bg-[#0c0e16] border-b border-[#1f2433] px-4 py-2.5 flex items-center justify-between font-mono text-xs text-zinc-400">
            <span className="flex items-center gap-1.5 text-zinc-300">
              <ShieldCheck className="w-3.5 h-3.5 text-kiwi" />
              <span>Compiled GraphQL SDL</span>
            </span>
            <span className="text-kiwi font-semibold">Zero-Overhead AST</span>
          </div>
          <div className="p-4 flex-1 overflow-x-auto font-mono text-xs leading-relaxed text-zinc-200 bg-[#090a10]">
            <pre className="m-0 text-emerald-300/90">{current.sdl}</pre>
          </div>
        </div>

      </div>

      {/* Integrated Bottom Waveform Benchmark Dock */}
      <div className="bg-[#0a0c13] border-t border-[#1f2433] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-kiwi animate-pulse" />
            <span className="font-mono text-xs font-bold text-white">
              Live Engine Execution Waveform &amp; P99 Latency Telemetry
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-500 font-mono hidden sm:inline">Execution Engine:</span>
            <button
              onClick={() => setGraphMode(graphMode === 'wasm' ? 'legacy' : 'wasm')}
              className="px-3 py-1 rounded text-xs font-mono font-semibold transition-all border flex items-center gap-1.5 bg-[#141826] border-kiwi/40 text-kiwi hover:bg-kiwi/15"
            >
              <span>{graphMode === 'wasm' ? '⚡ Mode: Kiwi WASM Engine' : '⚠️ Mode: Legacy REST Proxy'}</span>
            </button>
          </div>
        </div>

        {/* Performance Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3 font-mono">
          <div className="px-3 py-2 rounded bg-black/40 border border-[#1f2433] flex justify-between items-center text-xs">
            <span className="text-zinc-500">P99 Query Latency</span>
            <strong className={graphMode === 'wasm' ? 'text-kiwi' : 'text-rose-400'}>
              {graphMode === 'wasm' ? (isOverclocked ? '0.38 ms' : '0.82 ms') : '84.6 ms'}
            </strong>
          </div>
          <div className="px-3 py-2 rounded bg-black/40 border border-[#1f2433] flex justify-between items-center text-xs">
            <span className="text-zinc-500">Edge Proxy Throughput</span>
            <strong className="text-kiwi">
              {graphMode === 'wasm' ? (isOverclocked ? '42,900 req/s' : '18,450 req/s') : '1,280 req/s'}
            </strong>
          </div>
          <div className="px-3 py-2 rounded bg-black/40 border border-[#1f2433] flex justify-between items-center text-xs">
            <span className="text-zinc-500">N+1 Rest Cascades</span>
            <strong className="text-sky-400">
              {graphMode === 'wasm' ? '0 (Vectorized DataLoader)' : '32 Cascading Calls'}
            </strong>
          </div>
        </div>

        {/* Dynamic Canvas Container */}
        <div className="h-32 w-full rounded-lg bg-[#06070a] border border-[#1b202e] overflow-hidden">
          <WaveformCanvas mode={graphMode} isOverclocked={isOverclocked} />
        </div>
      </div>
    </div>
  );
}
