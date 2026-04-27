import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Phone } from 'lucide-react';

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export default function AnomalyAlert({ onVerifyMe, onEmergency, onFailed }) {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  useEffect(() => {
    if (timeLeft <= 0) { onFailed?.(); return; }
    const t = setTimeout(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, onFailed]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="absolute inset-0 z-[1100] flex items-end justify-center pb-6 px-5"
      style={{ background: 'rgba(4,9,20,0.82)', backdropFilter: 'blur(6px)' }}
    >
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', damping: 26, stiffness: 320, delay: 0.05 }}
        className="w-full rounded-3xl overflow-hidden"
        style={{
          background: 'rgba(18, 26, 46, 0.97)',
          border: '1px solid rgba(239,68,68,0.25)',
          boxShadow: '0 -4px 60px rgba(239,68,68,0.15), 0 20px 60px rgba(0,0,0,0.7)',
        }}
      >
        {/* Top accent bar */}
        <div
          className="h-1"
          style={{ background: 'linear-gradient(90deg, #EF4444 0%, #F97316 100%)' }}
        />

        <div className="p-6">
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(239,68,68,0.15)' }}>
              <AlertTriangle size={24} className="text-[#EF4444]" />
            </div>
            <div>
              <p className="text-white font-bold text-[17px]">Anomaly Detected</p>
              <p className="text-[#EF4444] text-xs font-semibold mt-0.5">
                Unusual Path Recorded
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-[#94A3B8] text-sm leading-relaxed mb-4">
            Your GPS route deviates{' '}
            <span className="text-white font-semibold">240 m</span> from the expected
            path near{' '}
            <span className="text-white font-semibold">Lift 17-18</span>. Please confirm
            this was you.
          </p>

          {/* Level 1 — silent notification badge */}
          <div
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 mb-3"
            style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)' }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse flex-shrink-0" />
            <span className="text-[#22C55E] text-[11px] font-semibold">Level 1 — Silent notification sent to guardians</span>
          </div>

          {/* 5-minute countdown */}
          <div className="mb-4">
            <div className="flex justify-between mb-1.5">
              <span className="text-[#4B5563] text-[11px]">Auto-escalate in</span>
              <span className={`text-[11px] font-bold tabular-nums ${
                timeLeft <= 60 ? 'text-[#EF4444]' : 'text-[#F59E0B]'
              }`}>{fmt(timeLeft)}</span>
            </div>
            <div className="w-full h-1 rounded-full bg-[#111E30] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${(timeLeft / 300) * 100}%`,
                  background: timeLeft <= 60 ? '#EF4444' : '#F59E0B',
                }}
              />
            </div>
          </div>

          {/* Escalation ladder */}
          <div className="flex items-center gap-1.5 mb-5">
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: '#22C55E' }}>
                <span className="text-white text-[10px] font-bold">1</span>
              </div>
              <span className="text-[#22C55E] text-[10px] font-semibold">Silent</span>
            </div>
            <div className="flex-1 h-px bg-[#1E3A5F]" />
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: '#3B82F6' }}>
                <span className="text-white text-[10px] font-bold">2</span>
              </div>
              <span className="text-[#3B82F6] text-[10px] font-semibold">OTP</span>
            </div>
            <div className="flex-1 h-px bg-[#1E3A5F]" />
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: '#1E3A5F', border: '1.5px solid #334155' }}>
                <span className="text-[#64748B] text-[10px] font-bold">3</span>
              </div>
              <span className="text-[#4B5563] text-[10px]">Emergency</span>
            </div>
          </div>

          {/* Action buttons */}
          <button
            onClick={onVerifyMe}
            className="w-full flex items-center justify-center gap-2.5 text-white font-bold py-4 rounded-2xl mb-3 active:scale-[0.98] transition-transform"
            style={{
              background: '#16A34A',
              boxShadow: '0 4px 20px rgba(34,197,94,0.3)',
            }}
          >
            <CheckCircle size={18} />
            It's Me (Verify)
          </button>

          <button
            onClick={onEmergency}
            className="w-full flex items-center justify-center gap-2.5 font-semibold py-4 rounded-2xl active:scale-[0.98] transition-transform"
            style={{
              background: 'rgba(239,68,68,0.1)',
              border: '1.5px solid #EF4444',
              color: '#EF4444',
            }}
          >
            <Phone size={18} />
            Emergency (Escalate)
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
