import React, { useState } from 'react';
import { 
  Terminal, 
  Copy, 
  Check, 
  Code, 
  Shield, 
  Zap, 
  Play, 
  Save, 
  Plus, 
  Sparkles, 
  Database,
  ArrowRight,
  RefreshCw,
  Sliders,
  FileCode2
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import storageService from '../../services/storageService';
import { generateSchemaFromJson } from '../../services/schemaGenerator';

const PRESET_FUNCTIONS = [
  {
    id: 'checkout',
    name: 'calculateCustomOrder',
    method: 'POST',
    endpoint: 'https://api.internal/v1/orders/calculate',
    payload: JSON.stringify({
      orderId: "ord_9841",
      customerId: "cus_4492",
      currency: "USD",
      items: [
        { sku: "KEY-RGB-PRO", name: "Mechanical Keyboard", price: 149.99, quantity: 1 },
        { sku: "CBL-COIL-BLK", name: "Custom Coiled Cable", price: 29.50, quantity: 2 }
      ],
      shippingAddress: {
        city: "San Francisco",
        state: "CA",
        postalCode: "94107",
        country: "USA"
      }
    }, null, 2),
    transformCode: `// Custom Kiwi Edge Transform Middleware
function transform(input, ctx) {
  const subtotal = input.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = Number((subtotal * 0.0825).toFixed(2));
  const shipping = subtotal > 100 ? 0.00 : 9.99;
  const total = Number((subtotal + tax + shipping).toFixed(2));

  return {
    ...input,
    computedPricing: {
      subtotal,
      tax,
      shipping,
      total,
      discountApplied: subtotal > 100 ? "FREE_SHIPPING" : "NONE"
    },
    meta: {
      processedBy: "Kiwi-REST-Function-Engine",
      timestamp: new Date().toISOString()
    }
  };
}`
  },
  {
    id: 'user_analytics',
    name: 'getUserAnalyticsStream',
    method: 'GET',
    endpoint: 'https://api.internal/v1/users/usr_4821/analytics',
    payload: JSON.stringify({
      userId: "usr_4821",
      username: "elena_developer",
      plan: "Enterprise",
      apiCallsLast30Days: 482910,
      activeProjects: ["kiwi-supergraph", "payment-service"],
      rateLimitQuota: {
        total: 1000000,
        remaining: 517090,
        resetInSeconds: 43200
      }
    }, null, 2),
    transformCode: `// Custom Kiwi Edge Transform Middleware
function transform(input, ctx) {
  const quotaUsedPercent = Number(((input.apiCallsLast30Days / input.rateLimitQuota.total) * 100).toFixed(1));
  return {
    ...input,
    healthScore: quotaUsedPercent < 80 ? "HEALTHY" : "NEAR_CAPACITY",
    quotaUsedPercent,
    synthesizedAt: new Date().toISOString()
  };
}`
  },
  {
    id: 'webhook_ingest',
    name: 'ingestWebhookEvent',
    method: 'POST',
    endpoint: 'https://api.internal/v1/webhooks/events',
    payload: JSON.stringify({
      eventId: "evt_3910924",
      source: "stripe.webhook",
      type: "payment_intent.succeeded",
      data: {
        id: "pi_92019",
        amount: 8500,
        currency: "usd",
        status: "succeeded"
      }
    }, null, 2),
    transformCode: `// Custom Kiwi Edge Transform Middleware
function transform(input, ctx) {
  return {
    eventId: input.eventId,
    eventType: input.type,
    amountUsd: input.data.amount / 100,
    status: input.data.status,
    verifiedSignature: true,
    routingTarget: "Apollo-Federation-Supergraph"
  };
}`
  },
  {
    id: 'email_verify',
    name: 'verifyEmailWithPlunk',
    method: 'POST',
    endpoint: 'http://127.0.0.1:8080/api/email/send-verification',
    payload: JSON.stringify({
      email: "developer@kiwihq.internal",
      name: "Ankit Tomar",
      provider: "plunk",
      ttlMinutes: 15
    }, null, 2),
    transformCode: `// Plunk Email Verification Edge Function
function transform(input, ctx) {
  const isValidFormat = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(input.email || "");
  const otpCode = String(Math.floor(100000 + Math.random() * 900000));
  return {
    email: input.email,
    recipientName: input.name,
    validFormat: isValidFormat,
    otpGenerated: isValidFormat ? otpCode : null,
    provider: "plunk",
    plunkEndpoint: "https://api.useplunk.com/v1/send",
    status: isValidFormat ? "READY_TO_DISPATCH" : "INVALID_EMAIL",
    expiresInSeconds: (input.ttlMinutes || 15) * 60
  };
}`
  }
];

const DIRECTIVES = [
  {
    name: '@rest',
    params: '(endpoint: String!, method: HTTPMethod = GET)',
    desc: 'Binds any remote REST or gRPC-JSON payment endpoint to a GraphQL query or mutation field.',
    example: `type Query {
  user(id: ID!): User
    @rest(endpoint: "https://api.stripe.com/v1/customers/:id", method: GET)
}`
  },
  {
    name: '@cache',
    params: '(maxAge: Int!, scope: CacheScope = PUBLIC)',
    desc: 'Edge CDN and Redis cache directives. Supports stale-while-revalidate and automated invalidation.',
    example: `type Product @key(fields: "id") {
  id: ID!
  pricing: PricingData @cache(maxAge: 3600, scope: PUBLIC)
}`
  },
  {
    name: '@auth',
    params: '(roles: [String!]!, permissions: [String!])',
    desc: 'JWT and OAuth2 claims verification executed at the proxy boundary before invoking upstream REST.',
    example: `extend type Mutation {
  refundPayment(id: ID!): RefundResult
    @auth(roles: ["admin", "api_engineer"])
    @rest(endpoint: "/v1/refunds", method: POST)
}`
  },
  {
    name: '@rateLimit',
    params: '(max: Int!, window: String = "1m")',
    desc: 'Sliding-window token bucket rate limiter computed using in-memory edge ring buffers.',
    example: `type Mutation {
  createOrder(input: OrderInput!): Order
    @rateLimit(max: 100, window: "1m")
    @rest(endpoint: "/v1/orders", method: POST)
}`
  }
];

const CODEGEN = {
  ts: {
    name: 'TypeScript',
    code: `import { createKiwiClient } from '@kiwihq/engine';

export const kiwi = createKiwiClient({
  endpoint: 'http://127.0.0.1:8765/graphql',
  headers: {
    Authorization: 'Bearer kw_live_92019401'
  }
});

// Auto-typed query invocation
const { data, errors } = await kiwi.query({
  calculateCustomOrder: {
    orderId: 'ord_9841',
    computedPricing: {
      total: true,
      tax: true
    }
  }
});`
  },
  go: {
    name: 'Go',
    code: `package main

import (
    "context"
    "fmt"
    "github.com/kiwihq/kiwi-go/client"
)

func main() {
    c := client.New("http://127.0.0.1:8765/graphql")
    res, err := c.CalculateCustomOrder(context.Background(), "ord_9841")
    if err != nil {
        panic(err)
    }
    fmt.Printf("Total: %f\\n", res.ComputedPricing.Total)
}`
  },
  rust: {
    name: 'Rust (WASM)',
    code: `use kiwi_engine::prelude::*;

#[kiwi_plugin]
pub async fn resolve_custom_order(ctx: Context, id: String) -> Result<OrderResponse, KiwiError> {
    let payload = ctx.fetch_rest(format!("https://api.internal/v1/orders/{}", id)).await?;
    let typed_order: OrderResponse = payload.deduce_ast()?;
    Ok(typed_order)
}`
  },
  python: {
    name: 'Python',
    code: `import asyncio
from kiwihq import KiwiClient

async def main():
    async with KiwiClient("http://127.0.0.1:8765/graphql") as client:
        order = await client.calculate_custom_order(order_id="ord_9841")
        print(f"Total: \${order.computed_pricing.total}")

asyncio.run(main())`
  }
};

export default function FunctionsView() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('studio'); // 'studio' | 'directives' | 'codegen'

  // Custom REST Function Studio State
  const [fnName, setFnName] = useState(PRESET_FUNCTIONS[0].name);
  const [httpMethod, setHttpMethod] = useState(PRESET_FUNCTIONS[0].method);
  const [endpointUrl, setEndpointUrl] = useState(PRESET_FUNCTIONS[0].endpoint);
  const [jsonPayload, setJsonPayload] = useState(PRESET_FUNCTIONS[0].payload);
  const [transformCode, setTransformCode] = useState(PRESET_FUNCTIONS[0].transformCode);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState(null);
  const [activeResultTab, setActiveResultTab] = useState('output'); // 'output' | 'sdl' | 'ts'

  // Directives & Codegen State
  const [selectedLang, setSelectedLang] = useState('ts');
  const [isCopied, setIsCopied] = useState(false);

  const applyPreset = (preset) => {
    setFnName(preset.name);
    setHttpMethod(preset.method);
    setEndpointUrl(preset.endpoint);
    setJsonPayload(preset.payload);
    setTransformCode(preset.transformCode);
    setExecutionResult(null);
    showToast(`Loaded preset: ${preset.name}`, 'info');
  };

  const executeCustomRestFunction = async () => {
    setIsExecuting(true);
    const startTime = performance.now();

    try {
      // 1. Try calling the backend on port 8080
      const res = await fetch('http://127.0.0.1:8080/api/custom-function/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fnName,
          method: httpMethod,
          endpoint: endpointUrl,
          payload: jsonPayload,
          transformCode,
          enable_key: true,
          enable_cache: true,
          enable_auth: false,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setExecutionResult(data);
        showToast(`Function executed successfully in ${data.executionLatencyMicros}µs via SIMD core.`, 'success');
      } else {
        throw new Error('Backend execution returned non-200');
      }
    } catch {
      // 2. Client-side edge simulation fallback
      let parsed = JSON.parse(jsonPayload);
      if (transformCode.trim()) {
        try {
          const customFn = new Function('input', 'ctx', `
            ${transformCode}
            if (typeof transform === 'function') {
              return transform(input, ctx);
            }
            return input;
          `);
          const transformed = customFn(parsed, { method: httpMethod, endpoint: endpointUrl });
          if (transformed !== undefined) parsed = transformed;
        } catch (err) {
          console.warn('Transform error:', err.message);
        }
      }

      const schema = generateSchemaFromJson(parsed, {
        rootName: fnName,
        endpointUrl,
        httpMethod,
        enableKey: true,
        enableCache: true,
        enableAuth: false,
      });

      const elapsed = Math.max(16, Math.round((performance.now() - startTime) * 1000));
      setExecutionResult({
        status: 'success',
        httpStatusCode: 200,
        statusText: 'OK',
        functionName: fnName,
        method: httpMethod,
        endpoint: endpointUrl,
        executionLatencyMicros: elapsed,
        resultPayload: parsed,
        sdl: schema.sdl,
        typescript: schema.typescript,
        simd_accelerated: false,
        timestamp: new Date().toISOString(),
      });
      showToast(`Function executed via client engine in ${elapsed}µs.`, 'success');
    } finally {
      setIsExecuting(false);
    }
  };

  const handleSaveToVault = () => {
    if (!executionResult) {
      showToast('Please execute the REST function first.', 'warning');
      return;
    }
    const endpointData = {
      name: fnName,
      url: endpointUrl,
      method: httpMethod,
      json: JSON.stringify(executionResult.resultPayload, null, 2),
      sdl: executionResult.sdl,
      typesCount: 2,
      createdAt: new Date().toISOString(),
    };
    storageService.saveEndpoint(endpointData);
    showToast(`Saved "${fnName}" to Endpoint Vault! Accessible across Workbench.`, 'success');
  };

  const copyCurl = () => {
    const curl = `curl -X ${httpMethod} "${endpointUrl}" \\\n  -H "Content-Type: application/json" \\\n  -d '${jsonPayload.replace(/\n/g, '')}'`;
    navigator.clipboard.writeText(curl);
    showToast('cURL command copied to clipboard.', 'info');
  };

  const copyCode = () => {
    navigator.clipboard.writeText(CODEGEN[selectedLang].code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 font-sans">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#292929] gap-4">
        <div>
          <span className="font-mono text-[13px] font-bold text-[#FF7900] uppercase tracking-wider">
            REST API FUNCTIONS &amp; DIRECTIVES
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
            Custom REST API Function Studio
          </h1>
          <p className="text-[15px] text-[#B0B0B0] mt-1">
            Create, test, transform, and compile custom REST endpoints into typed Apollo Federation GraphQL schemas.
          </p>
        </div>

        {/* Studio View Mode Switcher */}
        <div className="flex items-center gap-1.5 p-1 bg-[#101010] border border-[#292929] rounded-[3px]">
          <button
            onClick={() => setActiveTab('studio')}
            className={`px-3.5 py-1.5 rounded-[2px] text-xs font-mono font-semibold transition-colors flex items-center gap-1.5 ${
              activeTab === 'studio'
                ? 'bg-[#FF7900] text-black font-bold'
                : 'text-[#B0B0B0] hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Custom REST Studio</span>
          </button>
          <button
            onClick={() => setActiveTab('directives')}
            className={`px-3.5 py-1.5 rounded-[2px] text-xs font-mono font-semibold transition-colors flex items-center gap-1.5 ${
              activeTab === 'directives'
                ? 'bg-[#FF7900] text-black font-bold'
                : 'text-[#B0B0B0] hover:text-white'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Gateway Directives</span>
          </button>
          <button
            onClick={() => setActiveTab('codegen')}
            className={`px-3.5 py-1.5 rounded-[2px] text-xs font-mono font-semibold transition-colors flex items-center gap-1.5 ${
              activeTab === 'codegen'
                ? 'bg-[#FF7900] text-black font-bold'
                : 'text-[#B0B0B0] hover:text-white'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Client SDKs</span>
          </button>
        </div>
      </div>

      {/* MODE 1: CUSTOM REST API FUNCTION STUDIO */}
      {activeTab === 'studio' && (
        <div className="space-y-8">
          
          {/* Quick Presets Strip */}
          <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#858585]">
              <Sparkles className="w-4 h-4 text-[#FF7900]" />
              <span className="uppercase tracking-wider text-white font-bold">Quick Templates:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {PRESET_FUNCTIONS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => applyPreset(p)}
                  className={`px-3 py-1.5 rounded-[2px] text-xs font-mono transition-colors border ${
                    fnName === p.name
                      ? 'bg-[#FF7900] text-black font-bold border-[#FF7900]'
                      : 'bg-[#101010] border-[#292929] text-[#B0B0B0] hover:text-white hover:border-[#FF7900]/40'
                  }`}
                >
                  <span className="text-[#FF9F43] mr-1.5 font-bold">{p.method}</span>
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Builder Form & Editors Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Left Column: REST Function Configuration */}
            <div className="space-y-6 bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#292929] pb-4">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#FF7900]" />
                  <h3 className="text-lg font-bold text-white">Function Definition</h3>
                </div>
                <span className="text-xs font-mono text-[#858585]">REST Endpoint Target</span>
              </div>

              {/* Function Identifier & Method */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-mono text-[#858585] mb-1.5 uppercase">HTTP Method</label>
                  <select
                    value={httpMethod}
                    onChange={(e) => setHttpMethod(e.target.value)}
                    className="w-full bg-[#101010] border border-[#292929] rounded-[2px] px-3 py-2 font-mono text-sm text-[#FF7900] font-bold focus:border-[#FF7900] outline-none"
                  >
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                    <option value="DELETE">DELETE</option>
                    <option value="PATCH">PATCH</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-mono text-[#858585] mb-1.5 uppercase">Function Identifier</label>
                  <input
                    type="text"
                    value={fnName}
                    onChange={(e) => setFnName(e.target.value)}
                    placeholder="customFunctionName"
                    className="w-full bg-[#101010] border border-[#292929] rounded-[2px] px-3.5 py-2 font-mono text-sm text-white focus:border-[#FF7900] outline-none"
                  />
                </div>
              </div>

              {/* Upstream Endpoint URL */}
              <div>
                <label className="block text-xs font-mono text-[#858585] mb-1.5 uppercase">REST Endpoint URL</label>
                <input
                  type="text"
                  value={endpointUrl}
                  onChange={(e) => setEndpointUrl(e.target.value)}
                  placeholder="https://api.internal/v1/resource"
                  className="w-full bg-[#101010] border border-[#292929] rounded-[2px] px-3.5 py-2 font-mono text-xs text-[#B0B0B0] focus:border-[#FF7900] outline-none"
                />
              </div>

              {/* Input / Response Payload JSON */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-mono text-[#858585] uppercase">REST Payload / Schema Sample (JSON)</label>
                  <span className="text-[11px] font-mono text-[#858585]">Payload used to deduce GraphQL AST</span>
                </div>
                <textarea
                  rows={8}
                  value={jsonPayload}
                  onChange={(e) => setJsonPayload(e.target.value)}
                  className="w-full bg-[#101010] border border-[#292929] rounded-[2px] p-3 font-mono text-xs text-[#B0B0B0] leading-relaxed focus:border-[#FF7900] outline-none resize-y"
                />
              </div>

              {/* Custom Edge Transform Middleware */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-mono text-[#858585] uppercase">Edge Transform Middleware (JS / WASM)</label>
                  <span className="text-[11px] font-mono text-[#FF9F43]">Optional data enrichment</span>
                </div>
                <textarea
                  rows={6}
                  value={transformCode}
                  onChange={(e) => setTransformCode(e.target.value)}
                  className="w-full bg-[#101010] border border-[#292929] rounded-[2px] p-3 font-mono text-xs text-[#FF9F43] leading-relaxed focus:border-[#FF7900] outline-none resize-y"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={executeCustomRestFunction}
                  disabled={isExecuting}
                  className="flex-1 py-3 px-4 rounded-[2px] bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50 shadow-sm"
                >
                  <Play className={`w-4 h-4 fill-current ${isExecuting ? 'animate-spin' : ''}`} />
                  <span>{isExecuting ? 'Executing...' : 'Run REST Function & Synthesize'}</span>
                </button>

                <button
                  onClick={copyCurl}
                  className="py-3 px-4 rounded-[2px] bg-[#202020] hover:bg-[#292929] border border-[#292929] text-white text-xs font-mono transition-colors"
                  title="Copy cURL"
                >
                  Copy cURL
                </button>
              </div>
            </div>

            {/* Right Column: Execution Results & Compiled Schema */}
            <div className="space-y-6 bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm flex flex-col justify-between">
              <div>
                {/* Result Inspector Header */}
                <div className="flex items-center justify-between border-b border-[#292929] pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <FileCode2 className="w-4 h-4 text-[#FF7900]" />
                    <h3 className="text-lg font-bold text-white">Live Execution Telemetry</h3>
                  </div>

                  {executionResult && (
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="px-2 py-0.5 rounded-[2px] bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] font-bold">
                        {executionResult.httpStatusCode} {executionResult.statusText}
                      </span>
                      <span className="text-[#858585]">
                        {executionResult.executionLatencyMicros}µs
                      </span>
                    </div>
                  )}
                </div>

                {/* Sub-Tabs for Result */}
                <div className="flex items-center gap-2 border-b border-[#292929] pb-3 mb-4">
                  <button
                    onClick={() => setActiveResultTab('output')}
                    className={`px-3 py-1.5 rounded-[2px] text-xs font-mono transition-colors ${
                      activeResultTab === 'output'
                        ? 'bg-[#FF7900] text-black font-bold'
                        : 'text-[#B0B0B0] hover:text-white bg-[#101010] border border-[#292929]'
                    }`}
                  >
                    JSON Response Output
                  </button>
                  <button
                    onClick={() => setActiveResultTab('sdl')}
                    className={`px-3 py-1.5 rounded-[2px] text-xs font-mono transition-colors ${
                      activeResultTab === 'sdl'
                        ? 'bg-[#FF7900] text-black font-bold'
                        : 'text-[#B0B0B0] hover:text-white bg-[#101010] border border-[#292929]'
                    }`}
                  >
                    GraphQL SDL (@rest)
                  </button>
                  <button
                    onClick={() => setActiveResultTab('ts')}
                    className={`px-3 py-1.5 rounded-[2px] text-xs font-mono transition-colors ${
                      activeResultTab === 'ts'
                        ? 'bg-[#FF7900] text-black font-bold'
                        : 'text-[#B0B0B0] hover:text-white bg-[#101010] border border-[#292929]'
                    }`}
                  >
                    TypeScript Types
                  </button>
                </div>

                {/* Result Display Area */}
                <div className="rounded-[3px] bg-[#101010] border border-[#292929] p-4 min-h-[360px] max-h-[500px] overflow-auto font-mono text-xs">
                  {executionResult ? (
                    <>
                      {activeResultTab === 'output' && (
                        <pre className="text-[#B0B0B0] leading-relaxed m-0">
                          {JSON.stringify(executionResult.resultPayload, null, 2)}
                        </pre>
                      )}
                      {activeResultTab === 'sdl' && (
                        <pre className="text-[#FF9F43] leading-relaxed m-0">
                          {executionResult.sdl}
                        </pre>
                      )}
                      {activeResultTab === 'ts' && (
                        <pre className="text-white leading-relaxed m-0">
                          {executionResult.typescript}
                        </pre>
                      )}
                    </>
                  ) : (
                    <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-[#858585] space-y-3">
                      <Terminal className="w-8 h-8 stroke-1 text-[#292929]" />
                      <p>Click "Run REST Function &amp; Synthesize" to execute this custom REST API.</p>
                      <span className="text-[11px] text-[#FF9F43]">Instant P99 telemetry &amp; GraphQL @rest synthesis</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Save & Vault Sync Bar */}
              {executionResult && (
                <div className="pt-4 border-t border-[#292929] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-[#22C55E]">
                    <span className="w-2 h-2 rounded-[1px] bg-[#22C55E]" />
                    <span>Compiled AST Ready</span>
                  </div>

                  <button
                    onClick={handleSaveToVault}
                    className="px-4 py-2 bg-[#202020] hover:bg-[#292929] border border-[#292929] text-white text-xs font-mono font-medium rounded-[2px] transition-colors flex items-center gap-2"
                  >
                    <Save className="w-3.5 h-3.5 text-[#FF7900]" />
                    <span>Save to Endpoint Vault</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: GATEWAY DIRECTIVES */}
      {activeTab === 'directives' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DIRECTIVES.map((d, i) => (
              <div key={i} className="p-6 rounded-[4px] bg-[#171717] border border-[#292929] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2 font-mono">
                    <span className="text-base font-bold text-[#FF7900]">{d.name}</span>
                    <span className="text-xs text-[#858585]">{d.params}</span>
                  </div>
                  <p className="text-[14px] text-[#B0B0B0] leading-relaxed mb-4">{d.desc}</p>
                </div>
                <pre className="p-4 rounded-[3px] bg-[#101010] border border-[#292929] font-mono text-xs text-[#FF9F43] overflow-x-auto m-0">
                  {d.example}
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODE 3: MULTI-LANGUAGE CODEGEN */}
      {activeTab === 'codegen' && (
        <div className="rounded-[4px] border border-[#292929] bg-[#171717] overflow-hidden shadow-2xl">
          <div className="p-4 bg-[#101010] border-b border-[#292929] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-[#FF7900]" />
              <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                Multi-Language Client Generation
              </span>
            </div>

            <div className="flex items-center gap-2">
              {Object.keys(CODEGEN).map((key) => (
                <button
                  key={key}
                  onClick={() => setSelectedLang(key)}
                  className={`px-3 py-1.5 rounded-[2px] text-xs font-mono font-medium transition-colors ${
                    selectedLang === key
                      ? 'bg-[#FF7900] text-black font-semibold'
                      : 'text-[#B0B0B0] hover:text-white bg-[#171717] border border-[#292929]'
                  }`}
                >
                  {CODEGEN[key].name}
                </button>
              ))}

              <button
                onClick={copyCode}
                className="ml-2 px-3 py-1.5 rounded-[2px] bg-[#202020] border border-[#292929] text-white font-mono text-xs flex items-center gap-1.5 transition-colors"
              >
                {isCopied ? <Check className="w-3.5 h-3.5 text-[#22C55E]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{isCopied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="p-6 bg-[#080808] overflow-x-auto font-mono text-xs leading-relaxed text-[#FF9F43]">
            <pre className="m-0">{CODEGEN[selectedLang].code}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
