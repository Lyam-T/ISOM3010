import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PhoneOff, MicOff, Volume2, Share2, ShieldAlert } from 'lucide-react';

function fmt(s) {
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export default function SosScreen({ onEnd }) {
  const [elapsed, setElapsed] = useState(0);
  const [muted,   setMuted]   = useState(false);
  const [speaker, setSpeaker] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setElapsed((v) => v + 1), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 28, stiffness: 280 }}
      className="absolute inset-0 z-[3000] flex flex-col items-center pointer-events-auto"
      style={{
        background: 'linear-gradient(180deg, #1A0808 0%, #060206 100%)',
      }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, #EF4444, #DC2626)' }}
      />

      {/* Status label */}
      <p
        className="mt-[72px] text-[11px] font-bold tracking-widest uppercase"
        style={{ color: '#EF4444' }}
      >
        EMERGENCY · SOS
      </p>

      {/* Pulsing avatar */}
      <motion.div
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mt-8 flex-shrink-0"
        style={{
          width: 120,
          height: 120,
          borderRadius: 60,
          border: '2px solid rgba(239,68,68,0.4)',
          background: 'rgba(239,68,68,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 0 14px rgba(239,68,68,0.06)',
        }}
      >
        <div
          className="w-[88px] h-[88px] rounded-full flex items-center justify-center"
          style={{ background: '#991B1B', boxShadow: '0 0 0 3px rgba(239,68,68,0.5)' }}
        >
          <ShieldAlert size={36} className="text-white" />
        </div>
      </motion.div>

      {/* Title */}
      <p className="mt-7 text-white text-[28px] font-extrabold">Emergency SOS</p>
      <p className="mt-1 text-[13px] text-center px-8" style={{ color: 'rgba(255,255,255,0.45)' }}>
        Contacting emergency services &amp; guardians
      </p>

      {/* Timer */}
      <p
        className="mt-3 text-[20px] font-light tabular-nums"
        style={{ color: 'rgba(239,68,68,0.8)' }}
      >
        {fmt(elapsed)}
      </p>

      {/* Info card */}
      <div
        className="mt-5 mx-6 rounded-2xl p-4 space-y-2.5 self-stretch"
        style={{
          background: 'rgba(239,68,68,0.06)',
          border: '1px solid rgba(239,68,68,0.15)',
        }}
      >
        <div className="flex items-center gap-2">
          <span className="text-[#EF4444] text-[11px]">📍</span>
          <span className="text-[#FCA5A5] text-[12px]">
            Last GPS: Near Lift 17-18, HKUST · 18:07
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#F97316] text-[11px]">👥</span>
          <span className="text-[#FDBA74] text-[12px]">
            Notified: Mum, Dad +2 emergency contacts
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-auto mb-[140px] flex items-center gap-10 px-10">
        {[
          {
            icon: <MicOff size={22} className="text-white" />,
            label: 'Mute',
            active: muted,
            onPress: () => setMuted((v) => !v),
          },
          {
            icon: <Volume2 size={22} className="text-white" />,
            label: 'Speaker',
            active: speaker,
            onPress: () => setSpeaker((v) => !v),
          },
          {
            icon: <Share2 size={22} className="text-white" />,
            label: 'Share',
            active: false,
            onPress: () => {},
          },
        ].map((btn) => (
          <button
            key={btn.label}
            onClick={btn.onPress}
            className="flex flex-col items-center gap-2"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center transition-all"
              style={{
                background: btn.active
                  ? 'rgba(255,255,255,0.22)'
                  : 'rgba(255,255,255,0.09)',
              }}
            >
              {btn.icon}
            </div>
            <span className="text-[11px]" style={{ color: 'rgba(255,255,255,0.55)' }}>
              {btn.label}
            </span>
          </button>
        ))}
      </div>

      {/* End call */}
      <button
        onClick={onEnd}
        className="absolute bottom-[60px] flex flex-col items-center justify-center rounded-full gap-1"
        style={{
          width: 100,
          height: 100,
          background: '#EF4444',
          boxShadow: '0 8px 40px rgba(239,68,68,0.6)',
        }}
      >
        <PhoneOff size={30} className="text-white" />
        <span className="text-white text-[10px] font-semibold">End SOS</span>
      </button>
    </motion.div>
  );
}
