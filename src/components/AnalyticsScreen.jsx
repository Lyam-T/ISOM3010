import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle, CheckCircle, Shield, Clock, MapPin } from 'lucide-react';

const STATS = [
  { value: '2',  label: 'Zones\nvisited',     color: '#22C55E', bg: 'rgba(34,197,94,0.08)',   border: 'rgba(34,197,94,0.18)' },
  { value: '1',  label: 'Alerts\nfired',       color: '#EF4444', bg: 'rgba(239,68,68,0.08)',  border: 'rgba(239,68,68,0.18)' },
  { value: '0',  label: 'False\npositives',    color: '#F59E0B', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.18)' },
  { value: '8h', label: 'Active\ntime',        color: '#60A5FA', bg: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.18)' },
];

// Bar chart: 7 time buckets representing activity density 09:00–19:00
const BARS = [
  { label: '09', height: 24, color: '#1E3A5F', note: null },
  { label: '10', height: 56, color: '#8B5CF6', note: 'PRIV' },
  { label: '12', height: 60, color: '#8B5CF6', note: null },
  { label: '15', height: 52, color: '#8B5CF6', note: null },
  { label: '18', height: 48, color: '#22C55E', note: 'LIVE' },
  { label: '18:45', height: 64, color: '#EF4444', note: '⚠' },
  { label: '19', height: 16, color: '#1E3A5F', note: null },
];

const DEVIATIONS = [
  { day: 'Today',  desc: 'Choi Hung — wrong direction', status: 'alert',    statusLabel: 'Alert' },
  { day: 'Fri',    desc: 'Late arrival home (+22 min)',  status: 'resolved', statusLabel: 'Resolved' },
  { day: 'Wed',    desc: 'Unknown stop near Lift 17-18', status: 'fp',       statusLabel: 'False +' },
  { day: 'Mon',    desc: 'Predicted route matched',      status: 'safe',     statusLabel: 'On route' },
];

const STATUS_COLORS = {
  alert:    { color: '#EF4444', bg: 'rgba(239,68,68,0.1)',   border: 'rgba(239,68,68,0.25)' },
  resolved: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.25)' },
  fp:       { color: '#60A5FA', bg: 'rgba(96,165,250,0.1)',  border: 'rgba(96,165,250,0.25)' },
  safe:     { color: '#22C55E', bg: 'rgba(34,197,94,0.1)',   border: 'rgba(34,197,94,0.25)' },
};

export default function AnalyticsScreen() {
  const maxH = Math.max(...BARS.map((b) => b.height));

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.25 }}
      className="absolute inset-0 flex flex-col overflow-hidden"
      style={{ background: '#07101E', zIndex: 800 }}
    >
      {/* Header */}
      <div className="px-5 pt-14 pb-3 flex-shrink-0">
        <p className="text-[#3B82F6] text-[10px] font-bold uppercase tracking-widest">
          Guardian View
        </p>
        <h2 className="text-white text-xl font-bold mt-0.5">Activity Analytics</h2>
        <p className="text-[#3B5270] text-xs mt-0.5">Today · 27 Apr</p>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 pb-28 space-y-4"
           style={{ scrollbarWidth: 'none' }}>

        {/* Stats grid */}
        <div className="grid grid-cols-4 gap-2.5">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-1 rounded-2xl py-3 px-1"
              style={{ background: s.bg, border: `1px solid ${s.border}` }}
            >
              <span className="font-extrabold text-[22px] leading-none" style={{ color: s.color }}>
                {s.value}
              </span>
              <span className="text-center text-[9px] leading-tight whitespace-pre-line" style={{ color: s.color + 'AA' }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Activity bar chart */}
        <div
          className="rounded-2xl p-4"
          style={{ background: '#111E30', border: '1px solid #1E2F44' }}
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-white text-sm font-bold">Daily Activity</p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                <span className="text-[9px] text-[#3B5270]">Private zone</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-[#EF4444]" />
                <span className="text-[9px] text-[#3B5270]">Alert</span>
              </div>
            </div>
          </div>

          <div className="flex items-end gap-1.5" style={{ height: 72 }}>
            {BARS.map((bar, i) => (
              <div key={i} className="flex flex-col items-center gap-1 flex-1">
                <div className="relative w-full">
                  {bar.note && (
                    <div
                      className="absolute -top-4 left-1/2 -translate-x-1/2 text-[7px] font-bold leading-none"
                      style={{ color: bar.color }}
                    >
                      {bar.note}
                    </div>
                  )}
                  <div
                    className="w-full rounded-t-sm"
                    style={{
                      height: Math.round((bar.height / maxH) * 60),
                      background: bar.color,
                      borderRadius: 3,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1.5 mt-1.5">
            {BARS.map((bar, i) => (
              <div key={i} className="flex-1 text-center">
                <span
                  className="text-[8px]"
                  style={{ color: bar.color === '#EF4444' ? '#EF4444' : '#2D4A6B' }}
                >
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Prediction accuracy */}
        <div
          className="rounded-2xl p-4"
          style={{ background: '#111E30', border: '1px solid #1E2F44' }}
        >
          <p className="text-white text-sm font-bold mb-3">Route Prediction Accuracy</p>
          <div className="flex items-center gap-3">
            {/* Big accuracy number */}
            <div className="flex-shrink-0 flex flex-col items-center">
              <span className="text-[36px] font-extrabold leading-none text-[#22C55E]">82</span>
              <span className="text-[11px] text-[#22C55E] font-semibold">%</span>
            </div>
            <div className="flex-1 space-y-2">
              {[
                { label: 'Matched predictions', pct: 82, color: '#22C55E' },
                { label: 'Minor deviations',    pct: 12, color: '#F59E0B' },
                { label: 'Major deviations',    pct: 6,  color: '#EF4444' },
              ].map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-[10px] text-[#4B5563]">{row.label}</span>
                    <span className="text-[10px] font-semibold" style={{ color: row.color }}>{row.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: '#0F1E30' }}>
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${row.pct}%`, background: row.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Deviation log */}
        <div
          className="rounded-2xl p-4"
          style={{ background: '#111E30', border: '1px solid #1E2F44' }}
        >
          <p className="text-white text-sm font-bold mb-3">Route Deviations — This Week</p>
          <div className="space-y-2.5">
            {DEVIATIONS.map((d, i) => {
              const sc = STATUS_COLORS[d.status];
              return (
                <div key={i} className="flex items-center justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-[#E2E8F0] text-xs font-semibold truncate">{d.desc}</p>
                    <p className="text-[#3B5270] text-[10px]">{d.day}</p>
                  </div>
                  <div
                    className="flex-shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-bold"
                    style={{ background: sc.bg, border: `1px solid ${sc.border}`, color: sc.color }}
                  >
                    {d.statusLabel}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Privacy zone summary */}
        <div
          className="rounded-2xl p-4"
          style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.2)' }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Shield size={14} className="text-[#8B5CF6]" />
            <p className="text-[#A78BFA] text-sm font-bold">Private Zone Summary</p>
          </div>
          <div className="flex gap-4 text-center">
            {[
              { val: '1', label: 'Zone entered' },
              { val: '8h 15m', label: 'GPS paused' },
              { val: 'HKUST', label: 'Location' },
            ].map((item) => (
              <div key={item.label} className="flex-1">
                <p className="text-white text-sm font-extrabold">{item.val}</p>
                <p className="text-[#6B5B8A] text-[9px] mt-0.5">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
