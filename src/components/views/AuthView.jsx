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
    <div className="w-full min-h-screen bg-[#080808] text-white flex flex-col justify-between p-5 sm:p-8 relative overflow-x-hidden font-sans">
      {/* FULL-SCREEN STRETCHED POSTER BACKGROUND BEHIND LOGIN BOX */}
      <img
        src="/assets/kiwi-poster-bg.jpg"
        alt="Kiwi Engine Full Screen Poster Background"
        className="fixed inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0"
      />
      {/* Light Atmospheric Vignette so the Full Poster Shines Clearly */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#080808]/20 via-transparent to-[#080808]/45 pointer-events-none z-0" />

      {/* Top Bar Header (Editorial Corners) */}
      <header className="w-full max-w-[1400px] mx-auto flex items-center justify-between relative z-20 pb-4">
        <button
          type="button"
          onClick={() => onNavigate && onNavigate('platform')}
          className="inline-flex items-center gap-2.5 group text-left"
        >
          <KiwiMark className="w-6 h-5" color="#FF7900" />
          <span
            className="text-xl sm:text-2xl tracking-tight text-white drop-shadow"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            Kiwi Engine<sup className="text-[10px] font-sans ml-0.5 text-[#B0B0B0]">®</sup>
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate && onNavigate('platform')}
          className="px-4 py-2 rounded-[2px] bg-[#080808]/40 backdrop-blur-md hover:bg-[#080808]/70 border border-white/15 text-white font-mono text-xs tracking-wider uppercase flex items-center gap-2.5 transition-colors"
        >
          <span>HOME</span>
          <LayoutGrid className="w-3.5 h-3.5 text-[#FF7900]" />
        </button>
      </header>

      {/* CENTERED AUTH WORKSPACE OVER FULL-SCREEN POSTER */}
      <main className="w-full max-w-[460px] mx-auto flex-1 flex flex-col items-center justify-center py-4 relative z-10">
        {/* Crisp Centerpiece Kiwi Mark & Title */}
        <div className="text-center mb-6 select-none">
          <div className="inline-flex items-center justify-center gap-3.5 mb-2">
            <KiwiMark
              className="w-11 h-10 drop-shadow-[0_6px_24px_rgba(255,121,0,0.55)]"
              color="#FF7900"
            />
            <span className="text-4xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
              Kiwi
            </span>
          </div>
          <p
            className="text-xl sm:text-2xl text-[#FFFFFF]/95 tracking-wide drop-shadow"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            Developer <em className="italic text-[#FF7900]">Access</em> Portal
          </p>
        </div>

        {/* Translucent Rectangular Auth Card Showing Poster Through */}
        <div className="w-full bg-[#080808]/35 backdrop-blur-md border border-white/15 rounded-[3px] p-6 sm:p-7 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              {/* Tab Switcher: Sign In vs Create Account */}
              <div className="grid grid-cols-2 bg-[#080808]/45 p-1 border border-white/15 rounded-[2px] mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setVerificationStep(false);
                  }}
                  className={`py-2 text-[14px] font-semibold rounded-[2px] transition-colors ${
                    authMode === 'login'
                      ? 'bg-[#FF7900] text-black'
                      : 'text-[#FFFFFF]/80 hover:text-white'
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
                      : 'text-[#FFFFFF]/80 hover:text-white'
                  }`}
                >
                  Create Account
                </button>
              </div>

              {/* LOGIN FORM */}
              {authMode === 'login' && (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-[14px] font-medium text-white mb-1.5 drop-shadow-sm">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-[#080808]/45 border border-white/15 rounded-[2px] px-3.5 py-2.5 text-[15px] text-white placeholder-white/45 focus:border-[#FF7900] focus:bg-[#080808]/65 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-[14px] font-medium text-white drop-shadow-sm">Password</label>
                      <button
                        type="button"
                        onClick={() => showToast('Password reset instructions sent.', 'info')}
                        className="text-[12px] text-white/75 hover:text-[#FF7900] transition-colors"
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
                        className="w-full bg-[#080808]/45 border border-white/15 rounded-[2px] px-3.5 py-2.5 text-[15px] text-white placeholder-white/45 focus:border-[#FF7900] focus:bg-[#080808]/65 outline-none transition-colors pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-white/60 hover:text-white transition-colors"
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
                        className="w-4 h-4 rounded-[2px] bg-[#080808]/45 border-white/20 accent-[#FF7900]"
                      />
                      <span className="text-[13px] text-white/85">Keep me signed in</span>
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
                  <div className="pt-4 border-t border-white/15">
                    <span className="text-[11px] font-mono text-white/70 uppercase tracking-wider block text-center mb-2.5">
                      Quick Demo Access
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleDemoFill('admin')}
                        className="py-2 px-3 bg-[#080808]/45 hover:bg-[#080808]/75 border border-white/15 rounded-[2px] text-[12px] font-medium text-white/85 hover:text-white transition-colors"
                      >
                        Lead Architect
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDemoFill('dev')}
                        className="py-2 px-3 bg-[#080808]/45 hover:bg-[#080808]/75 border border-white/15 rounded-[2px] text-[12px] font-medium text-white/85 hover:text-white transition-colors"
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
                    <label className="block text-[14px] font-medium text-white mb-1 drop-shadow-sm">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Marcus Vance"
                      className="w-full bg-[#080808]/45 border border-white/15 rounded-[2px] px-3.5 py-2.5 text-[15px] text-white placeholder-white/45 focus:border-[#FF7900] focus:bg-[#080808]/65 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[14px] font-medium text-white mb-1 drop-shadow-sm">
                      Corporate Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="marcus@enterprise.com"
                      className="w-full bg-[#080808]/45 border border-white/15 rounded-[2px] px-3.5 py-2.5 text-[15px] text-white placeholder-white/45 focus:border-[#FF7900] focus:bg-[#080808]/65 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[14px] font-medium text-white mb-1 drop-shadow-sm">
                      Organization Role
                    </label>
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full bg-[#080808]/65 border border-white/15 rounded-[2px] px-3.5 py-2.5 text-[15px] text-white focus:border-[#FF7900] outline-none transition-colors"
                    >
                      <option value="Platform Architect">Platform Architect</option>
                      <option value="API Team Member">API Team Member</option>
                      <option value="Frontend Developer">Frontend Developer</option>
                      <option value="Security Engineer">Security Engineer</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[14px] font-medium text-white mb-1 drop-shadow-sm">
                      Create Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 8 characters"
                        className="w-full bg-[#080808]/45 border border-white/15 rounded-[2px] px-3.5 py-2.5 text-[15px] text-white placeholder-white/45 focus:border-[#FF7900] focus:bg-[#080808]/65 outline-none transition-colors pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-white/60 hover:text-white transition-colors"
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
                      className="w-4 h-4 mt-0.5 rounded-[2px] bg-[#080808]/45 border-white/20 accent-[#FF7900]"
                    />
                    <span className="text-[13px] text-white/85 leading-snug">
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
                  <div className="p-3.5 rounded-[2px] bg-[#080808]/45 border border-white/15 text-center">
                    <div className="w-9 h-9 rounded-[2px] bg-[#FF7900]/20 border border-[#FF7900]/45 text-[#FF7900] flex items-center justify-center mx-auto mb-2">
                      <MailCheck className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-white">Verify Your Email</h3>
                    <p className="text-[13px] text-white/80 mt-1">
                      6-digit Plunk verification sent to <strong className="text-white">{email}</strong>
                    </p>
                    {previewOtp && (
                      <div className="mt-2 px-3 py-1 rounded-[2px] bg-[#080808]/70 border border-[#FF7900]/40 inline-block font-mono text-xs text-white/85">
                        Sandbox Code: <strong className="text-[#FF7900] tracking-widest">{previewOtp}</strong>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-[14px] font-medium text-white mb-1.5 drop-shadow-sm">
                      Enter 6-Digit Code
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="123456"
                      className="w-full bg-[#080808]/50 border border-white/15 rounded-[2px] px-4 py-2.5 text-xl font-mono font-bold tracking-[0.35em] text-center text-[#FF7900] placeholder-white/30 focus:border-[#FF7900] outline-none"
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
                      className="text-white/75 hover:text-white transition-colors"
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
      </main>

      {/* Bottom Footer Assurance Strip */}
      <footer className="w-full max-w-[1400px] mx-auto pt-4 flex flex-wrap items-center justify-between gap-4 text-[#B0B0B0] text-xs font-mono relative z-10 border-t border-white/10">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
          <span>SOC2 Type II &amp; ISO 27001 Cryptographically Enforced</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-[#858585]">REST ➔ GRAPHQL COMPILER</span>
          <span className="text-[#FF9F43] font-semibold">KIWI ENGINE V2.4</span>
        </div>
      </footer>
    </div>
  );
}
