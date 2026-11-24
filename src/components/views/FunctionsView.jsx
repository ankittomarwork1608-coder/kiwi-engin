import React, { useState } from 'react';
import { Terminal, Copy, Check, Code, Shield, Zap, Database } from 'lucide-react';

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
    @auth(roles: ["admin", "finance_lead"])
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
  getPaymentIntent: {
    id: 'pi_3MtwBw',
    amount: true,
    currency: true,
    customer: { email: true }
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
    res, err := c.GetPaymentIntent(context.Background(), "pi_3MtwBw")
    if err != nil {
        panic(err)
    }
    fmt.Printf("Amount: %d %s\\n", res.Amount, res.Currency)
}`
  },
  rust: {
    name: 'Rust (WASM)',
    code: `use kiwi_engine::prelude::*;

#[kiwi_plugin]
pub async fn resolve_payment_intent(ctx: Context, id: String) -> Result<PaymentIntent, KiwiError> {
    let payload = ctx.fetch_rest(format!("https://api.stripe.com/v1/customers/{}", id)).await?;
    let typed_intent: PaymentIntent = payload.deduce_ast()?;
    Ok(typed_intent)
}`
  },
  python: {
    name: 'Python',
    code: `import asyncio
from kiwihq import KiwiClient

async def main():
    async with KiwiClient("http://127.0.0.1:8765/graphql") as client:
        intent = await client.get_payment_intent(id="pi_3MtwBw")
        print(f"Verified payment: {intent.id} - \${intent.amount / 100}")

asyncio.run(main())`
  }
};

export default function FunctionsView() {
  const [selectedLang, setSelectedLang] = useState('ts');
  const [isCopied, setIsCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(CODEGEN[selectedLang].code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 font-sans">
      {/* Header */}
      <div className="pb-6 border-b border-[#292929]">
        <span className="font-mono text-[13px] font-bold text-[#FF7900] uppercase tracking-wider">
          GATEWAY DIRECTIVES &amp; SDKS
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
          Declarative Gateway Directives &amp; Compiler Rules
        </h1>
        <p className="text-[15px] text-[#B0B0B0] mt-1">
          Attach enterprise-grade caching, authentication, and rate limiting directly into your GraphQL SDL definitions.
        </p>
      </div>

      {/* Directives Grid */}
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

      {/* Code Generation Studio */}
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
    </div>
  );
}
