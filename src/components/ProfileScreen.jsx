import { motion } from 'framer-motion';
import {
  MapPin, Shield, Bell, ChevronRight, Star, Clock,
  Phone, UserCheck, AlertTriangle, CheckCircle, Activity,
} from 'lucide-react';

/* ── Shared helpers ─────────────────────────────────────── */
function StatPill({ value, label, accent }) {
  return (
    <div
      className="flex-1 flex flex-col items-center gap-0.5 py-3 rounded-2xl"
      style={{ background: `${accent}10`, border: `1px solid ${accent}28` }}
    >
      <span className="text-white text-lg font-extrabold leading-none">{value}</span>
      <span className="text-[10px] text-center leading-tight" style={{ color: accent + '99' }}>{label}</span>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value, accent }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
             style={{ background: `${accent}18` }}>
          <Icon size={13} style={{ color: accent }} />
        </div>
        <span className="text-[#3B5270] text-sm">{label}</span>
      </div>
      <span className="text-[#94A3B8] text-sm font-semibold">{value}</span>
    </div>
  );
}

/* ── Child Profile ──────────────────────────────────────── */
function ChildProfile() {
  const accent = '#3B82F6';
  return (
    <>
      {/* Avatar */}
      <div className="flex flex-col items-center pt-4 pb-5">
        <div className="relative">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold select-none"
            style={{
              background: 'linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%)',
              boxShadow: '0 0 0 3px #07101E, 0 0 0 5px #3B82F640',
            }}
          >
            A
          </div>
          {/* Online dot */}
          <div
            className="absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-[#07101E]"
            style={{ background: '#22C55E' }}
          />
        </div>
        <h3 className="text-white text-lg font-bold mt-3">Alex Chen</h3>
        <p className="text-[#3B5270] text-sm">alex.chen@student.hkust.hk</p>
        <div
          className="mt-2 px-3 py-1 rounded-full text-[11px] font-semibold"
          style={{ background: 'rgba(34,197,94,0.12)', color: '#22C55E', border: '1px solid rgba(34,197,94,0.25)' }}
        >
          ● Online
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-2.5 px-4">
        <StatPill value="14" label={"Safe\ndays"} accent={accent} />
        <StatPill value="3"  label={"Zones\nvisited"} accent={accent} />
        <StatPill value="1"  label={"Alerts\nthis wk"} accent={accent} />
      </div>

      {/* Info card */}
      <div className="mx-4 mt-3 rounded-2xl px-4 py-3 space-y-3"
           style={{ background: '#111E30', border: '1px solid #1E2F44' }}>
        <InfoRow icon={UserCheck}   label="Student ID"      value="21234567"     accent={accent} />
        <div className="h-px bg-[#0F1E30]" />
        <InfoRow icon={MapPin}      label="Home address"    value="Tseung Kwan O" accent={accent} />
        <div className="h-px bg-[#0F1E30]" />
        <InfoRow icon={Clock}       label="Curfew time"     value="21:00"        accent={accent} />
        <div className="h-px bg-[#0F1E30]" />
        <InfoRow icon={Phone}       label="Guardian"        value="Mr Chen"      accent={accent} />
      </div>

      {/* Safe zones */}
      <div className="mx-4 mt-3 rounded-2xl px-4 py-3"
           style={{ background: '#111E30', border: '1px solid #1E2F44' }}>
        <p className="text-[#E2E8F0] text-sm font-bold mb-3">Registered Safe Zones</p>
        {[
          { name: 'HKUST Campus',   icon: Shield,    color: '#8B5CF6', badge: 'Private'   },
          { name: 'Home',           icon: CheckCircle, color: '#22C55E', badge: 'Safe'    },
          { name: 'Choi Hung MTR',  icon: MapPin,    color: '#3B82F6', badge: 'Monitored' },
        ].map((z) => (
          <div key={z.name} className="flex items-center justify-between py-1.5">
            <div className="flex items-center gap-2.5">
              <z.icon size={14} style={{ color: z.color }} />
              <span className="text-[#94A3B8] text-sm">{z.name}</span>
            </div>
            <span
              className="text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{ background: `${z.color}18`, color: z.color }}
            >{z.badge}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Parent Profile ─────────────────────────────────────── */
function ParentProfile() {
  const accent = '#8B5CF6';
  return (
    <>
      {/* Avatar */}
      <div className="flex flex-col items-center pt-4 pb-5">
        <div className="relative">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold select-none"
            style={{
              background: 'linear-gradient(135deg, #5B21B6 0%, #8B5CF6 100%)',
              boxShadow: '0 0 0 3px #07101E, 0 0 0 5px #8B5CF640',
            }}
          >
            J
          </div>
          <div
            className="absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-[#07101E]"
            style={{ background: '#22C55E' }}
          />
        </div>
        <h3 className="text-white text-lg font-bold mt-3">James Chen</h3>
        <p className="text-[#3B5270] text-sm">j.chen@family.oonie.app</p>
        <div
          className="mt-2 px-3 py-1 rounded-full text-[11px] font-semibold"
          style={{ background: 'rgba(139,92,246,0.12)', color: '#A78BFA', border: '1px solid rgba(139,92,246,0.25)' }}
        >
          ★ Guardian Account
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-2.5 px-4">
        <StatPill value="1"  label={"Children\nmonitored"} accent={accent} />
        <StatPill value="14" label={"Active\ndays"} accent={accent} />
        <StatPill value="82%" label={"Route\naccuracy"} accent={accent} />
      </div>

      {/* Info card */}
      <div className="mx-4 mt-3 rounded-2xl px-4 py-3 space-y-3"
           style={{ background: '#111E30', border: '1px solid #1E2F44' }}>
        <InfoRow icon={Phone}       label="Contact"         value="+852 9XXX XXXX"  accent={accent} />
        <div className="h-px bg-[#0F1E30]" />
        <InfoRow icon={MapPin}      label="Home base"       value="Tseung Kwan O"   accent={accent} />
        <div className="h-px bg-[#0F1E30]" />
        <InfoRow icon={Bell}        label="Alert threshold" value="L2 anomaly"      accent={accent} />
        <div className="h-px bg-[#0F1E30]" />
        <InfoRow icon={Activity}    label="Plan"            value="Family Pro"      accent={accent} />
      </div>

      {/* Linked children */}
      <div className="mx-4 mt-3 rounded-2xl px-4 py-3"
           style={{ background: '#111E30', border: '1px solid #1E2F44' }}>
        <p className="text-[#E2E8F0] text-sm font-bold mb-3">Linked Children</p>
        <div className="space-y-3">
          {[
            { initials: 'A', name: 'Alex Chen',    grad: 'linear-gradient(135deg,#1D4ED8,#3B82F6)', status: '● Active now', statusColor: '#22C55E', badge: 'Safe',   badgeBg: 'rgba(34,197,94,0.12)',  badgeColor: '#22C55E' },
            { initials: 'S', name: 'Sam Chen',     grad: 'linear-gradient(135deg,#0E7490,#06B6D4)', status: '● Active now', statusColor: '#22C55E', badge: 'Safe',   badgeBg: 'rgba(34,197,94,0.12)',  badgeColor: '#22C55E' },
          ].map((child) => (
            <div key={child.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{ background: child.grad }}
                >{child.initials}</div>
                <div>
                  <p className="text-white text-sm font-semibold">{child.name}</p>
                  <p className="text-[11px]" style={{ color: child.statusColor }}>{child.status}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <div
                  className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                  style={{ background: child.badgeBg, color: child.badgeColor }}
                >{child.badge}</div>
                <ChevronRight size={14} className="text-[#1E3A5F]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency contacts */}
      <div className="mx-4 mt-3 rounded-2xl px-4 py-3"
           style={{ background: '#111E30', border: '1px solid #1E2F44' }}>
        <p className="text-[#E2E8F0] text-sm font-bold mb-3">Emergency Contacts</p>
        {[
          { initials: 'M', name: 'Mary Chen (Mom)', phone: '+852 9XXX XXXX' },
          { initials: 'U', name: 'Uncle Bob',        phone: '+852 6XXX XXXX' },
        ].map((c) => (
          <div key={c.name} className="flex items-center justify-between py-1.5">
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: `${accent}20`, color: accent }}
              >{c.initials}</div>
              <div>
                <p className="text-[#94A3B8] text-sm leading-tight">{c.name}</p>
                <p className="text-[#3B5270] text-[11px]">{c.phone}</p>
              </div>
            </div>
            <Phone size={14} style={{ color: accent + '80' }} />
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Exported wrapper ───────────────────────────────────── */
export default function ProfileScreen({ variant = 'parent' }) {
  const isChild  = variant === 'child';
  const accent   = isChild ? '#3B82F6' : '#8B5CF6';
  const label    = isChild ? 'Child View' : 'Guardian View';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.2 }}
      className="absolute inset-0 flex flex-col overflow-hidden"
      style={{ background: '#07101E', zIndex: 800 }}
    >
      {/* Header */}
      <div className="px-5 pt-14 pb-1 flex-shrink-0">
        <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: accent }}>{label}</p>
        <h2 className="text-white text-xl font-bold mt-0.5">Profile</h2>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto pb-28 space-y-3" style={{ scrollbarWidth: 'none' }}>
        {isChild ? <ChildProfile /> : <ParentProfile />}
      </div>
    </motion.div>
  );
}
