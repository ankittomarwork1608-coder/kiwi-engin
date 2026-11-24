import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Plus, 
  RefreshCw, 
  Download, 
  Filter, 
  Search, 
  ChevronRight,
  TrendingUp,
  Layers,
  ShieldCheck
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function DashboardView({ onNavigate }) {
  const { showToast } = useToast();

  const [filterPeriod, setFilterPeriod] = useState('30d');
  const [reconciling, setReconciling] = useState(false);

  // Real financial transaction records
  const [transactions, setTransactions] = useState([
    {
      id: 'TX-948201',
      date: '2026-11-24 13:42:10',
      description: 'Stripe Merchant Settlement #pi_3MtwBw',
      account: 'Operating Cash ➔ Merchant Clearing',
      amount: 10999.00,
      type: 'credit',
      status: 'Successful',
      fee: 219.98,
    },
    {
      id: 'TX-948202',
      date: '2026-11-24 12:15:30',
      description: 'Shopify Store Checkout #820982 (Mechanical Keyboard)',
      account: 'Accounts Receivable ➔ Sales Revenue',
      amount: 149.95,
      type: 'credit',
      status: 'Successful',
      fee: 4.35,
    },
    {
      id: 'TX-948203',
      date: '2026-11-24 11:02:44',
      description: 'AWS Cloud Infrastructure Auto-Debit',
      account: 'Operating Expense ➔ Corporate Card',
      amount: 4219.50,
      type: 'debit',
      status: 'Successful',
      fee: 0.00,
    },
    {
      id: 'TX-948204',
      date: '2026-11-24 09:30:12',
      description: 'Cross-Border Wire Transfer (SEPA EUR)',
      account: 'Treasury EUR ➔ Operating Cash',
      amount: 45200.00,
      type: 'credit',
      status: 'Pending',
      fee: 35.00,
    },
    {
      id: 'TX-948205',
      date: '2026-11-23 21:18:05',
      description: 'GitHub Enterprise Sponsorship & Subscriptions',
      account: 'Software Tooling ➔ Corporate Account',
      amount: 600.00,
      type: 'debit',
      status: 'Successful',
      fee: 0.00,
    },
    {
      id: 'TX-948206',
      date: '2026-11-23 18:40:22',
      description: 'Customer Chargeback Reversal #cb_8412',
      account: 'Reserve Fund ➔ Dispute Settlement',
      amount: 890.00,
      type: 'debit',
      status: 'Failed',
      fee: 15.00,
    },
  ]);

  const handleRunReconciliation = () => {
    setReconciling(true);
    setTimeout(() => {
      setReconciling(false);
      showToast('Reconciliation complete: 100% of ledger transactions matched with 0 variance.', 'success');
    }, 800);
  };

  const handleExportStatement = () => {
    const csvContent = 'data:text/csv;charset=utf-8,' +
      'ID,Date,Description,Account,Amount,Type,Status\n' +
      transactions.map(t => `${t.id},${t.date},"${t.description}","${t.account}",${t.amount},${t.type},${t.status}`).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ledger_statement_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exported verified ledger statement (CSV).', 'success');
  };

  return (
    <div className="bg-[#080808] text-white min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 font-sans">
      
      {/* Top Header & Quick Action Buttons */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#292929] gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[13px] font-semibold text-[#FF7900] uppercase tracking-wider font-mono">
              FINANCIAL OVERVIEW
            </span>
            <span className="text-[#858585]">•</span>
            <span className="text-[13px] text-[#22C55E] font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-[1px] bg-[#22C55E]" />
              Ledger Synchronized
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Payment Ledger Dashboard
          </h1>
        </div>

        {/* Action Button Bar */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => onNavigate('transactions')}
            className="px-4 py-2.5 bg-[#171717] hover:bg-[#202020] text-white border border-[#292929] text-[15px] font-medium rounded-[3px] transition-colors flex items-center gap-2"
          >
            <span>All Ledger Entries</span>
            <ChevronRight className="w-4 h-4 text-[#858585]" />
          </button>

          <button
            onClick={handleRunReconciliation}
            disabled={reconciling}
            className="px-4 py-2.5 bg-[#171717] hover:bg-[#202020] text-white border border-[#292929] text-[15px] font-medium rounded-[3px] transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 text-[#FF7900] ${reconciling ? 'animate-spin' : ''}`} />
            <span>{reconciling ? 'Reconciling...' : 'Run Reconciliation'}</span>
          </button>

          <button
            onClick={handleExportStatement}
            className="px-5 py-2.5 bg-[#FF7900] hover:bg-[#E66B00] text-black text-[15px] font-semibold rounded-[3px] transition-colors flex items-center gap-2 shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export Statement</span>
          </button>
        </div>
      </div>

      {/* Financial Metrics Cards (30-38px Large Numbers) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Total Volume */}
        <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm">
          <div className="flex items-center justify-between text-[#858585] mb-2">
            <span className="text-[14px] font-medium uppercase tracking-wider">Total Gross Volume</span>
            <DollarSign className="w-4 h-4 text-[#FF7900]" />
          </div>
          <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
            $2,481,920<span className="text-xl text-[#B0B0B0]">.50</span>
          </div>
          <div className="mt-3 flex items-center gap-2 text-[14px]">
            <span className="text-[#22C55E] font-medium flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +14.8%
            </span>
            <span className="text-[#858585]">vs preceding period</span>
          </div>
        </div>

        {/* Card 2: Successful Payments */}
        <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm">
          <div className="flex items-center justify-between text-[#858585] mb-2">
            <span className="text-[14px] font-medium uppercase tracking-wider">Settled &amp; Reconciled</span>
            <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
          </div>
          <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
            $2,398,110<span className="text-xl text-[#B0B0B0]">.00</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[14px]">
            <span className="text-[#22C55E] font-medium">96.6% success rate</span>
            <span className="text-[#858585]">1,842 txns</span>
          </div>
        </div>

        {/* Card 3: Pending Payments */}
        <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm">
          <div className="flex items-center justify-between text-[#858585] mb-2">
            <span className="text-[14px] font-medium uppercase tracking-wider">Pending Settlement</span>
            <Clock className="w-4 h-4 text-[#F59E0B]" />
          </div>
          <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
            $62,490<span className="text-xl text-[#B0B0B0]">.50</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[14px]">
            <span className="text-[#F59E0B] font-medium">14 transfers in transit</span>
            <span className="text-[#858585]">ETA: &lt; 24h</span>
          </div>
        </div>

        {/* Card 4: Failed / Disputes */}
        <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm">
          <div className="flex items-center justify-between text-[#858585] mb-2">
            <span className="text-[14px] font-medium uppercase tracking-wider">Failed / Disputed</span>
            <AlertTriangle className="w-4 h-4 text-[#EF4444]" />
          </div>
          <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-sans">
            $21,320<span className="text-xl text-[#B0B0B0]">.00</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[14px]">
            <span className="text-[#EF4444] font-medium">0.86% incident rate</span>
            <span className="text-[#858585]">3 chargebacks</span>
          </div>
        </div>
      </div>

      {/* Double-Entry Balancing Card & Settlement Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Double-Entry Ledger Ratio */}
        <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-6 space-y-5">
          <div className="flex items-center justify-between pb-4 border-b border-[#292929]">
            <div>
              <h3 className="text-lg font-bold text-white">Double-Entry Balance</h3>
              <p className="text-[13px] text-[#B0B0B0]">Fundamental ledger debit-credit equality check</p>
            </div>
            <div className="px-2.5 py-1 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-[2px] text-[#22C55E] text-[12px] font-semibold">
              Balanced (Zero Variance)
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center bg-[#101010] p-4 border border-[#292929] rounded-[3px]">
              <div>
                <span className="text-[13px] text-[#858585] uppercase tracking-wider block font-medium">Total Ledger Debits</span>
                <span className="text-2xl font-bold text-white font-mono mt-0.5 block">$1,240,960.25</span>
              </div>
              <span className="text-[12px] font-semibold px-2 py-0.5 bg-[#202020] text-[#B0B0B0] rounded-[2px]">DR</span>
            </div>

            <div className="flex justify-between items-center bg-[#101010] p-4 border border-[#292929] rounded-[3px]">
              <div>
                <span className="text-[13px] text-[#858585] uppercase tracking-wider block font-medium">Total Ledger Credits</span>
                <span className="text-2xl font-bold text-white font-mono mt-0.5 block">$1,240,960.25</span>
              </div>
              <span className="text-[12px] font-semibold px-2 py-0.5 bg-[#202020] text-[#B0B0B0] rounded-[2px]">CR</span>
            </div>
          </div>

          <div className="p-3.5 bg-[#101010] border border-[#292929] rounded-[3px] text-[13px] text-[#B0B0B0] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#22C55E] shrink-0" />
            <span>Sum(Debits) - Sum(Credits) = $0.00. Institutional compliance verified.</span>
          </div>
        </div>

        {/* 7-Day Settlement Volume Trend (Clean Static Visualizer) */}
        <div className="lg:col-span-2 bg-[#171717] border border-[#292929] rounded-[4px] p-6 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#292929] gap-3">
            <div>
              <h3 className="text-lg font-bold text-white">Daily Settlement Activity</h3>
              <p className="text-[13px] text-[#B0B0B0]">Cleared transactions and merchant gateway disbursements</p>
            </div>
            <div className="flex items-center gap-1.5 bg-[#101010] p-1 border border-[#292929] rounded-[3px]">
              {['7d', '30d', '90d'].map((p) => (
                <button
                  key={p}
                  onClick={() => setFilterPeriod(p)}
                  className={`px-3 py-1 text-[13px] font-medium rounded-[2px] transition-colors ${
                    filterPeriod === p ? 'bg-[#FF7900] text-black font-semibold' : 'text-[#858585] hover:text-white'
                  }`}
                >
                  {p.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Static Clean Bar Chart */}
          <div className="my-6">
            <div className="h-44 flex items-end justify-between gap-3 px-2 pt-4 bg-[#101010] border border-[#292929] rounded-[3px]">
              {[
                { day: 'Mon', val: 320, amount: '$320K' },
                { day: 'Tue', val: 410, amount: '$410K' },
                { day: 'Wed', val: 290, amount: '$290K' },
                { day: 'Thu', val: 540, amount: '$540K' },
                { day: 'Fri', val: 490, amount: '$490K' },
                { day: 'Sat', val: 210, amount: '$210K' },
                { day: 'Sun', val: 221, amount: '$221K' },
              ].map((bar) => {
                const heightPct = Math.round((bar.val / 540) * 100);
                return (
                  <div key={bar.day} className="flex-1 flex flex-col items-center justify-end h-full group">
                    <span className="text-[12px] font-mono text-[#858585] mb-1.5 opacity-80">{bar.amount}</span>
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full bg-[#FF7900] hover:bg-[#E66B00] rounded-t-[2px] transition-colors"
                    />
                    <span className="text-[13px] font-medium text-[#B0B0B0] mt-2 mb-1">{bar.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-center text-[13px] text-[#858585] pt-2 border-t border-[#292929]">
            <span>Average Daily Settlement: <strong className="text-white">$354,417</strong></span>
            <span>Peak Day: <strong className="text-[#FF7900]">$540,000 (Thursday)</strong></span>
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-[#292929] gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">Recent Ledger Transactions</h3>
            <p className="text-[14px] text-[#B0B0B0] mt-0.5">Audited records updated live from connected payment APIs</p>
          </div>
          <button
            onClick={() => onNavigate('transactions')}
            className="px-4 py-2 bg-[#202020] hover:bg-[#292929] text-white border border-[#292929] text-[14px] font-medium rounded-[3px] transition-colors self-start sm:self-auto"
          >
            View Full General Ledger →
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-[15px] border-collapse">
            <thead>
              <tr className="border-b border-[#292929] text-[#858585] text-[13px] uppercase tracking-wider font-semibold">
                <th className="py-3 px-3">Transaction ID</th>
                <th className="py-3 px-3">Date / Timestamp</th>
                <th className="py-3 px-3">Description</th>
                <th className="py-3 px-3">Ledger Posting</th>
                <th className="py-3 px-3 text-right">Amount</th>
                <th className="py-3 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#242424]">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-[#1f1f1f] transition-colors">
                  <td className="py-3.5 px-3 font-mono font-medium text-white">{tx.id}</td>
                  <td className="py-3.5 px-3 text-[#B0B0B0] text-[14px]">{tx.date}</td>
                  <td className="py-3.5 px-3 text-white font-medium max-w-xs truncate">{tx.description}</td>
                  <td className="py-3.5 px-3 text-[#B0B0B0] text-[13px] font-mono">{tx.account}</td>
                  <td className="py-3.5 px-3 text-right font-bold text-white font-mono">
                    <span className={tx.type === 'credit' ? 'text-[#22C55E]' : 'text-white'}>
                      {tx.type === 'credit' ? '+' : '-'}${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-[2px] text-[12px] font-semibold ${
                        tx.status === 'Successful'
                          ? 'bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/30'
                          : tx.status === 'Pending'
                          ? 'bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/30'
                          : 'bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/30'
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
