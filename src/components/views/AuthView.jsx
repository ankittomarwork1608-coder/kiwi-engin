import React, { useState } from 'react';
import {
  Shield,
  KeyRound,
  Smartphone,
  Fingerprint,
  CheckCircle2,
  Lock,
  Mail,
  User,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  UserCheck,
  Check,
  ChevronDown,
} from 'lucide-react';
import CoolKiwiAnimation from '../CoolKiwiAnimation';
import LiquidMotionBackdrop from '../LiquidMotionBackdrop';
import { useToast } from '../../context/ToastContext';
import storageService from '../../services/storageService';

export default function AuthView() {
  const { showToast } = useToast();

  // Primary Tab: 'login' | 'create' | 'security_tools'
  const [authMode, setAuthMode] = useState('login');

  // Input states
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [fullName, setFullName] = useState('');
  const [selectedRole, setSelectedRole] = useState('Frontend Developer');
  const [rememberMe, setRememberMe] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Security Studio States
  const [activeStep, setActiveStep] = useState(1);
  const [totp, setTotp] = useState(['', '', '', '', '', '']);
  const [isScanning, setIsScanning] = useState(false);
  const [scanVerified, setScanVerified] = useState(false);

  // Password Entropy Calculator
  const calculateEntropy = (str) => {
    if (!str) return 0;
    let pool = 0;
    if (/[a-z]/.test(str)) pool += 26;
    if (/[A-Z]/.test(str)) pool += 26;
    if (/[0-9]/.test(str)) pool += 10;
    if (/[^a-zA-Z0-9]/.test(str)) pool += 32;
    return Math.round(str.length * Math.log2(pool || 1));
  };

  const entropy = calculateEntropy(password);
  const getStrengthTier = () => {
    if (entropy === 0) return { label: 'Empty', color: 'bg-zinc-700', text: 'text-zinc-500' };
    if (entropy < 40) return { label: 'Weak (Vulnerable)', color: 'bg-rose-500', text: 'text-rose-400' };
    if (entropy < 65) return { label: 'Moderate', color: 'bg-amber-500', text: 'text-amber-400' };
    if (entropy < 90) return { label: 'Strong', color: 'bg-sky-400', text: 'text-sky-400' };
    return { label: 'Quantum-Proof (Argon2id)', color: 'bg-kiwi', text: 'text-kiwi' };
  };

  const strength = getStrengthTier();

  // Handle Login Submission
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      showToast('Please enter both email/username and password.', 'warning');
      return;
    }

    showToast(`Signed in successfully as ${email}!`, 'success');
  };

  // Handle Create Account Submission
  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      showToast('Please fill out all required fields.', 'warning');
      return;
    }
    if (!agreeTerms) {
      showToast('Please agree to the Kiwi Engine terms of service.', 'warning');
      return;
    }

    storageService.setActiveRole(selectedRole);
    showToast(`Account created for ${fullName} (${selectedRole})!`, 'success');
    setAuthMode('login');
  };

  // Demo Quick-Fill
  const handleQuickDemoLogin = (role) => {
    if (role === 'frontend') {
      setEmail('alex.frontend@kiwi.dev');
      setPassword('kiwi-cyber-react-2026!');
      storageService.setActiveRole('Frontend Developer');
      showToast('Loaded demo credentials for Alex (Frontend Developer)', 'info');
    } else {
      setEmail('elena.api@kiwi.dev');
      setPassword('rust-axum-zero-copy-42!');
      storageService.setActiveRole('API Team Member');
      showToast('Loaded demo credentials for Elena (API Team Member)', 'info');
    }
  };

  return (
    <LiquidMotionBackdrop>
      {/* Top Cool Kiwi Animation Mascot */}
      <div className="flex flex-col items-center mb-6">
        <CoolKiwiAnimation 
          isPasswordFocused={isPasswordFocused} 
          mode={authMode} 
        />
        <h1 className="text-3xl font-black mt-3 tracking-tight liquid-gradient-text text-center font-sans">
          Kiwi Engine Access Portal
        </h1>
        <p className="text-xs text-zinc-400 mt-1.5 text-center max-w-sm font-mono">
          High-performance REST-to-GraphQL developer workspace.
        </p>
      </div>

      {/* Main Card with Liquid Flowing Border & 2 Options */}
      <div className="p-[1.5px] rounded-2xl liquid-gradient-border shadow-[0_0_30px_rgba(163,230,53,0.12)]">
        <div className="rounded-2xl border border-[#1f2433] bg-[#0c0e16]/95 backdrop-blur-xl overflow-hidden">
          
          {/* Two Options Switcher Tabs */}
          <div className="grid grid-cols-2 p-1.5 bg-[#090b11] border-b border-[#1b202e] gap-1.5 font-mono text-xs">
          <button
            type="button"
            onClick={() => setAuthMode('login')}
            className={`py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
              authMode === 'login'
                ? 'bg-[#151926] text-kiwi border border-kiwi/30 shadow-[0_0_12px_rgba(184,255,44,0.15)]'
                : 'text-zinc-400 hover:text-white hover:bg-[#10131d]'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>1. Login</span>
          </button>

          <button
            type="button"
            onClick={() => setAuthMode('create')}
            className={`py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
              authMode === 'create'
                ? 'bg-[#151926] text-kiwi border border-kiwi/30 shadow-[0_0_12px_rgba(184,255,44,0.15)]'
                : 'text-zinc-400 hover:text-white hover:bg-[#10131d]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>2. Create Account</span>
          </button>
        </div>

        {/* Tab 1: LOGIN FORM */}
        {authMode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="p-6 sm:p-8 space-y-5">
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                Work Email or Username
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="developer@company.com"
                  className="w-full bg-[#07080d] border border-[#1f2433] rounded-xl pl-10 pr-4 py-2.5 font-mono text-xs text-zinc-200 focus:border-kiwi outline-none transition"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-mono text-zinc-400">Password</label>
                <button
                  type="button"
                  onClick={() => showToast('Password reset link sent to registered email.', 'info')}
                  className="text-[11px] font-mono text-zinc-500 hover:text-kiwi transition"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setIsPasswordFocused(true)}
                  onBlur={() => setIsPasswordFocused(false)}
                  placeholder="Enter your master passphrase"
                  className="w-full bg-[#07080d] border border-[#1f2433] rounded-xl pl-10 pr-10 py-2.5 font-mono text-xs text-zinc-200 focus:border-kiwi outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-zinc-500 hover:text-zinc-300 transition"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-[#1f2433] bg-[#07080d] text-kiwi focus:ring-0"
                />
                <span>Remember this workstation</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-mono text-xs font-bold bg-kiwi text-black hover:bg-kiwi-bright transition shadow-[0_0_20px_rgba(184,255,44,0.25)] flex items-center justify-center gap-2"
            >
              <span>Sign In to Kiwi Engine</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Quick Demo Credentials Autofill */}
            <div className="pt-4 border-t border-[#1a1f2e] space-y-2">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block text-center">
                Quick Demo 1-Click Sign-In
              </span>
              <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('frontend')}
                  className="p-2 rounded-lg bg-[#0e121b] border border-[#1e2538] hover:border-kiwi/40 text-zinc-300 hover:text-white transition text-center"
                >
                  ⚡ Alex (Frontend Dev)
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('api')}
                  className="p-2 rounded-lg bg-[#0e121b] border border-[#1e2538] hover:border-kiwi/40 text-zinc-300 hover:text-white transition text-center"
                >
                  🦀 Elena (API Architect)
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Tab 2: CREATE ACCOUNT FORM */}
        {authMode === 'create' && (
          <form onSubmit={handleCreateSubmit} className="p-6 sm:p-8 space-y-4">
            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1.5">Full Developer Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full bg-[#07080d] border border-[#1f2433] rounded-xl pl-10 pr-4 py-2.5 font-mono text-xs text-zinc-200 focus:border-kiwi outline-none transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1.5">Work Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@engineering.corp"
                  className="w-full bg-[#07080d] border border-[#1f2433] rounded-xl pl-10 pr-4 py-2.5 font-mono text-xs text-zinc-200 focus:border-kiwi outline-none transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1.5">Primary Role</label>
              <div className="relative">
                <UserCheck className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full bg-[#07080d] border border-[#1f2433] rounded-xl pl-10 pr-4 py-2.5 font-mono text-xs text-zinc-200 focus:border-kiwi outline-none transition appearance-none cursor-pointer"
                >
                  <option value="Frontend Developer">Frontend Developer (GraphQL consumer &amp; UI)</option>
                  <option value="API Team Member">API Team Member (Schema architect &amp; backend)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-zinc-500 absolute right-3.5 top-3 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1.5">Master Passphrase</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setIsPasswordFocused(true)}
                  onBlur={() => setIsPasswordFocused(false)}
                  placeholder="Create high-entropy passphrase"
                  className="w-full bg-[#07080d] border border-[#1f2433] rounded-xl pl-10 pr-10 py-2.5 font-mono text-xs text-zinc-200 focus:border-kiwi outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-zinc-500 hover:text-zinc-300 transition"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password Entropy / Strength Bar */}
              {password && (
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-zinc-400">Entropy: {entropy} bits</span>
                    <span className={strength.text}>{strength.label}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#181d2a] overflow-hidden">
                    <div
                      className={`h-full ${strength.color} transition-all duration-300`}
                      style={{ width: `${Math.min((entropy / 100) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2">
              <label className="flex items-start gap-2.5 text-xs font-mono text-zinc-400 cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 rounded border-[#1f2433] bg-[#07080d] text-kiwi focus:ring-0"
                />
                <span>I agree to Kiwi Engine's Developer License &amp; Zero-Trust Data Agreement.</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-mono text-xs font-bold bg-kiwi text-black hover:bg-kiwi-bright transition shadow-[0_0_20px_rgba(184,255,44,0.25)] flex items-center justify-center gap-2 mt-4"
            >
              <Sparkles className="w-4 h-4" />
              <span>Create Kiwi Engine Account</span>
            </button>
          </form>
        )}
        </div>
      </div>

      {/* Zero-Trust Verification Studio Expandable Drawer */}
      <div className="mt-6 p-4 rounded-xl border border-[#1f2433] bg-[#0c0e16]/80 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
            <Shield className="w-4 h-4 text-kiwi" />
            <span>Zero-Trust Verification: Shannon Entropy, TOTP &amp; FIDO2</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
            Argon2id Active
          </span>
        </div>
      </div>
    </LiquidMotionBackdrop>
  );
}
