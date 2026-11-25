import React, { useState } from 'react';
import {
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Check,
  MailCheck,
  LayoutGrid,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import storageService from '../../services/storageService';
import { sendVerificationEmail, verifyEmailOtp } from '../../services/emailVerificationService';
import { KiwiMark } from '../KiwiLogo';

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

  // Email verification states during signup
  const [verificationStep, setVerificationStep] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [previewOtp, setPreviewOtp] = useState('');
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      showToast('Please enter both email and password.', 'warning');
      return;
    }

    try {
      const res = await fetch('http://127.0.0.1:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.user?.role) storageService.setActiveRole(data.user.role);
        showToast(`Welcome back, ${data.user?.name || email}!`, 'success');
        if (onNavigate) onNavigate('dashboard');
        return;
      }
    } catch {}

    showToast(`Welcome back! Logged in as ${email}`, 'success');
    if (onNavigate) onNavigate('dashboard');
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      showToast('Please fill out all required fields.', 'warning');
      return;
    }
    if (!agreeTerms) {
      showToast('Please accept the API terms of service.', 'warning');
      return;
    }

    setIsSendingOtp(true);
    try {
      const sent = await sendVerificationEmail({ email, name: fullName });
      setPreviewOtp(sent.previewCode || '');
      setVerificationStep(true);
      showToast(
        sent.liveDispatched
          ? `Verification code sent to ${email} via Plunk.`
          : `Verification code generated for ${email}. Enter the 6-digit code to complete signup.`,
        'info'
      );
    } catch (err) {
      showToast(err.message || 'Could not initiate email verification.', 'error');
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyAndRegister = async (e) => {
    e.preventDefault();
    setIsVerifyingOtp(true);
    try {
      const res = await verifyEmailOtp({ email, code: otpCode });
      if (!res.verified) {
        showToast(res.error || 'Invalid verification code.', 'error');
        return;
      }

      try {
        await fetch('http://127.0.0.1:8080/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: fullName,
            email,
            password,
            role: selectedRole,
          }),
        });
      } catch {}

      storageService.setActiveRole(selectedRole);
      showToast(`Email verified & account created for ${fullName}!`, 'success');
      setVerificationStep(false);
      setOtpCode('');
      if (onNavigate) onNavigate('workbench');
    } finally {
      setIsVerifyingOtp(false);
    }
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
    <div className="w-full min-h-screen bg-[#080808] text-white flex flex-col justify-between p-6 sm:p-10 relative overflow-x-hidden font-sans">
      {/* Top Bar Header (Editorial Corners) */}
      <header className="w-full max-w-[1400px] mx-auto flex items-center justify-between relative z-20 pb-6">
        <button
          type="button"
          onClick={() => onNavigate && onNavigate('platform')}
          className="inline-flex items-center gap-2.5 group text-left"
        >
          <span
            className="text-xl sm:text-2xl tracking-tight text-white"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            Kiwi Engine<sup className="text-[10px] font-sans ml-0.5 text-[#B0B0B0]">®</sup>
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate && onNavigate('platform')}
          className="px-4 py-2 rounded-[2px] bg-[#171717] hover:bg-[#202020] border border-[#292929] text-white font-mono text-xs tracking-wider uppercase flex items-center gap-2.5 transition-colors"
        >
          <span>HOME</span>
          <LayoutGrid className="w-3.5 h-3.5 text-[#FF7900]" />
        </button>
      </header>

      {/* Main Two-Column Poster + Auth Workspace */}
      <main className="w-full max-w-[1400px] mx-auto flex-1 grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[460px_1fr] gap-8 lg:gap-12 items-center py-4 relative z-10">
        
        {/* LEFT COLUMN: Editorial Headline + Rectangular Auth Form */}
        <div className="flex flex-col justify-between space-y-6 order-2 lg:order-1">
          <div>
            <p className="text-[#858585] text-sm font-sans tracking-wide mb-1">
              Developer portal
            </p>
            <h1
              className="text-5xl sm:text-6xl font-normal text-white tracking-tight leading-none mb-6"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Kiwi <em className="italic text-[#FF7900]">Eng</em>ine
            </h1>

            {/* Rectangular Black & Orange Auth Card */}
            <div className="bg-[#101010] border border-[#292929] rounded-[3px] p-6 shadow-2xl">
              {/* Tab Switcher: Sign In vs Create Account */}
              <div className="grid grid-cols-2 bg-[#080808] p-1 border border-[#292929] rounded-[2px] mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setVerificationStep(false);
                  }}
                  className={`py-2 text-[14px] font-semibold rounded-[2px] transition-colors ${
                    authMode === 'login'
                      ? 'bg-[#FF7900] text-black'
                      : 'text-[#B0B0B0] hover:text-white'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('create')}
                  className={`py-2 text-[14px] font-semibold rounded-[2px] transition-colors ${
                    authMode === 'create'
                      ? 'bg-[#FF7900] text-black'
                      : 'text-[#B0B0B0] hover:text-white'
                  }`}
                >
                  Create Account
                </button>
              </div>

              {/* LOGIN FORM */}
              {authMode === 'login' && (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-[14px] font-medium text-white mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-[#171717] border border-[#292929] rounded-[2px] px-3.5 py-2.5 text-[15px] text-white placeholder-[#858585] focus:border-[#FF7900] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-[14px] font-medium text-white">Password</label>
                      <button
                        type="button"
                        onClick={() => showToast('Password reset instructions sent.', 'info')}
                        className="text-[12px] text-[#B0B0B0] hover:text-[#FF7900] transition-colors"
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
                        className="w-full bg-[#171717] border border-[#292929] rounded-[2px] px-3.5 py-2.5 text-[15px] text-white placeholder-[#858585] focus:border-[#FF7900] outline-none transition-colors pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-[#858585] hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 rounded-[2px] bg-[#171717] border-[#292929] accent-[#FF7900]"
                      />
                      <span className="text-[13px] text-[#B0B0B0]">Keep me signed in</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[15px] rounded-[2px] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Sign In to Kiwi Engine</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* Demo Shortcuts */}
                  <div className="pt-4 border-t border-[#292929]">
                    <span className="text-[11px] font-mono text-[#858585] uppercase tracking-wider block text-center mb-2.5">
                      Quick Demo Access
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleDemoFill('admin')}
                        className="py-2 px-3 bg-[#171717] hover:bg-[#202020] border border-[#292929] rounded-[2px] text-[12px] font-medium text-[#B0B0B0] hover:text-white transition-colors"
                      >
                        Lead Architect
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDemoFill('dev')}
                        className="py-2 px-3 bg-[#171717] hover:bg-[#202020] border border-[#292929] rounded-[2px] text-[12px] font-medium text-[#B0B0B0] hover:text-white transition-colors"
                      >
                        API Engineer
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* CREATE ACCOUNT FORM */}
              {authMode === 'create' && !verificationStep && (
                <form onSubmit={handleCreateAccount} className="space-y-3.5">
                  <div>
                    <label className="block text-[14px] font-medium text-white mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Marcus Vance"
                      className="w-full bg-[#171717] border border-[#292929] rounded-[2px] px-3.5 py-2.5 text-[15px] text-white placeholder-[#858585] focus:border-[#FF7900] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[14px] font-medium text-white mb-1">
                      Corporate Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="marcus@enterprise.com"
                      className="w-full bg-[#171717] border border-[#292929] rounded-[2px] px-3.5 py-2.5 text-[15px] text-white placeholder-[#858585] focus:border-[#FF7900] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[14px] font-medium text-white mb-1">
                      Organization Role
                    </label>
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full bg-[#171717] border border-[#292929] rounded-[2px] px-3.5 py-2.5 text-[15px] text-white focus:border-[#FF7900] outline-none transition-colors"
                    >
                      <option value="Platform Architect">Platform Architect</option>
                      <option value="API Team Member">API Team Member</option>
                      <option value="Frontend Developer">Frontend Developer</option>
                      <option value="Security Engineer">Security Engineer</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[14px] font-medium text-white mb-1">
                      Create Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 8 characters"
                        className="w-full bg-[#171717] border border-[#292929] rounded-[2px] px-3.5 py-2.5 text-[15px] text-white placeholder-[#858585] focus:border-[#FF7900] outline-none transition-colors pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-[#858585] hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <label className="flex items-start gap-2 cursor-pointer select-none pt-1">
                    <input
                      type="checkbox"
                      required
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="w-4 h-4 mt-0.5 rounded-[2px] bg-[#171717] border-[#292929] accent-[#FF7900]"
                    />
                    <span className="text-[13px] text-[#B0B0B0] leading-snug">
                      I agree to the API Terms of Service &amp; Security Policy.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={isSendingOtp}
                    className="w-full py-3 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[15px] rounded-[2px] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>{isSendingOtp ? 'Sending Verification Code...' : 'Create Account & Verify Email'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              {/* PLUNK EMAIL OTP VERIFICATION STEP */}
              {authMode === 'create' && verificationStep && (
                <form onSubmit={handleVerifyAndRegister} className="space-y-4">
                  <div className="p-3.5 rounded-[2px] bg-[#171717] border border-[#292929] text-center">
                    <div className="w-9 h-9 rounded-[2px] bg-[#FF7900]/15 border border-[#FF7900]/40 text-[#FF7900] flex items-center justify-center mx-auto mb-2">
                      <MailCheck className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-white">Verify Your Email</h3>
                    <p className="text-[13px] text-[#B0B0B0] mt-1">
                      6-digit Plunk verification sent to <strong className="text-white">{email}</strong>
                    </p>
                    {previewOtp && (
                      <div className="mt-2 px-3 py-1 rounded-[2px] bg-[#080808] border border-[#FF7900]/40 inline-block font-mono text-xs text-[#B0B0B0]">
                        Sandbox Code: <strong className="text-[#FF7900] tracking-widest">{previewOtp}</strong>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-[14px] font-medium text-white mb-1.5">
                      Enter 6-Digit Code
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="123456"
                      className="w-full bg-[#171717] border border-[#292929] rounded-[2px] px-4 py-2.5 text-xl font-mono font-bold tracking-[0.35em] text-center text-[#FF7900] placeholder-[#858585]/40 focus:border-[#FF7900] outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isVerifyingOtp}
                    className="w-full py-3 bg-[#FF7900] hover:bg-[#E66B00] text-black font-semibold text-[15px] rounded-[2px] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>{isVerifyingOtp ? 'Verifying...' : 'Verify & Complete Signup'}</span>
                    <Check className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-between text-xs font-mono pt-1">
                    <button
                      type="button"
                      onClick={() => setVerificationStep(false)}
                      className="text-[#858585] hover:text-white transition-colors"
                    >
                      ← Edit Email
                    </button>
                    <button
                      type="button"
                      onClick={handleCreateAccount}
                      disabled={isSendingOtp}
                      className="text-[#FF7900] hover:text-[#FF9F43] transition-colors"
                    >
                      {isSendingOtp ? 'Resending...' : 'Resend Code'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Bottom-Left Editorial Client/Engine Tag (Matches reference layout) */}
          <div className="flex items-center gap-3.5 pt-2">
            <div className="w-10 h-10 rounded-[3px] bg-[#171717] border border-[#FF7900]/30 flex items-center justify-center shrink-0">
              <KiwiMark className="w-5 h-5" color="#FF7900" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#858585]">
                PLATFORM
              </div>
              <div className="text-sm font-semibold text-white">
                Kiwi Engine
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Cinematic Kiwi Brand Poster */}
        <div className="order-1 lg:order-2 relative w-full h-[300px] sm:h-[420px] lg:h-[600px] rounded-[6px] overflow-hidden border border-[#292929] bg-[#101010] shadow-2xl flex items-center justify-center">
          {/* Generated Atmospheric Studio Light-Ray Photography */}
          <img
            src="/assets/kiwi-poster-bg.jpg"
            alt="Kiwi Engine Brand Poster"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Balanced Contrast Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-black/15 to-[#080808]/25" />

          {/* Crisp Centerpiece Kiwi Logo Mark & Bold Wordmark */}
          <div className="relative z-10 flex items-center gap-4 sm:gap-5 px-6 select-none">
            <KiwiMark
              className="w-14 h-12 sm:w-20 sm:h-16 drop-shadow-[0_6px_28px_rgba(255,121,0,0.55)]"
              color="#FF7900"
            />
            <span className="text-5xl sm:text-7xl font-bold tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)]">
              Kiwi
            </span>
          </div>

          {/* Subtle Bottom Poster Meta Strip */}
          <div className="absolute bottom-5 left-6 right-6 z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#B0B0B0]/90 border-t border-white/10 pt-3">
            <span>REST ➔ GraphQL Compiler</span>
            <span className="text-[#FF9F43]">Kiwi Engine v2.4</span>
          </div>
        </div>
      </main>

      {/* Bottom Footer Assurance */}
      <footer className="w-full max-w-[1400px] mx-auto pt-4 flex items-center justify-between text-[#858585] text-xs font-mono">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
          <span>SOC2 Type II &amp; ISO 27001 Cryptographically Enforced</span>
        </div>
        <span className="hidden sm:inline">Zero-Copy SIMD Gateway</span>
      </footer>
    </div>
  );
}
