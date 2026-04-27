import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PhoneOff, MicOff, Volume2, Grid3X3, MessageCircle } from 'lucide-react';

function fmt(s) {
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export default function CallingScreen({ onEnd, onMessage }) {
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
        background: 'linear-gradient(180deg, #0D1B3E 0%, #060A12 100%)',
      }}
    >
      {/* Status */}
      <p
        className="mt-[72px] text-[13px] font-semibold"
        style={{ color: 'rgba(255,255,255,0.45)' }}
      >
        Calling...
      </p>

      {/* Avatar */}
      <div
        className="mt-8 w-[120px] h-[120px] rounded-full flex items-center justify-center text-5xl font-bold text-white flex-shrink-0"
        style={{
          background: '#7C3AED',
          boxShadow: '0 0 0 8px rgba(124,58,237,0.15), 0 0 0 16px rgba(124,58,237,0.07)',
        }}
      >
        A
      </div>

      {/* Name */}
      <p className="mt-7 text-white text-[28px] font-bold">Alex Chen</p>
      <p className="mt-1 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
        Mobile · +852 9XXX XXXX
      </p>

      {/* Timer */}
      <p
        className="mt-3 text-[20px] font-light tabular-nums"
        style={{ color: 'rgba(255,255,255,0.6)' }}
      >
        {fmt(elapsed)}
      </p>

      {/* Controls */}
      <div className="mt-auto mb-[140px] flex items-center gap-8 px-8">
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
            icon: <Grid3X3 size={22} className="text-white" />,
            label: 'Keypad',
            active: false,
            onPress: () => {},
          },
          {
            icon: <MessageCircle size={22} className="text-white" />,
            label: 'Message',
            active: false,
            onPress: onMessage,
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
                  ? 'rgba(255,255,255,0.25)'
                  : 'rgba(255,255,255,0.1)',
              }}
            >
              {btn.icon}
            </div>
            <span className="text-[11px]" style={{ color: 'rgba(255,255,255,0.6)' }}>
              {btn.label}
            </span>
          </button>
        ))}
      </div>

      {/* End call */}
      <button
        onClick={onEnd}
        className="absolute bottom-[60px] flex items-center justify-center rounded-full"
        style={{
          width: 80,
          height: 80,
          background: '#EF4444',
          boxShadow: '0 8px 40px rgba(239,68,68,0.5)',
        }}
      >
        <PhoneOff size={32} className="text-white" />
      </button>
    </motion.div>
  );
}
