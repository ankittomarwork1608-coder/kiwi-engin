import React, { useState, useEffect } from 'react';
import {
  MailCheck,
  Send,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const API_BASE = 'http://127.0.0.1:8080';

export default function EmailVerifyView() {
  const { showToast } = useToast();

  const [plunkApiKey, setPlunkApiKey] = useState(() => localStorage.getItem('kiwi_plunk_api_key') || '');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [otpCode, setOtpCode] = useState('');

  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [sentInfo, setSentInfo] = useState(null);
  const [verifyStatus, setVerifyStatus] = useState(null);
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/email/logs`);
      if (res.ok) {
        const json = await res.json();
        setLogs(json.data || []);
      }
    } catch {}
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleSaveKey = (val) => {
    setPlunkApiKey(val);
    localStorage.setItem('kiwi_plunk_api_key', val);
  };

  const handleSendCode = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    setIsSending(true);
    setVerifyStatus(null);
    try {
      const res = await fetch(`${API_BASE}/api/email/send-verification`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name: name || 'Developer',
          plunkApiKey: plunkApiKey.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send verification email');
      }

      setSentInfo(data);
      fetchLogs();
      if (data.liveDispatched) {
        showToast(`Verification email sent to ${email} via Plunk!`, 'success');
      } else {
        showToast('Verification code generated in SQLite (Sandbox Mode).', 'info');
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setIsSending(false);
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    if (!email || !otpCode) {
      showToast('Enter both email and 6-digit verification code.', 'warning');
      return;
    }

    setIsVerifying(true);
    try {
      const res = await fetch(`${API_BASE}/api/email/verify-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: otpCode }),
      });

      const data = await res.json();
      if (!res.ok || !data.verified) {
        setVerifyStatus({ verified: false, error: data.error || 'Verification failed' });
        showToast(data.error || 'Invalid code', 'error');
        return;
      }

      setVerifyStatus({ verified: true, email: data.email, verifiedAt: data.verifiedAt });
      fetchLogs();
      showToast(`Email ${data.email} verified successfully!`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto font-sans">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FF7900] uppercase tracking-wider">
            <MailCheck className="w-4 h-4" />
            <span>Plunk Integration // Email Verification</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight mt-1">
            Email Verification Studio
          </h1>
          <p className="text-[15px] text-[#B0B0B0] mt-1">
            Connect your <strong className="text-white">Plunk</strong> transactional email API to send and verify 6-digit OTP codes backed by SQLite.
          </p>
        </div>

        <a
          href="https://app.useplunk.com"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-[2px] bg-[#171717] hover:bg-[#202020] border border-[#292929] text-white font-mono text-xs font-semibold flex items-center gap-2 self-start md:self-auto transition-colors"
        >
          <span>Open Plunk Dashboard</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#FF7900]" />
        </a>
      </div>

      {/* Plunk API Key Configuration Box */}
      <div className="p-5 rounded-[4px] bg-[#171717] border border-[#292929] mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#FF7900]" />
              <span>Plunk Secret API Key</span>
            </h2>
            <p className="text-xs text-[#858585] mt-0.5 font-mono">
              Endpoint: POST https://api.useplunk.com/v1/send (Optional: leave blank for SQLite sandbox preview)
            </p>
          </div>
          <div className="w-full sm:w-96">
            <input
              type="password"
              value={plunkApiKey}
              onChange={(e) => handleSaveKey(e.target.value)}
              placeholder="sk_live_... or sk_test_..."
              className="w-full px-3.5 py-2.5 rounded-[2px] bg-[#101010] border border-[#292929] text-sm font-mono text-white placeholder-[#858585] focus:outline-none focus:border-[#FF7900]"
            />
          </div>
        </div>
      </div>

      {/* 2-Column Interactive Flow */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Step 1: Send Verification Code */}
        <form
          onSubmit={handleSendCode}
          className="p-6 rounded-[4px] bg-[#171717] border border-[#292929] flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-2.5 py-1 rounded-[2px] bg-[#FF7900]/15 border border-[#FF7900]/40 text-[#FF7900] font-mono text-xs font-bold">
                STEP 1 // DISPATCH
              </span>
              <span className="text-xs font-mono text-[#858585]">15m Expiry</span>
            </div>

            <h3 className="text-lg font-bold text-white mb-4">Send Verification Email</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#B0B0B0] mb-1.5">
                  Recipient Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="developer@company.com"
                  className="w-full px-3.5 py-2.5 rounded-[2px] bg-[#101010] border border-[#292929] text-[15px] text-white placeholder-[#858585] focus:outline-none focus:border-[#FF7900]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#B0B0B0] mb-1.5">
                  Developer Name (Optional)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ankit Tomar"
                  className="w-full px-3.5 py-2.5 rounded-[2px] bg-[#101010] border border-[#292929] text-[15px] text-white placeholder-[#858585] focus:outline-none focus:border-[#FF7900]"
                />
              </div>
            </div>

            {sentInfo && (
              <div className="mt-4 p-3.5 rounded-[2px] bg-[#101010] border border-[#292929] font-mono text-xs space-y-1">
                <div className="flex items-center gap-2 text-[#22C55E] font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {sentInfo.liveDispatched
                      ? 'Dispatched live via Plunk API!'
                      : 'Stored in SQLite (Sandbox Preview Mode)'}
                  </span>
                </div>
                {sentInfo.previewCode && (
                  <div className="text-[#B0B0B0] pt-1">
                    Preview OTP Code:{' '}
                    <strong className="text-[#FF7900] text-sm tracking-widest">
                      {sentInfo.previewCode}
                    </strong>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isSending}
            className="mt-6 w-full py-3 rounded-[2px] bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[15px] flex items-center justify-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>{isSending ? 'Sending via Plunk...' : 'Send Verification Code'}</span>
          </button>
        </form>

        {/* Step 2: Verify OTP Code */}
        <form
          onSubmit={handleVerifyCode}
          className="p-6 rounded-[4px] bg-[#171717] border border-[#292929] flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-2.5 py-1 rounded-[2px] bg-[#202020] border border-[#292929] text-[#FF9F43] font-mono text-xs font-bold">
                STEP 2 // VERIFY
              </span>
              <span className="text-xs font-mono text-[#858585]">SQLite Validation</span>
            </div>

            <h3 className="text-lg font-bold text-white mb-4">Enter 6-Digit Code</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#B0B0B0] mb-1.5">
                  Verification Code
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="123456"
                  className="w-full px-4 py-3 rounded-[2px] bg-[#101010] border border-[#292929] text-2xl font-mono font-bold tracking-[0.4em] text-center text-[#FF7900] placeholder-[#858585]/40 focus:outline-none focus:border-[#FF7900]"
                />
              </div>
            </div>

            {verifyStatus && (
              <div
                className={`mt-4 p-3.5 rounded-[2px] border font-mono text-xs flex items-center gap-2 ${
                  verifyStatus.verified
                    ? 'bg-[#22C55E]/10 border-[#22C55E]/40 text-[#22C55E]'
                    : 'bg-[#EF4444]/10 border-[#EF4444]/40 text-[#EF4444]'
                }`}
              >
                {verifyStatus.verified ? (
                  <>
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>VERIFIED: {verifyStatus.email} confirmed in SQLite!</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{verifyStatus.error}</span>
                  </>
                )}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isVerifying}
            className="mt-6 w-full py-3 rounded-[2px] bg-[#202020] hover:bg-[#292929] border border-[#FF7900] text-white font-semibold text-[15px] flex items-center justify-center gap-2 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-[#FF7900]" />
            <span>{isVerifying ? 'Verifying...' : 'Verify Email Code'}</span>
          </button>
        </form>
      </div>

      {/* Verification Audit Log Table */}
      <div className="rounded-[4px] border border-[#292929] bg-[#171717] overflow-hidden">
        <div className="px-5 py-3.5 bg-[#101010] border-b border-[#292929] flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-white uppercase tracking-wider">
            <Clock className="w-4 h-4 text-[#FF7900]" />
            <span>SQLite Verification Audit Log</span>
          </div>
          <button
            onClick={fetchLogs}
            className="px-2.5 py-1 rounded-[2px] bg-[#171717] border border-[#292929] text-[#B0B0B0] hover:text-white text-xs font-mono flex items-center gap-1.5"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Refresh</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-[#101010] text-[#858585] border-b border-[#292929]">
              <tr>
                <th className="px-5 py-3">ID</th>
                <th className="px-5 py-3">EMAIL</th>
                <th className="px-5 py-3">PROVIDER</th>
                <th className="px-5 py-3">STATUS</th>
                <th className="px-5 py-3">TIMESTAMP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#292929]">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center text-[#858585]">
                    No verification attempts recorded yet. Send a test verification code above.
                  </td>
                </tr>
              ) : (
                logs.map((row) => (
                  <tr key={row.id} className="hover:bg-[#202020]/50">
                    <td className="px-5 py-3 text-[#858585]">#{row.id}</td>
                    <td className="px-5 py-3 text-white font-semibold">{row.email}</td>
                    <td className="px-5 py-3 text-[#FF9F43] uppercase">{row.provider}</td>
                    <td className="px-5 py-3">
                      {row.verified ? (
                        <span className="px-2 py-0.5 rounded-[2px] bg-[#22C55E]/15 text-[#22C55E] font-bold">
                          VERIFIED
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-[2px] bg-[#FF7900]/15 text-[#FF7900] font-bold">
                          PENDING
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-[#858585]">
                      {new Date(row.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
