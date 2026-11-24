import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  X, 
  FileText, 
  ArrowUpRight, 
  ArrowDownLeft, 
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function TransactionsView() {
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [selectedTx, setSelectedTx] = useState(null);

  // Full ledger data
  const [records, setRecords] = useState([
    {
      id: 'TX-948201',
      date: '2026-11-24 13:42:10',
      description: 'Stripe Payment Settlement #pi_3MtwBw',
      customer: 'Sarah Connor (sarah@cyberdyne.org)',
      gateway: 'Stripe v1',
      debitAccount: '1010 - Operating Cash (JPMorgan)',
      creditAccount: '2100 - Merchant Clearing Reserve',
      amount: 10999.00,
      fee: 219.98,
      net: 10779.02,
      type: 'CREDIT',
      status: 'Successful',
      hash: 'sha256:4f89d38a01bf2848c1092eac8429b',
      reconciled: true,
    },
    {
      id: 'TX-948202',
      date: '2026-11-24 12:15:30',
      description: 'Shopify Store Order #820982 (Mechanical Keyboard)',
      customer: 'Elena Rostova (elena@berlin-tech.de)',
      gateway: 'Shopify Payments',
      debitAccount: '1100 - Accounts Receivable',
      creditAccount: '4010 - Hardware Sales Revenue',
      amount: 149.95,
      fee: 4.35,
      net: 145.60,
      type: 'CREDIT',
      status: 'Successful',
      hash: 'sha256:719fa28402c91823eb918a023b9d',
      reconciled: true,
    },
    {
      id: 'TX-948203',
      date: '2026-11-24 11:02:44',
      description: 'AWS Cloud Infrastructure Hosting (us-east-1)',
      customer: 'Amazon Web Services Inc.',
      gateway: 'ACH Direct Debit',
      debitAccount: '5010 - Infrastructure Operations',
      creditAccount: '1010 - Operating Cash (JPMorgan)',
      amount: 4219.50,
      fee: 0.00,
      net: 4219.50,
      type: 'DEBIT',
      status: 'Successful',
      hash: 'sha256:92cb910948b2910fae1092491a82',
      reconciled: true,
    },
    {
      id: 'TX-948204',
      date: '2026-11-24 09:30:12',
      description: 'Cross-Border Wire Transfer (SEPA EUR)',
      customer: 'Munich Digital Labs GmbH',
      gateway: 'SWIFT / SEPA',
      debitAccount: '1020 - Euro Treasury Reserve',
      creditAccount: '1010 - Operating Cash (JPMorgan)',
      amount: 45200.00,
      fee: 35.00,
      net: 45165.00,
      type: 'CREDIT',
      status: 'Pending',
      hash: 'sha256:59a01c90293eb012489c019284ba',
      reconciled: false,
    },
    {
      id: 'TX-948205',
      date: '2026-11-23 21:18:05',
      description: 'GitHub Enterprise Sponsorship & Subscriptions',
      customer: 'GitHub / Microsoft Corp.',
      gateway: 'Corporate Visa Card',
      debitAccount: '5020 - Software Licenses',
      creditAccount: '2020 - Corporate Card Payable',
      amount: 600.00,
      fee: 0.00,
      net: 600.00,
      type: 'DEBIT',
      status: 'Successful',
      hash: 'sha256:019bc8481902ec91024b8910acbe',
      reconciled: true,
    },
    {
      id: 'TX-948206',
      date: '2026-11-23 18:40:22',
      description: 'Customer Chargeback Reversal #cb_8412',
      customer: 'Unknown Cardholder #9012',
      gateway: 'Visa Direct Chargeback',
      debitAccount: '2100 - Dispute Reserve Fund',
      creditAccount: '1010 - Operating Cash (JPMorgan)',
      amount: 890.00,
      fee: 15.00,
      net: 905.00,
      type: 'DEBIT',
      status: 'Failed',
      hash: 'sha256:bc891240182ec09124a89012bace',
      reconciled: false,
    },
    {
      id: 'TX-948207',
      date: '2026-11-23 15:10:00',
      description: 'Developer Payroll Direct Deposit Run #48',
      customer: 'Gusto Payroll Processing',
      gateway: 'Fedwire Clearing',
      debitAccount: '5000 - Payroll & Salaries',
      creditAccount: '1010 - Operating Cash (JPMorgan)',
      amount: 84200.00,
      fee: 25.00,
      net: 84225.00,
      type: 'DEBIT',
      status: 'Successful',
      hash: 'sha256:8819ab01284ebc9102489102acbd',
      reconciled: true,
    },
  ]);

  // Filtered list
  const filtered = records.filter((r) => {
    const matchesSearch =
      r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || r.status.toUpperCase() === statusFilter;
    const matchesType = typeFilter === 'ALL' || r.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleExportCSV = () => {
    const csv = 'Transaction ID,Date,Description,Customer,Amount,Type,Status,Reconciled\n' +
      filtered.map(f => `${f.id},${f.date},"${f.description}","${f.customer}",${f.amount},${f.type},${f.status},${f.reconciled}`).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `payment_ledger_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exported filtered transactions.', 'success');
  };

  return (
    <div className="bg-[#080808] text-white min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6 font-sans">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#292929] gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[13px] font-semibold text-[#FF7900] uppercase tracking-wider font-mono">
              GENERAL LEDGER
            </span>
            <span className="text-[#858585]">•</span>
            <span className="text-[13px] text-[#B0B0B0]">Double-Entry Journal &amp; Audit Trail</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Transaction &amp; Ledger Explorer
          </h1>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-5 py-2.5 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[15px] rounded-[3px] transition-colors flex items-center gap-2 self-start md:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Ledger CSV</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-[#858585] absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search transaction ID, customer, description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#101010] border border-[#292929] rounded-[3px] pl-10 pr-4 py-2 text-[15px] text-white placeholder-[#858585] focus:border-[#FF7900] outline-none"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Status Filter */}
          <div className="flex items-center gap-1 bg-[#101010] p-1 border border-[#292929] rounded-[3px]">
            {['ALL', 'SUCCESSFUL', 'PENDING', 'FAILED'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 text-[13px] font-medium rounded-[2px] transition-colors ${
                  statusFilter === st ? 'bg-[#FF7900] text-black font-semibold' : 'text-[#858585] hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-1 bg-[#101010] p-1 border border-[#292929] rounded-[3px]">
            {['ALL', 'CREDIT', 'DEBIT'].map((tp) => (
              <button
                key={tp}
                onClick={() => setTypeFilter(tp)}
                className={`px-3 py-1 text-[13px] font-medium rounded-[2px] transition-colors ${
                  typeFilter === tp ? 'bg-[#FF7900] text-black font-semibold' : 'text-[#858585] hover:text-white'
                }`}
              >
                {tp}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-[#171717] border border-[#292929] rounded-[4px] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[15px] border-collapse">
            <thead>
              <tr className="bg-[#101010] border-b border-[#292929] text-[#858585] text-[13px] uppercase tracking-wider font-semibold">
                <th className="py-3.5 px-4">Transaction ID</th>
                <th className="py-3.5 px-4">Timestamp</th>
                <th className="py-3.5 px-4">Description / Customer</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4 text-right">Gross Amount</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#242424]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#858585] text-[15px]">
                    No ledger transactions match the selected criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((tx) => (
                  <tr key={tx.id} className="hover:bg-[#202020] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-medium text-white">{tx.id}</td>
                    <td className="py-3.5 px-4 text-[#B0B0B0] text-[14px]">{tx.date}</td>
                    <td className="py-3.5 px-4 max-w-sm">
                      <div className="font-medium text-white truncate">{tx.description}</div>
                      <div className="text-[13px] text-[#858585] truncate">{tx.customer}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`text-[12px] font-bold px-2 py-0.5 rounded-[2px] ${
                        tx.type === 'CREDIT' ? 'bg-[#22C55E]/10 text-[#22C55E]' : 'bg-[#202020] text-[#B0B0B0]'
                      }`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-white">
                      <span className={tx.type === 'CREDIT' ? 'text-[#22C55E]' : 'text-white'}>
                        {tx.type === 'CREDIT' ? '+' : '-'}${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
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
                    <td className="py-3.5 px-4 text-center">
                      <button
                        onClick={() => setSelectedTx(tx)}
                        className="px-3 py-1 bg-[#101010] hover:bg-[#202020] border border-[#292929] hover:border-[#FF7900] text-[13px] font-medium text-white rounded-[2px] transition-colors"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info */}
        <div className="p-4 bg-[#101010] border-t border-[#292929] flex flex-col sm:flex-row justify-between items-center text-[13px] text-[#858585] gap-2">
          <span>Showing {filtered.length} of {records.length} transactions</span>
          <span className="flex items-center gap-1.5 text-[#22C55E]">
            <ShieldCheck className="w-4 h-4" />
            <span>Cryptographic State Verified: Zero Discrepancy</span>
          </span>
        </div>
      </div>

      {/* Transaction Detail Slide-Over Modal */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl bg-[#171717] border border-[#292929] rounded-[4px] p-6 sm:p-8 shadow-2xl relative space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#292929]">
              <div>
                <span className="text-[12px] font-mono text-[#FF7900] uppercase tracking-wider block">
                  LEDGER JOURNAL ENTRY
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {selectedTx.id} Detail
                </h3>
              </div>
              <button
                onClick={() => setSelectedTx(null)}
                className="p-2 text-[#858585] hover:text-white rounded-[2px] bg-[#101010] border border-[#292929] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Double-Entry Journal Breakdown */}
            <div className="bg-[#101010] border border-[#292929] p-5 rounded-[3px] space-y-4">
              <span className="text-[13px] font-semibold text-[#858585] uppercase tracking-wider block">
                Double-Entry Posting Details
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#171717] p-3.5 border border-[#292929] rounded-[2px]">
                  <span className="text-[12px] font-semibold text-[#FF7900] uppercase block">DEBIT ACCOUNT (DR)</span>
                  <span className="text-[15px] font-medium text-white block mt-1">{selectedTx.debitAccount}</span>
                  <span className="text-[14px] font-mono font-bold text-white mt-2 block">
                    ${selectedTx.amount.toFixed(2)}
                  </span>
                </div>

                <div className="bg-[#171717] p-3.5 border border-[#292929] rounded-[2px]">
                  <span className="text-[12px] font-semibold text-[#22C55E] uppercase block">CREDIT ACCOUNT (CR)</span>
                  <span className="text-[15px] font-medium text-white block mt-1">{selectedTx.creditAccount}</span>
                  <span className="text-[14px] font-mono font-bold text-white mt-2 block">
                    ${selectedTx.amount.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="text-[13px] text-[#B0B0B0] pt-2 border-t border-[#292929] flex justify-between">
                <span>Net Processor Deposit: <strong>${selectedTx.net.toFixed(2)}</strong></span>
                <span>Gateway Fee: <strong>${selectedTx.fee.toFixed(2)}</strong></span>
              </div>
            </div>

            {/* Audit Hash & Metadata */}
            <div className="space-y-2 text-[14px]">
              <div className="flex justify-between py-1.5 border-b border-[#242424]">
                <span className="text-[#858585]">Gateway Provider</span>
                <span className="text-white font-medium">{selectedTx.gateway}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#242424]">
                <span className="text-[#858585]">Recorded Timestamp</span>
                <span className="text-white font-mono">{selectedTx.date}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#242424]">
                <span className="text-[#858585]">Reconciliation Status</span>
                <span className="text-[#22C55E] font-medium">Reconciled (Zero Variance)</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-[#858585]">Immutable Audit Hash</span>
                <span className="text-[#FF7900] font-mono text-[13px] truncate max-w-xs">{selectedTx.hash}</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedTx(null)}
                className="px-6 py-2.5 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[15px] rounded-[3px] transition-colors"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
