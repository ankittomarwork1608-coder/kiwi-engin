import React from 'react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Database, 
  Layers, 
  CheckCircle2, 
  TrendingUp, 
  BarChart3, 
  Lock, 
  FileText, 
  Check, 
  Zap, 
  CreditCard 
} from 'lucide-react';

export default function FintechLandingView({ onNavigate }) {
  return (
    <div className="bg-[#080808] text-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Subtle Static Orange Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#FF7900]/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="text-center max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#171717] border border-[#292929] rounded-[3px] mb-6">
            <span className="w-2 h-2 rounded-[1px] bg-[#FF7900]" />
            <span className="text-[14px] font-medium text-[#B0B0B0]">
              Enterprise Double-Entry Infrastructure v2.4
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight font-sans">
            Unified <span className="text-[#FF7900]">Payment Ledger</span> &amp; Automated <span className="text-[#FF7900]">Reconciliation</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-[#B0B0B0] max-w-3xl mx-auto font-normal leading-relaxed">
            Eliminate financial discrepancy cascades with immutable, high-throughput transaction bookkeeping. Ingest Stripe, Shopify, and core banking APIs directly into an audited double-entry ledger.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="px-7 py-3.5 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[16px] rounded-[3px] transition-colors flex items-center gap-2 shadow-lg"
            >
              <span>Open Ledger Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('login')}
              className="px-7 py-3.5 bg-[#171717] hover:bg-[#202020] text-white font-medium text-[16px] border border-[#292929] rounded-[3px] transition-colors"
            >
              Sign In to Workstation
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="bg-[#171717] border border-[#292929] p-5 rounded-[4px]">
              <span className="text-[13px] text-[#858585] uppercase tracking-wider block font-medium">Daily Volume</span>
              <span className="text-2xl sm:text-3xl font-bold text-white mt-1 block font-sans">$2.48M+</span>
              <span className="text-[13px] text-[#22C55E] mt-1 block">99.998% reconciled</span>
            </div>
            <div className="bg-[#171717] border border-[#292929] p-5 rounded-[4px]">
              <span className="text-[13px] text-[#858585] uppercase tracking-wider block font-medium">Ledger Latency</span>
              <span className="text-2xl sm:text-3xl font-bold text-white mt-1 block font-sans">&lt; 14ms</span>
              <span className="text-[13px] text-[#B0B0B0] mt-1 block">Zero-overhead rust engine</span>
            </div>
            <div className="bg-[#171717] border border-[#292929] p-5 rounded-[4px]">
              <span className="text-[13px] text-[#858585] uppercase tracking-wider block font-medium">Audit Integrity</span>
              <span className="text-2xl sm:text-3xl font-bold text-white mt-1 block font-sans">100%</span>
              <span className="text-[13px] text-[#22C55E] mt-1 block">Double-entry balanced</span>
            </div>
            <div className="bg-[#171717] border border-[#292929] p-5 rounded-[4px]">
              <span className="text-[13px] text-[#858585] uppercase tracking-wider block font-medium">Compliance</span>
              <span className="text-2xl sm:text-3xl font-bold text-[#FF7900] mt-1 block font-sans">SOC2</span>
              <span className="text-[13px] text-[#B0B0B0] mt-1 block">Type II &amp; ISO-27001</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Platform Capabilities Section */}
      <section className="py-20 bg-[#101010] border-y border-[#292929] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#FF7900] text-[14px] font-semibold uppercase tracking-wider block mb-2">
              Architecture &amp; Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Engineered for Enterprise Financial Accuracy
            </h2>
            <p className="mt-3 text-[16px] text-[#B0B0B0]">
              Standardize your payments across disparate payment gateways into a singular, balanced general ledger.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-[#171717] border border-[#292929] p-8 rounded-[4px]">
              <div className="w-12 h-12 bg-[#FF7900]/10 border border-[#FF7900]/30 rounded-[3px] flex items-center justify-center text-[#FF7900] mb-6">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Double-Entry Bookkeeping</h3>
              <p className="text-[15px] text-[#B0B0B0] leading-relaxed">
                Every financial transaction creates equal and opposite credit and debit ledger entries. Mathematically impossible to create money out of thin air or introduce untracked balance drift.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#171717] border border-[#292929] p-8 rounded-[4px]">
              <div className="w-12 h-12 bg-[#FF7900]/10 border border-[#FF7900]/30 rounded-[3px] flex items-center justify-center text-[#FF7900] mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Real-Time Reconciliation</h3>
              <p className="text-[15px] text-[#B0B0B0] leading-relaxed">
                Continuous auto-matching of incoming merchant processor settlement batches against local purchase orders. Instantly flags missing transactions and processing fees.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#171717] border border-[#292929] p-8 rounded-[4px]">
              <div className="w-12 h-12 bg-[#FF7900]/10 border border-[#FF7900]/30 rounded-[3px] flex items-center justify-center text-[#FF7900] mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Immutable Audit Vault</h3>
              <p className="text-[15px] text-[#B0B0B0] leading-relaxed">
                Ledger entries are cryptographically chained with timestamped SHA-256 state hashes. Built-in compliance export ready for Big-4 audit inspection and statutory filing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="border border-[#292929] bg-[#171717] rounded-[4px] p-8 sm:p-12 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 border-b border-[#292929] gap-4">
            <div>
              <span className="text-[13px] font-semibold text-[#FF7900] uppercase tracking-wider block mb-1">
                Live Ledger Terminal
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">General Ledger Overview</h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#101010] border border-[#292929] rounded-[2px] text-[14px] text-[#B0B0B0]">
                <span className="w-2 h-2 rounded-[1px] bg-[#22C55E]" />
                Settlement Status: Synchronized
              </span>
              <button
                onClick={() => onNavigate('dashboard')}
                className="px-4 py-2 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[14px] rounded-[2px] transition-colors"
              >
                Launch Dashboard
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
            <div className="bg-[#101010] p-6 border border-[#292929] rounded-[3px]">
              <span className="text-[14px] text-[#858585] block font-medium">Total Ledger Credits</span>
              <span className="text-3xl font-bold text-white mt-1 block font-mono">$1,240,960.25</span>
              <span className="text-[13px] text-[#22C55E] mt-1 block font-medium">+12.4% vs last period</span>
            </div>
            <div className="bg-[#101010] p-6 border border-[#292929] rounded-[3px]">
              <span className="text-[14px] text-[#858585] block font-medium">Total Ledger Debits</span>
              <span className="text-3xl font-bold text-white mt-1 block font-mono">$1,240,960.25</span>
              <span className="text-[13px] text-[#B0B0B0] mt-1 block font-medium">Perfect 1:1 balance offset</span>
            </div>
            <div className="bg-[#101010] p-6 border border-[#292929] rounded-[3px]">
              <span className="text-[14px] text-[#858585] block font-medium">Unreconciled Variance</span>
              <span className="text-3xl font-bold text-[#22C55E] mt-1 block font-mono">$0.00</span>
              <span className="text-[13px] text-[#22C55E] mt-1 block font-medium">Zero exception delta</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-[#101010] border-t border-[#292929] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#FF7900] text-[14px] font-semibold uppercase tracking-wider block mb-2">
              Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">How Payment Ledger Operates</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#171717] border border-[#292929] p-6 rounded-[3px]">
              <div className="text-[#FF7900] text-3xl font-bold mb-3 font-mono">01</div>
              <h4 className="text-lg font-bold text-white mb-2">Ingest Events</h4>
              <p className="text-[14px] text-[#B0B0B0]">Receive raw webhooks and payment payloads from Stripe, Shopify, or custom APIs.</p>
            </div>
            <div className="bg-[#171717] border border-[#292929] p-6 rounded-[3px]">
              <div className="text-[#FF7900] text-3xl font-bold mb-3 font-mono">02</div>
              <h4 className="text-lg font-bold text-white mb-2">Verify Schema</h4>
              <p className="text-[14px] text-[#B0B0B0]">Automatic type inference and field validation via the integrated GraphQL engine.</p>
            </div>
            <div className="bg-[#171717] border border-[#292929] p-6 rounded-[3px]">
              <div className="text-[#FF7900] text-3xl font-bold mb-3 font-mono">03</div>
              <h4 className="text-lg font-bold text-white mb-2">Post Double-Entry</h4>
              <p className="text-[14px] text-[#B0B0B0]">Create debit and credit postings with zero-variance balance checks in sub-milliseconds.</p>
            </div>
            <div className="bg-[#171717] border border-[#292929] p-6 rounded-[3px]">
              <div className="text-[#FF7900] text-3xl font-bold mb-3 font-mono">04</div>
              <h4 className="text-lg font-bold text-white mb-2">Reconcile &amp; Audit</h4>
              <p className="text-[14px] text-[#B0B0B0]">Match merchant gateway settlements and export verified audit logs directly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Ready to Modernize Your Financial Ledger?
        </h2>
        <p className="mt-4 text-lg text-[#B0B0B0] max-w-2xl mx-auto">
          Start recording transactions with institutional-grade double-entry verification and automated reconciliation.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => onNavigate('dashboard')}
            className="px-8 py-3.5 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[16px] rounded-[3px] transition-colors"
          >
            Launch General Ledger
          </button>
        </div>
      </section>
    </div>
  );
}
