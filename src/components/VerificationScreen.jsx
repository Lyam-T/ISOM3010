import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ShieldCheck, Lock } from 'lucide-react';

export default function VerificationScreen({ onComplete, onBack, onFailed }) {
  const CORRECT_OTP = '1234';
  const MAX_ATTEMPTS = 3;

  const [otp, setOtp]           = useState(['', '', '', '']);
  const [phase, setPhase]       = useState('input'); // 'input' | 'scanning' | 'success' | 'error'
  const [attempts, setAttempts] = useState(0);
  const inputRefs               = [useRef(), useRef(), useRef(), useRef()];

  const resetInputs = () => {
    setOtp(['', '', '', '']);
    setTimeout(() => inputRefs[0].current?.focus(), 50);
  };

  const validate = (digits) => {
    const code = digits.join('');
    if (code === CORRECT_OTP) {
      setPhase('scanning');
      setTimeout(() => {
        setPhase('success');
        setTimeout(() => onComplete(), 1400);
      }, 1800);
    } else {
      const next = attempts + 1;
      setAttempts(next);
      if (next >= MAX_ATTEMPTS) {
        onFailed?.();
      } else {
        setPhase('error');
        setTimeout(() => { setPhase('input'); resetInputs(); }, 1200);
      }
    }
  };

  const handleInput = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
    if (next.every((v) => v !== '')) validate(next);
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const firstEmpty = otp.findIndex((v) => v === '');

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 28, stiffness: 280 }}
      className="absolute inset-0 z-[1200] flex flex-col"
      style={{ background: '#0A0E1A' }}
    >
      {/* Back */}
      <div className="px-4 pt-14 pb-4">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-2xl flex items-center justify-center"
          style={{ background: '#1E293B' }}
        >
          <ArrowLeft size={18} className="text-[#94A3B8]" />
        </button>
      </div>

      {/* Shield */}
      <div className="flex justify-center mt-6 mb-8">
        <motion.div
          animate={phase === 'success' ? { scale: [1, 1.18, 1] } : {}}
          transition={{ duration: 0.4 }}
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{
            background:
              phase === 'success'
                ? 'rgba(34,197,94,0.18)'
                : '#1D4ED820',
          }}
        >
          <ShieldCheck
            size={40}
            style={{ color: phase === 'success' ? '#22C55E' : '#3B82F6' }}
          />
        </motion.div>
      </div>

      {/* Title */}
      <div className="px-5 mb-8">
        <h2 className="text-[#F8FAFC] text-2xl font-bold">Identity Verification</h2>
        <p className="text-[#3B82F6] text-sm font-semibold mt-1">
          Level 2: Biometric / OTP
        </p>
        <p className="text-[#64748B] text-sm mt-4 leading-relaxed">
          Enter the 4-digit code sent to your registered device.
        </p>
      </div>

      {/* OTP inputs */}
      <div className="flex justify-center gap-4 px-6 mb-6">
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={inputRefs[i]}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleInput(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            disabled={phase !== 'input' && phase !== 'error'}
            className="text-center text-2xl font-bold outline-none transition-all duration-200"
            style={{
              width: 58,
              height: 72,
              borderRadius: 14,
              background:
                phase === 'success'
                  ? 'rgba(22,163,74,0.15)'
                  : phase === 'error'
                  ? 'rgba(239,68,68,0.10)'
                  : '#1E293B',
              border: `2px solid ${
                phase === 'success'
                  ? '#22C55E'
                  : phase === 'error'
                  ? '#EF4444'
                  : i === firstEmpty && phase === 'input'
                  ? '#3B82F6'
                  : digit
                  ? '#3B82F6'
                  : '#2D4A6B'
              }`,
              color: '#fff',
              boxShadow:
                i === firstEmpty && phase === 'input'
                  ? '0 0 0 4px rgba(59,130,246,0.15)'
                  : 'none',
            }}
          />
        ))}
      </div>

      {/* Status */}
      <div className="flex flex-col items-center gap-2 mb-6 px-6">
        <AnimatePresence mode="wait">
          {(phase === 'input') && (
            <motion.div key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex items-center justify-between w-full">
              <span className="text-[#4B5563] text-xs">Enter your 4-digit code</span>
              <span className="text-[#4B5563] text-xs">{MAX_ATTEMPTS - attempts} attempt{MAX_ATTEMPTS - attempts !== 1 ? 's' : ''} remaining</span>
            </motion.div>
          )}
          {phase === 'error' && (
            <motion.div key="error" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="flex items-center gap-2">
              <span className="text-[#EF4444] text-sm font-semibold">Incorrect code — try again</span>
            </motion.div>
          )}
          {phase === 'scanning' && (
            <motion.div key="scanning" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border-2 border-[#3B82F6] border-t-transparent animate-spin" />
              <span className="text-[#3B82F6] text-sm font-medium">Verifying identity…</span>
            </motion.div>
          )}
          {phase === 'success' && (
            <motion.div key="success" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#22C55E]" />
              <span className="text-[#22C55E] text-sm font-semibold">Identity confirmed!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Verify button */}
      <div className="px-6">
        <button
          onClick={() => otp.every((v) => v !== '') && validate(otp)}
          disabled={phase !== 'input' || otp.some((v) => v === '')}
          className="w-full text-white text-[16px] font-bold rounded-2xl active:scale-[0.98] transition-transform disabled:opacity-40"
          style={{
            height: 52,
            background: phase === 'error' ? '#EF4444' : '#3B82F6',
            boxShadow: phase === 'error'
              ? '0 4px 20px rgba(239,68,68,0.4)'
              : '0 4px 20px rgba(59,130,246,0.4)',
          }}
        >
          Verify Identity
        </button>
      </div>

      {/* Footer */}
      <p className="text-center mt-5 text-[13px]" style={{ color: '#3B82F6' }}>
        Didn't receive a code?{' '}
        <span className="font-semibold underline cursor-pointer">Resend</span>
      </p>
      <div className="flex items-center justify-center gap-1.5 mt-3">
        <Lock size={12} className="text-[#334155]" />
        <span className="text-[#334155] text-xs">End-to-end encrypted session</span>
      </div>
    </motion.div>
  );
}
