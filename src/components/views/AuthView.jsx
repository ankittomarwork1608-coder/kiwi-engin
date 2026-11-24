import React, { useState } from 'react';
import { Lock, Mail, User, Eye, EyeOff, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import storageService from '../../services/storageService';

export default function AuthView({ onNavigate }) {
  const { showToast } = useToast();
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'create'

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [selectedRole, setSelectedRole] = useState('Frontend Developer');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      showToast('Please enter both email and password.', 'warning');
      return;
    }
    showToast(`Welcome back! Logged in as ${email}`, 'success');
    if (onNavigate) onNavigate('dashboard');
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      showToast('Please fill out all required fields.', 'warning');
      return;
    }
    if (!agreeTerms) {
      showToast('Please accept the API terms of service.', 'warning');
      return;
    }
    storageService.setActiveRole(selectedRole);
    showToast(`Account created for ${fullName}. You are now signed in.`, 'success');
    if (onNavigate) onNavigate('workbench');
  };

  const handleDemoFill = (role) => {
    if (role === 'admin') {
      setEmail('lead.architect@kiwihq.internal');
      setPassword('ZeroCopySIMD2026!');
      showToast('Demo Lead Architect credentials filled.', 'info');
    } else {
      setEmail('developer@kiwihq.internal');
      setPassword('ApiForgeZeroTrust42!');
      showToast('Demo Developer credentials filled.', 'info');
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-[#080808] px-4 py-12 relative">
      {/* Return to Public Site */}
      <div className="absolute top-6 left-6 z-20">
        <button
          onClick={() => onNavigate && onNavigate('platform')}
          className="text-xs font-mono text-[#858585] hover:text-[#FF7900] transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] bg-[#101010] border border-[#292929]"
        >
          ← Back to Kiwi Engine
        </button>
      </div>

      {/* Subtle Static Orange Ambient Lighting */}
      <div className="absolute w-[500px] h-[500px] bg-[#FF7900]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Centered Login Card */}
      <div className="w-full max-w-[460px] bg-[#171717] border border-[#292929] rounded-[4px] p-8 sm:p-10 relative z-10 shadow-2xl">
        
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-[#FF7900] rounded-[2px] flex items-center justify-center font-bold text-black text-base font-mono">
              KE
            </div>
            <span className="text-2xl font-bold tracking-tight text-white font-sans">
              KIWI <span className="text-[#FF7900]">ENGINE</span>
            </span>
          </div>
          <p className="text-[#B0B0B0] text-[15px] font-sans">
            {authMode === 'login' 
              ? 'Sign in to access your compiler workbench and subgraphs' 
              : 'Create an enterprise developer account'}
          </p>
        </div>

        {/* Tab Switcher: Login vs Create Account */}
        <div className="grid grid-cols-2 bg-[#101010] p-1 border border-[#292929] rounded-[3px] mb-7">
          <button
            type="button"
            onClick={() => setAuthMode('login')}
            className={`py-2 text-[15px] font-semibold rounded-[2px] transition-colors ${
              authMode === 'login'
                ? 'bg-[#FF7900] text-black shadow-sm'
                : 'text-[#B0B0B0] hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setAuthMode('create')}
            className={`py-2 text-[15px] font-semibold rounded-[2px] transition-colors ${
              authMode === 'create'
                ? 'bg-[#FF7900] text-black shadow-sm'
                : 'text-[#B0B0B0] hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Option 1: LOGIN FORM */}
        {authMode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-[15px] font-medium text-[#FFFFFF] mb-2">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-[#101010] border border-[#292929] rounded-[3px] px-4 py-3 text-[16px] text-white placeholder-[#858585] focus:border-[#FF7900] outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-[15px] font-medium text-[#FFFFFF]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => showToast('Password reset instructions sent.', 'info')}
                  className="text-[13px] text-[#B0B0B0] hover:text-[#FF7900] transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-[#101010] border border-[#292929] rounded-[3px] px-4 py-3 text-[16px] text-white placeholder-[#858585] focus:border-[#FF7900] outline-none transition-colors pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-[#858585] hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded-[2px] bg-[#101010] border-[#292929] text-[#FF7900] focus:ring-0"
                />
                <span className="text-[14px] text-[#B0B0B0]">Keep me signed in on this device</span>
              </label>
            </div>

            {/* Box Rectangular Orange Login Button */}
            <button
              type="submit"
              className="w-full py-3.5 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[16px] rounded-[3px] transition-colors flex items-center justify-center gap-2 mt-2"
            >
              <span>Sign In to Kiwi Engine</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Demo Quick-Fill Shortcuts */}
            <div className="pt-6 border-t border-[#292929]">
              <span className="text-[13px] text-[#858585] uppercase tracking-wider block text-center mb-3">
                Quick Demo Credentials
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDemoFill('admin')}
                  className="py-2.5 px-3 bg-[#101010] hover:bg-[#202020] border border-[#292929] rounded-[3px] text-[13px] font-medium text-[#B0B0B0] hover:text-white transition-colors text-center"
                >
                  Lead Architect
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoFill('dev')}
                  className="py-2.5 px-3 bg-[#101010] hover:bg-[#202020] border border-[#292929] rounded-[3px] text-[13px] font-medium text-[#B0B0B0] hover:text-white transition-colors text-center"
                >
                  API Engineer
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Option 2: CREATE ACCOUNT FORM */}
        {authMode === 'create' && (
          <form onSubmit={handleCreateAccount} className="space-y-4">
            <div>
              <label className="block text-[15px] font-medium text-[#FFFFFF] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Marcus Vance"
                className="w-full bg-[#101010] border border-[#292929] rounded-[3px] px-4 py-3 text-[16px] text-white placeholder-[#858585] focus:border-[#FF7900] outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-[15px] font-medium text-[#FFFFFF] mb-1.5">
                Corporate Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="marcus@enterprise.com"
                className="w-full bg-[#101010] border border-[#292929] rounded-[3px] px-4 py-3 text-[16px] text-white placeholder-[#858585] focus:border-[#FF7900] outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-[15px] font-medium text-[#FFFFFF] mb-1.5">
                Organization Role
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full bg-[#101010] border border-[#292929] rounded-[3px] px-4 py-3 text-[16px] text-white focus:border-[#FF7900] outline-none transition-colors"
              >
                <option value="Platform Architect">Platform Architect</option>
                <option value="API Team Member">API Team Member</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Security Engineer">Security Engineer</option>
              </select>
            </div>

            <div>
              <label className="block text-[15px] font-medium text-[#FFFFFF] mb-1.5">
                Create Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full bg-[#101010] border border-[#292929] rounded-[3px] px-4 py-3 text-[16px] text-white placeholder-[#858585] focus:border-[#FF7900] outline-none transition-colors pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-[#858585] hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-4 h-4 mt-1 rounded-[2px] bg-[#101010] border-[#292929] text-[#FF7900] focus:ring-0"
                />
                <span className="text-[14px] text-[#B0B0B0] leading-snug">
                  I agree to the Enterprise Master Services Agreement and API Terms of Service.
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[16px] rounded-[3px] transition-colors flex items-center justify-center gap-2 mt-4"
            >
              <span>Create Developer Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Security Assurance Badge */}
        <div className="mt-8 pt-4 border-t border-[#292929] flex items-center justify-center gap-2 text-[#858585] text-[13px]">
          <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
          <span>SOC2 Type II &amp; ISO 27001 Cryptographically Enforced</span>
        </div>
      </div>
    </div>
  );
}
