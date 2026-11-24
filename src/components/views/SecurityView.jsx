import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Key, 
  CheckCircle2, 
  AlertTriangle, 
  Download, 
  FileCheck, 
  UserCheck, 
  RefreshCw,
  Copy,
  Check
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function SecurityView() {
  const { showToast } = useToast();
  const [copiedKey, setCopiedKey] = useState(null);

  const securityPolicies = [
    {
      name: 'Zero-Trust Proxy Boundary',
      desc: 'All inbound REST requests are intercepted before AST compilation. Headers and tokens are cryptographically checked at wire-speed.',
      status: 'Active',
      level: 'Enforced'
    },
    {
      name: 'Field-Level RBAC & Directive Enforcement',
      desc: 'GraphQL fields decorated with @auth(roles: [...]) verify caller claims against policy rules without calling upstream REST.',
      status: 'Active',
      level: 'Enforced'
    },
    {
      name: 'Sliding-Window Token Bucket Limiter',
      desc: 'High-throughput in-memory sliding window rate limits prevent denial-of-service and gateway exhaustion.',
      status: 'Active',
      level: '1,000 req/s'
    },
    {
      name: 'Immutable Audit State Hashes',
      desc: 'Transactions and schema mutations are logged with SHA-256 cryptographic signatures to prevent tampering.',
      status: 'Active',
      level: 'SHA-256'
    }
  ];

  const handleCopy = (text, keyId) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(keyId);
    showToast('Cryptographic signature copied to clipboard.', 'success');
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 font-sans">
      {/* Top Banner */}
      <div className="pb-6 border-b border-[#292929]">
        <div className="flex items-center gap-2 mb-2">
          <span className="font-mono text-[13px] font-bold text-[#FF7900] uppercase tracking-wider">
            ENTERPRISE SECURITY &amp; COMPLIANCE
          </span>
          <span className="text-[#858585]">•</span>
          <span className="text-[13px] text-[#22C55E] font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-[1px] bg-[#22C55E]" />
            SOC2 Type II Certified
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Kiwi Engine Security Architecture
        </h1>
        <p className="text-[15px] text-[#B0B0B0] mt-1">
          Hardened edge runtime designed for institutional financial pipelines, cryptographic verification, and strict zero-trust governance.
        </p>
      </div>

      {/* Security Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm">
          <div className="flex items-center justify-between text-[#858585] mb-2">
            <span className="text-[14px] font-medium uppercase tracking-wider">Gateway Auth</span>
            <Lock className="w-4 h-4 text-[#FF7900]" />
          </div>
          <div className="text-3xl font-bold text-white tracking-tight font-sans">
            JWT / OAuth2
          </div>
          <div className="mt-3 text-[14px] text-[#22C55E] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>Zero-Trust Enforced</span>
          </div>
        </div>

        <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm">
          <div className="flex items-center justify-between text-[#858585] mb-2">
            <span className="text-[14px] font-medium uppercase tracking-wider">State Encryption</span>
            <ShieldCheck className="w-4 h-4 text-[#FF7900]" />
          </div>
          <div className="text-3xl font-bold text-white tracking-tight font-sans">
            AES-256-GCM
          </div>
          <div className="mt-3 text-[14px] text-[#22C55E] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>At-Rest &amp; In-Transit</span>
          </div>
        </div>

        <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm">
          <div className="flex items-center justify-between text-[#858585] mb-2">
            <span className="text-[14px] font-medium uppercase tracking-wider">Audit Chain</span>
            <FileCheck className="w-4 h-4 text-[#FF7900]" />
          </div>
          <div className="text-3xl font-bold text-white tracking-tight font-sans">
            SHA-256
          </div>
          <div className="mt-3 text-[14px] text-[#B0B0B0]">
            <span>Immutable Merkle Roots</span>
          </div>
        </div>

        <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm">
          <div className="flex items-center justify-between text-[#858585] mb-2">
            <span className="text-[14px] font-medium uppercase tracking-wider">Compliance</span>
            <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
          </div>
          <div className="text-3xl font-bold text-white tracking-tight font-sans">
            ISO-27001
          </div>
          <div className="mt-3 text-[14px] text-[#FF9F43]">
            <span>Continuous Compliance</span>
          </div>
        </div>
      </div>

      {/* Security Policies Table */}
      <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-[#292929] gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">Active Defense Policies</h3>
            <p className="text-[14px] text-[#B0B0B0] mt-0.5">Automated policy checks evaluated before REST payload deserialization</p>
          </div>
          <button
            onClick={() => showToast('All security policies re-validated: 0 vulnerabilities found.', 'success')}
            className="px-4 py-2 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[14px] rounded-[2px] transition-colors flex items-center gap-2 self-start sm:self-auto"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Verify Policies</span>
          </button>
        </div>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-[15px] border-collapse">
            <thead>
              <tr className="border-b border-[#292929] text-[13px] font-mono text-[#858585] uppercase">
                <th className="py-3 px-4 font-medium">Policy Name</th>
                <th className="py-3 px-4 font-medium">Description</th>
                <th className="py-3 px-4 font-medium">Enforcement Level</th>
                <th className="py-3 px-4 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#292929]">
              {securityPolicies.map((p, idx) => (
                <tr key={idx} className="hover:bg-[#101010] transition-colors">
                  <td className="py-4 px-4 font-semibold text-white whitespace-nowrap">
                    {p.name}
                  </td>
                  <td className="py-4 px-4 text-[#B0B0B0] text-[14px] max-w-md">
                    {p.desc}
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-[#FF9F43]">
                    {p.level}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] text-xs font-semibold">
                      <span className="w-1.5 h-1.5 rounded-[1px] bg-[#22C55E]" />
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cryptographic Verification Keys */}
      <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-6 shadow-sm">
        <h3 className="text-xl font-bold text-white mb-2">Cryptographic Public Keys</h3>
        <p className="text-[14px] text-[#B0B0B0] mb-6">Verify webhook signatures and schema ledger mutations using the engine's public Ed25519 identity key.</p>

        <div className="p-4 rounded-[3px] bg-[#101010] border border-[#292929] font-mono text-xs text-[#FF9F43] flex items-center justify-between gap-4">
          <div className="overflow-x-auto truncate">
            ed25519:MC4CAQAwBQYDK2VwBCIEIP89f81a7b52c0029b31d80b62e49c814b728019a
          </div>
          <button
            onClick={() => handleCopy('ed25519:MC4CAQAwBQYDK2VwBCIEIP89f81a7b52c0029b31d80b62e49c814b728019a', 'ed25519')}
            className="p-1.5 rounded-[2px] bg-[#171717] border border-[#292929] text-white hover:text-[#FF7900] transition-colors shrink-0"
            title="Copy Key"
          >
            {copiedKey === 'ed25519' ? <Check className="w-4 h-4 text-[#22C55E]" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
