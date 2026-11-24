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
      "price": "149.95"
    }
  ]
}`,
    sdl: `type Order @key(fields: "id") {
  id: ID!
  total_price: Float!
  financial_status: String!
  customer: OrderCustomer!
  line_items: [LineItem!]!
}

type LineItem {
  title: String!
  quantity: Int!
  price: Float!
}`
  },
  openai: {
    id: 'openai',
    name: 'OpenAI Chat',
    icon: '🤖',
    type: 'Chat Completion',
    ingestTime: '0.51ms',
    compileTime: '0.82ms',
    json: `{
  "id": "chatcmpl-8k92A",
  "object": "chat.completion",
  "model": "gpt-4-turbo",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "Synthesized GraphQL SDL with zero overhead."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 14,
    "completion_tokens": 9
  }
}`,
    sdl: `type ChatCompletion @key(fields: "id") {
  id: ID!
  model: String!
  choices: [Choice!]!
  usage: Usage!
}

type Choice {
  index: Int!
  message: Message!
  finish_reason: String!
}`
  },
  github: {
    id: 'github',
    name: 'GitHub PRs',
    icon: '🐙',
    type: 'Pull Request V3',
    ingestTime: '0.48ms',
    compileTime: '0.74ms',
    json: `{
  "id": 18294719,
  "number": 142,
  "state": "open",
  "title": "feat: Rust WASM zero-copy parser",
  "user": {
    "login": "octocat",
    "site_admin": false
  },
  "draft": false
}`,
    sdl: `type PullRequest @key(fields: "id") {
  id: ID!
  number: Int!
  state: String!
  title: String!
  user: User!
  draft: Boolean!
}`
  }
};

export default function QuantumHub() {
  const [activePreset, setActivePreset] = useState('stripe');
  const [isOverclocked, setIsOverclocked] = useState(false);
  const [graphMode, setGraphMode] = useState('wasm');

  const current = PRESETS[activePreset];

  return (
    <div className="relative rounded-[4px] border border-[#292929] bg-[#171717] overflow-hidden shadow-2xl font-sans">
      {/* Top Telemetry Header */}
      <div className="bg-[#101010] border-b border-[#292929] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-[1px] bg-[#FF7900]" />
          <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
            Kiwi Compiler Core // Real-Time Ingestion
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
                className={`px-3 py-1.5 rounded-[2px] font-mono text-xs transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  active
                    ? 'bg-[#FF7900] text-black font-semibold'
                    : 'bg-[#171717] border border-[#292929] text-[#B0B0B0] hover:text-white'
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
          className={`px-3.5 py-1.5 rounded-[2px] font-mono text-xs font-bold transition-colors flex items-center gap-2 ${
            isOverclocked
              ? 'bg-[#FF7900] text-black'
              : 'bg-[#202020] border border-[#292929] text-[#FF9F43] hover:text-white'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>{isOverclocked ? '⚡ SIMD BOOST: 42,900 RPS' : '⚡ Boost Mode'}</span>
        </button>
      </div>

      {/* Tri-Chamber Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px_1fr] min-h-[440px] bg-[#080808]">
        
        {/* Chamber 1: REST Ingestion Stream */}
        <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-[#292929]">
          <div className="bg-[#101010] border-b border-[#292929] px-4 py-2.5 flex items-center justify-between font-mono text-xs text-[#858585]">
            <span className="flex items-center gap-1.5 text-white">
              <Terminal className="w-3.5 h-3.5 text-[#FF7900]" />
              <span>Incoming REST Stream</span>
            </span>
            <span className="text-[#FF9F43] font-semibold">{current.ingestTime} HTTP/2</span>
          </div>
          <div className="p-4 flex-1 overflow-x-auto max-h-[240px] lg:max-h-none font-mono text-xs leading-relaxed text-[#B0B0B0] bg-[#080808]">
            <pre className="m-0 text-[#B0B0B0]">{current.json}</pre>
          </div>
        </div>

        {/* Chamber 2: Visual Centerpiece (The Reactor Core) */}
        <div className="bg-[#101010] border-b lg:border-b-0 lg:border-r border-[#292929] flex flex-col items-center justify-center p-6 text-center">
          {/* Reactor Core Box */}
          <div className="w-24 h-24 rounded-[3px] bg-[#171717] border border-[#292929] grid place-items-center mb-5">
            <div className="w-14 h-14 rounded-[2px] bg-[#FF7900] text-black font-extrabold flex items-center justify-center font-mono text-xl shadow-md">
              KW
            </div>
          </div>

          {/* Reactor HUD Telemetry */}
          <div className="w-full space-y-1.5 font-mono text-[11px] mb-4">
            <div className="flex justify-between items-center px-2.5 py-1 rounded-[2px] bg-[#171717] border border-[#292929]">
              <span className="text-[#858585]">P99 LATENCY:</span>
              <strong className="text-[#FF7900]">{isOverclocked ? '0.38ms (JIT)' : current.compileTime}</strong>
            </div>
            <div className="flex justify-between items-center px-2.5 py-1 rounded-[2px] bg-[#171717] border border-[#292929]">
              <span className="text-[#858585]">THROUGHPUT:</span>
              <strong className="text-[#FF7900]">{isOverclocked ? '42,900 req/s' : '18,450 req/s'}</strong>
            </div>
            <div className="flex justify-between items-center px-2.5 py-1 rounded-[2px] bg-[#171717] border border-[#292929]">
              <span className="text-[#858585]">N+1 BATCH:</span>
              <strong className="text-[#22C55E]">Vectorized</strong>
            </div>
          </div>

          <div className="w-full py-2 px-3 rounded-[2px] font-mono text-xs font-semibold bg-[#171717] border border-[#292929] text-white text-center">
            Zero-Copy SIMD Active
          </div>
        </div>

        {/* Chamber 3: Synthesized GraphQL SDL Output */}
        <div className="flex flex-col">
          <div className="bg-[#101010] border-b border-[#292929] px-4 py-2.5 flex items-center justify-between font-mono text-xs text-[#858585]">
            <span className="flex items-center gap-1.5 text-white">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF7900]" />
              <span>Compiled GraphQL SDL</span>
            </span>
            <span className="text-[#FF7900] font-semibold">Zero-Overhead AST</span>
          </div>
          <div className="p-4 flex-1 overflow-x-auto max-h-[240px] lg:max-h-none font-mono text-xs leading-relaxed text-[#FF9F43] bg-[#080808]">
            <pre className="m-0 text-[#FF9F43]">{current.sdl}</pre>
          </div>
        </div>

      </div>

      {/* Integrated Bottom Waveform Benchmark Dock */}
      <div className="bg-[#101010] border-t border-[#292929] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#FF7900]" />
            <span className="font-mono text-xs font-bold text-white">
              Live Engine Execution Telemetry &amp; P99 Benchmarks
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setGraphMode(graphMode === 'wasm' ? 'legacy' : 'wasm')}
              className="px-3 py-1 rounded-[2px] text-xs font-mono font-semibold transition-colors border flex items-center gap-1.5 bg-[#171717] border-[#292929] text-[#FF9F43] hover:text-white"
            >
              <span>{graphMode === 'wasm' ? '⚡ Mode: Kiwi WASM Core' : '⚠️ Mode: Legacy Relay'}</span>
            </button>
          </div>
        </div>

        {/* Performance Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3 font-mono">
          <div className="px-3 py-2 rounded-[2px] bg-[#171717] border border-[#292929] flex justify-between items-center text-xs">
            <span className="text-[#858585]">P99 Latency</span>
            <strong className={graphMode === 'wasm' ? 'text-[#FF7900]' : 'text-[#EF4444]'}>
              {graphMode === 'wasm' ? (isOverclocked ? '0.38 ms' : '0.82 ms') : '84.6 ms'}
            </strong>
          </div>
          <div className="px-3 py-2 rounded-[2px] bg-[#171717] border border-[#292929] flex justify-between items-center text-xs">
            <span className="text-[#858585]">Throughput</span>
            <strong className="text-[#FF7900]">
              {graphMode === 'wasm' ? (isOverclocked ? '42,900 req/s' : '18,450 req/s') : '1,280 req/s'}
            </strong>
          </div>
          <div className="px-3 py-2 rounded-[2px] bg-[#171717] border border-[#292929] flex justify-between items-center text-xs">
            <span className="text-[#858585]">N+1 Cascades</span>
            <strong className="text-[#22C55E]">
              {graphMode === 'wasm' ? '0 (Vectorized DataLoader)' : '32 Cascading Calls'}
            </strong>
          </div>
        </div>

        {/* Static Visualizer */}
        <WaveformCanvas isOverclocked={isOverclocked} />
      </div>
    </div>
  );
}
