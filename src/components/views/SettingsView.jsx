import React, { useState } from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  Key, 
  Lock, 
  Globe, 
  Save, 
  Check, 
  Smartphone,
  CheckCircle2
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function SettingsView() {
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('profile');

  // Profile Form State
  const [name, setName] = useState('Marcus Vance');
  const [email, setEmail] = useState('marcus.vance@ledger.corp');
  const [org, setOrg] = useState('Ledger Enterprise Global Ltd');
  const [timezone, setTimezone] = useState('UTC-05:00 (Eastern Time)');

  // Notification Preferences
  const [notifyDiscrepancy, setNotifyDiscrepancy] = useState(true);
  const [notifyDailySettlement, setNotifyDailySettlement] = useState(true);
  const [notifyAuditChanges, setNotifyAuditChanges] = useState(false);

  // Security
  const [mfaEnabled, setMfaEnabled] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Enterprise settings saved successfully.', 'success');
  };

  return (
    <div className="bg-[#080808] text-white min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8 font-sans">
      
      {/* Header */}
      <div className="pb-6 border-b border-[#292929]">
        <span className="text-[13px] font-semibold text-[#FF7900] uppercase tracking-wider font-mono">
          SYSTEM CONFIGURATION
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
          Settings &amp; Preferences
        </h1>
        <p className="text-[15px] text-[#B0B0B0] mt-1">
          Manage your organization profile, security policies, and ledger settlement alerts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8">
        {/* Navigation Sidebar */}
        <div className="space-y-1">
          {[
            { id: 'profile', label: 'Organization Profile', icon: User },
            { id: 'security', label: 'Security & Auth', icon: Shield },
            { id: 'notifications', label: 'Notification Rules', icon: Bell },
            { id: 'apikeys', label: 'API Keys & Webhooks', icon: Key },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full text-left px-4 py-3 rounded-[3px] text-[15px] font-medium flex items-center gap-3 transition-colors ${
                  active
                    ? 'bg-[#FF7900] text-black font-semibold shadow-sm'
                    : 'text-[#B0B0B0] hover:text-white hover:bg-[#171717]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-black' : 'text-[#858585]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="bg-[#171717] border border-[#292929] rounded-[4px] p-8 shadow-sm">
          
          {/* TAB 1: PROFILE */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
              <div>
                <h3 className="text-xl font-bold text-white">Organization Profile</h3>
                <p className="text-[14px] text-[#B0B0B0] mt-0.5">Contact information attached to general ledger statements</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[15px] font-medium text-white mb-2">Display Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#101010] border border-[#292929] rounded-[3px] px-4 py-3 text-[16px] text-white focus:border-[#FF7900] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[15px] font-medium text-white mb-2">Corporate Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#101010] border border-[#292929] rounded-[3px] px-4 py-3 text-[16px] text-white focus:border-[#FF7900] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[15px] font-medium text-white mb-2">Legal Organization Entity</label>
                <input
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  className="w-full bg-[#101010] border border-[#292929] rounded-[3px] px-4 py-3 text-[16px] text-white focus:border-[#FF7900] outline-none"
                />
              </div>

              <div>
                <label className="block text-[15px] font-medium text-white mb-2">Primary Settlement Timezone</label>
                <input
                  type="text"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full bg-[#101010] border border-[#292929] rounded-[3px] px-4 py-3 text-[16px] text-white focus:border-[#FF7900] outline-none"
                />
              </div>

              <div className="pt-4 border-t border-[#292929]">
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[15px] rounded-[3px] transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Profile Settings</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: SECURITY */}
          {activeTab === 'security' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h3 className="text-xl font-bold text-white">Security &amp; Authentication</h3>
                <p className="text-[14px] text-[#B0B0B0] mt-0.5">Control enterprise cryptographic verification policies</p>
              </div>

              <div className="p-5 bg-[#101010] border border-[#292929] rounded-[3px] flex items-center justify-between">
                <div>
                  <span className="text-[15px] font-semibold text-white block">Multi-Factor Authentication (MFA)</span>
                  <span className="text-[14px] text-[#B0B0B0]">Enforce hardware TOTP / FIDO2 security keys for all transfers over $10,000</span>
                </div>
                <button
                  onClick={() => setMfaEnabled(!mfaEnabled)}
                  className={`px-4 py-1.5 rounded-[2px] text-[14px] font-semibold transition-colors ${
                    mfaEnabled ? 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/40' : 'bg-[#202020] text-[#858585]'
                  }`}
                >
                  {mfaEnabled ? 'ENABLED' : 'DISABLED'}
                </button>
              </div>

              <div className="p-5 bg-[#101010] border border-[#292929] rounded-[3px] space-y-4">
                <span className="text-[15px] font-semibold text-white block">Password Management</span>
                <p className="text-[14px] text-[#B0B0B0]">Last changed 14 days ago. Minimum 12 characters with Shannon entropy threshold enforced.</p>
                <button
                  onClick={() => showToast('Password reset link sent to your corporate email.', 'info')}
                  className="px-4 py-2 bg-[#202020] hover:bg-[#292929] border border-[#292929] text-[14px] font-medium text-white rounded-[2px] transition-colors"
                >
                  Change Master Password
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h3 className="text-xl font-bold text-white">Ledger Notification Rules</h3>
                <p className="text-[14px] text-[#B0B0B0] mt-0.5">Configure automated alert dispatch channels</p>
              </div>

              <div className="space-y-4">
                <label className="flex items-start gap-3 p-4 bg-[#101010] border border-[#292929] rounded-[3px] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyDiscrepancy}
                    onChange={(e) => setNotifyDiscrepancy(e.target.checked)}
                    className="w-4 h-4 mt-1 rounded-[2px] bg-[#171717] border-[#292929] text-[#FF7900] focus:ring-0"
                  />
                  <div>
                    <span className="text-[15px] font-semibold text-white block">Real-Time Discrepancy Alerts</span>
                    <span className="text-[14px] text-[#B0B0B0]">Instantly alert finance controllers when any transaction unbalance &gt; $0.00 is detected</span>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 bg-[#101010] border border-[#292929] rounded-[3px] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyDailySettlement}
                    onChange={(e) => setNotifyDailySettlement(e.target.checked)}
                    className="w-4 h-4 mt-1 rounded-[2px] bg-[#171717] border-[#292929] text-[#FF7900] focus:ring-0"
                  />
                  <div>
                    <span className="text-[15px] font-semibold text-white block">Daily Reconciliation Summary</span>
                    <span className="text-[14px] text-[#B0B0B0]">Receive daily midnight settlement status digest via corporate email</span>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* TAB 4: API KEYS */}
          {activeTab === 'apiforge' || activeTab === 'apikeys' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h3 className="text-xl font-bold text-white">API Keys &amp; Ingestion Webhooks</h3>
                <p className="text-[14px] text-[#B0B0B0] mt-0.5">Credentials to push transactions from payment processors</p>
              </div>

              <div className="bg-[#101010] p-4 border border-[#292929] rounded-[3px] space-y-2">
                <span className="text-[13px] text-[#858585] uppercase tracking-wider block font-medium">Production Secret Key</span>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value="ledger_live_sec_948f20b48a10924ec9b02"
                    className="w-full bg-[#171717] border border-[#292929] rounded-[2px] px-3.5 py-2 font-mono text-[14px] text-[#FF7900]"
                  />
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText('ledger_live_sec_948f20b48a10924ec9b02');
                      showToast('API key copied to clipboard.', 'success');
                    }}
                    className="px-4 py-2 bg-[#202020] hover:bg-[#292929] border border-[#292929] text-[13px] font-medium text-white rounded-[2px] transition-colors"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
