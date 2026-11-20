import React, { useState } from 'react';
import { Shield, KeyRound, Smartphone, Fingerprint, CheckCircle2, Lock, ArrowRight, Sparkles } from 'lucide-react';

export default function AuthView() {
  const [activeStep, setActiveStep] = useState(1);

  // Step 1: Password & Entropy
  const [password, setPassword] = useState('');
  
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
    if (entropy < 40) return { label: 'Weak (Vulnerable to Dictionary Attack)', color: 'bg-rose-500', text: 'text-rose-400' };
    if (entropy < 65) return { label: 'Moderate (Standard Hash)', color: 'bg-amber-500', text: 'text-amber-400' };
    if (entropy < 90) return { label: 'Strong (PBKDF2 Compliant)', color: 'bg-sky-400', text: 'text-sky-400' };
    return { label: 'Quantum-Proof (Argon2id Enterprise)', color: 'bg-kiwi', text: 'text-kiwi' };
  };

  const strength = getStrengthTier();

  // Step 2: 6-Digit TOTP
  const [totp, setTotp] = useState(['', '', '', '', '', '']);
  const handleTotpChange = (idx, val) => {
    if (!/^[0-9]?$/.test(val)) return;
    const next = [...totp];
    next[idx] = val;
    setTotp(next);
    if (val && idx < 5) {
      const nextInput = document.getElementById(`totp-${idx + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleTotpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !totp[idx] && idx > 0) {
      const prevInput = document.getElementById(`totp-${idx - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  // Step 3: FIDO2 Radar Scanner
  const [isScanning, setIsScanning] = useState(false);
  const [scanVerified, setScanVerified] = useState(false);

  const triggerFidoScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanVerified(true);
    }, 1800);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="font-mono text-xs font-bold text-kiwi uppercase tracking-widest">
          Zero-Trust Security Infrastructure
        </span>
        <h1 className="text-3xl font-extrabold text-white mt-1">
          3-Step Developer Verification System
        </h1>
        <p className="text-sm text-zinc-400 mt-2">
          Enterprise cryptographic authentication: Entropy Meter, Time-Based OTP, and FIDO2 WebAuthn Biometrics.
        </p>
      </div>

      {/* Step Indicators Bar */}
      <div className="grid grid-cols-3 gap-3 mb-8 font-mono text-xs">
        <button
          onClick={() => setActiveStep(1)}
          className={`p-3 rounded-lg border text-center transition flex items-center justify-center gap-2 ${
            activeStep === 1
              ? 'bg-kiwi/15 border-kiwi text-kiwi font-bold shadow-[0_0_15px_rgba(184,255,44,0.2)]'
              : 'bg-[#0c0e16] border-[#1f2433] text-zinc-400 hover:text-white'
          }`}
        >
          <KeyRound className="w-4 h-4" />
          <span>Step 1: Entropy Meter</span>
        </button>

        <button
          onClick={() => setActiveStep(2)}
          className={`p-3 rounded-lg border text-center transition flex items-center justify-center gap-2 ${
            activeStep === 2
              ? 'bg-kiwi/15 border-kiwi text-kiwi font-bold shadow-[0_0_15px_rgba(184,255,44,0.2)]'
              : 'bg-[#0c0e16] border-[#1f2433] text-zinc-400 hover:text-white'
          }`}
        >
          <Smartphone className="w-4 h-4" />
          <span>Step 2: 6-Digit TOTP</span>
        </button>

        <button
          onClick={() => setActiveStep(3)}
          className={`p-3 rounded-lg border text-center transition flex items-center justify-center gap-2 ${
            activeStep === 3
              ? 'bg-kiwi/15 border-kiwi text-kiwi font-bold shadow-[0_0_15px_rgba(184,255,44,0.2)]'
              : 'bg-[#0c0e16] border-[#1f2433] text-zinc-400 hover:text-white'
          }`}
        >
          <Fingerprint className="w-4 h-4" />
          <span>Step 3: FIDO2 WebAuthn</span>
        </button>
      </div>

      {/* Step 1: Entropy Password Meter */}
      {activeStep === 1 && (
        <div className="p-8 rounded-xl border border-[#1f2433] bg-[#0c0e16] space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-kiwi/10 border border-kiwi/30 text-kiwi flex items-center justify-center">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Step 1: Cryptographic Entropy Meter</h2>
              <p className="text-xs text-zinc-400">Calculates Shannon entropy bits across symbol pools and length.</p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-2">Master Developer Passphrase:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="e.g. quantum-rust-ast-42k-rps!#2026"
              className="w-full bg-[#07080d] border border-[#1f2433] px-4 py-3 rounded-lg font-mono text-sm text-zinc-200 focus:border-kiwi outline-none"
            />
          </div>

          {/* Entropy Gauge */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-zinc-400">Calculated Entropy: <strong className="text-white">{entropy} bits</strong></span>
              <span className={`font-bold ${strength.text}`}>{strength.label}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#181d2a] overflow-hidden">
              <div 
                className={`h-full ${strength.color} transition-all duration-300`}
                style={{ width: `${Math.min((entropy / 100) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-[#1a1f2e]">
            <button
              onClick={() => setActiveStep(2)}
              className="px-5 py-2.5 rounded-lg font-mono text-xs font-bold bg-kiwi text-black hover:bg-kiwi-bright transition shadow-[0_0_15px_rgba(184,255,44,0.3)] flex items-center gap-2"
            >
              <span>Proceed to Step 2</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: 6-Digit TOTP */}
      {activeStep === 2 && (
        <div className="p-8 rounded-xl border border-[#1f2433] bg-[#0c0e16] space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-sky-400/10 border border-sky-400/30 text-sky-400 flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Step 2: Time-Based OTP Authenticator</h2>
              <p className="text-xs text-zinc-400">Enter the 6-digit verification code from your authenticator app.</p>
            </div>
          </div>

          <div className="flex justify-center gap-3 my-6">
            {totp.map((digit, i) => (
              <input
                key={i}
                id={`totp-${i}`}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleTotpChange(i, e.target.value)}
                onKeyDown={(e) => handleTotpKeyDown(i, e)}
                className="w-12 h-14 text-center font-mono text-2xl font-bold bg-[#07080d] border border-[#1f2433] rounded-lg text-kiwi focus:border-kiwi outline-none"
              />
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => setTotp(['8', '4', '2', '0', '9', '1'])}
              className="font-mono text-xs text-zinc-500 hover:text-kiwi transition underline"
            >
              Autofill Demo Code (842091)
            </button>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-[#1a1f2e]">
            <button
              onClick={() => setActiveStep(1)}
              className="px-4 py-2 rounded-lg font-mono text-xs text-zinc-400 hover:text-white"
            >
              ← Back to Step 1
            </button>
            <button
              onClick={() => setActiveStep(3)}
              className="px-5 py-2.5 rounded-lg font-mono text-xs font-bold bg-kiwi text-black hover:bg-kiwi-bright transition shadow-[0_0_15px_rgba(184,255,44,0.3)] flex items-center gap-2"
            >
              <span>Proceed to Step 3</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: FIDO2 WebAuthn Radar Scanner */}
      {activeStep === 3 && (
        <div className="p-8 rounded-xl border border-[#1f2433] bg-[#0c0e16] text-center space-y-6">
          <div className="max-w-md mx-auto">
            <div className="w-10 h-10 rounded-lg bg-purple-400/10 border border-purple-400/30 text-purple-400 flex items-center justify-center mx-auto mb-3">
              <Fingerprint className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-white">Step 3: FIDO2 Hardware Radar Scanner</h2>
            <p className="text-xs text-zinc-400 mt-1">Touch your security key (YubiKey) or authorize via TouchID / FaceID.</p>
          </div>

          {/* Interactive Radar Visualizer */}
          <div className="py-6 flex justify-center">
            <div 
              onClick={triggerFidoScan}
              className={`w-44 h-44 rounded-full border-2 relative grid place-items-center cursor-pointer transition-all ${
                scanVerified
                  ? 'border-kiwi bg-kiwi/10 shadow-[0_0_40px_rgba(184,255,44,0.4)]'
                  : isScanning
                  ? 'border-sky-400 bg-sky-400/10 shadow-[0_0_40px_rgba(56,189,248,0.4)]'
                  : 'border-[#1f2433] bg-[#07080d] hover:border-kiwi/50'
              }`}
            >
              {/* Radar Sweeping Beam */}
              {isScanning && (
                <div className="absolute inset-0 rounded-full border-t-2 border-sky-400 animate-spin" />
              )}

              {scanVerified ? (
                <CheckCircle2 className="w-16 h-16 text-kiwi animate-bounce" />
              ) : (
                <Fingerprint className={`w-16 h-16 ${isScanning ? 'text-sky-400 animate-pulse' : 'text-zinc-500 hover:text-kiwi'} transition-colors`} />
              )}
            </div>
          </div>

          <div>
            {scanVerified ? (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-kiwi/15 border border-kiwi text-kiwi font-mono text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Identity Cryptographically Attested // FIDO2 Verified</span>
              </div>
            ) : (
              <button
                onClick={triggerFidoScan}
                disabled={isScanning}
                className="px-6 py-2.5 rounded-lg font-mono text-xs font-bold bg-kiwi text-black hover:bg-kiwi-bright transition shadow-[0_0_20px_rgba(184,255,44,0.3)]"
              >
                {isScanning ? 'Attesting Hardware Token...' : 'Touch Security Key to Attest'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
