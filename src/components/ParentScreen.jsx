import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Polyline, CircleMarker, Tooltip } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Phone, MessageCircle, AlertTriangle, ChevronRight, Clock, Shield, ShieldCheck } from 'lucide-react';
import { TIME_SLOTS, HKUST_CENTER } from '../data/routes';
import BottomNav, { PARENT_TABS } from './BottomNav';
import AnalyticsScreen from './AnalyticsScreen';
import SettingsScreen from './SettingsScreen';
import ProfileScreen from './ProfileScreen';

function buildChildren(anomalyActive, privacyZone) {
  return [
    {
      id: 1,
      name: 'Alex',
      initials: 'A',
      slot: anomalyActive ? TIME_SLOTS[4] : TIME_SLOTS[3],
      status: anomalyActive ? 'anomaly' : privacyZone ? 'private' : 'safe',
      lastSeen: anomalyActive ? '18:47' : privacyZone ? '10:00' : '18:30',
      location: anomalyActive
        ? 'Near Choi Hung MTR'
        : privacyZone
        ? 'HKUST Campus (Private Zone)'
        : 'Choi Hung MTR',
      minutesAgo: 4,
    },
    {
      id: 2,
      name: 'Sam',
      initials: 'S',
      slot: TIME_SLOTS[1],
      status: 'safe',
      lastSeen: '12:14',
      location: 'Academic Building',
      minutesAgo: 12,
    },
  ];
}

export default function ParentScreen({ anomalyActive, privacyZone, verificationFailed, onDismissAlert, onOpenChat, onCallAlex, onCallSos }) {
  const [selectedId, setSelectedId]     = useState(1);
  const [bannerDismissed, setBanner]    = useState(false);
  const [parentTab, setParentTab]       = useState('home');

  // Re-show banner whenever a fresh anomaly comes in
  useEffect(() => {
    if (anomalyActive) setBanner(false);
  }, [anomalyActive]);

  const children = buildChildren(anomalyActive, privacyZone);
  const selected  = children.find((c) => c.id === selectedId);
  const slot      = selected.slot;
  const isAnomaly = selected.status === 'anomaly' && !bannerDismissed;
  const isPrivate = selected.status === 'private' && privacyZone;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 flex flex-col overflow-hidden pointer-events-auto"
      style={{ background: '#07101E' }}
    >
      {/* Header */}
      <div className="px-5 pt-14 pb-3 flex items-center justify-between flex-shrink-0">
        <div>
          <p className="text-[#3B82F6] text-[10px] font-bold uppercase tracking-widest">
            Guardian View
          </p>
          <h2 className="text-white text-xl font-bold mt-0.5">Family Safety</h2>
        </div>
        <div className="relative">
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: '#111E30' }}
          >
            <Bell size={17} className="text-[#94A3B8]" />
          </button>
          {isAnomaly && (
            <span
              className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-[#EF4444] rounded-full border-2 border-[#07101E] animate-pulse"
            />
          )}
        </div>
      </div>

      {/* Anomaly banner */}
      <AnimatePresence>
        {isAnomaly && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 mb-2 overflow-hidden flex-shrink-0"
          >
            <div
              className="rounded-2xl p-3 flex items-start gap-3"
              style={{
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.35)',
              }}
            >
              <AlertTriangle size={18} className="text-[#EF4444] shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-bold">Alex hasn't responded</p>
                <p className="text-[#94A3B8] text-xs mt-0.5">
                  Anomaly detected {selected.minutesAgo} min ago · Deviated near Choi Hung MTR.
                </p>
              </div>
              <button
                onClick={() => setBanner(true)}
                className="text-[#4B5563] text-lg leading-none shrink-0 hover:text-white transition-colors"
              >
                ×
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Privacy zone banner */}
      <AnimatePresence>
        {isPrivate && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 mb-2 overflow-hidden flex-shrink-0"
          >
            <div
              className="rounded-2xl p-3 flex items-start gap-3"
              style={{
                background: 'rgba(139,92,246,0.08)',
                border: '1px solid rgba(139,92,246,0.3)',
              }}
            >
              <ShieldCheck size={18} className="text-[#8B5CF6] shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-bold">Alex is in a Private Zone</p>
                <p className="text-[#94A3B8] text-xs mt-0.5">
                  HKUST Campus · GPS paused since 10:00
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {['GPS off', 'Sharing off', 'Alerts off'].map((chip) => (
                    <span
                      key={chip}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        background: 'rgba(139,92,246,0.12)',
                        color: '#A78BFA',
                        border: '1px solid rgba(139,92,246,0.2)',
                      }}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Child selector */}
      <div className="px-4 mb-3 flex gap-2.5 flex-shrink-0">
        {children.map((child) => (
          <button
            key={child.id}
            onClick={() => {
              setSelectedId(child.id);
              setBanner(false);
            }}
            className="flex items-center gap-2.5 flex-1 p-3 rounded-2xl border transition-all duration-200"
            style={{
              background:
                selectedId === child.id ? 'rgba(30,58,95,0.8)' : '#111E30',
              borderColor:
                selectedId === child.id
                  ? child.status === 'private' ? '#8B5CF6' : '#3B82F6'
                  : '#1E2F44',
            }}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
              style={{
                background:
                  child.status === 'anomaly'
                    ? 'rgba(239,68,68,0.18)'
                    : child.status === 'private'
                    ? 'rgba(139,92,246,0.18)'
                    : 'rgba(34,197,94,0.18)',
                color:
                  child.status === 'anomaly'
                    ? '#EF4444'
                    : child.status === 'private'
                    ? '#8B5CF6'
                    : '#22C55E',
              }}
            >
              {child.initials}
            </div>
            <div className="text-left min-w-0">
              <p className="text-white text-sm font-semibold">{child.name}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background:
                      child.status === 'anomaly'
                        ? '#EF4444'
                        : child.status === 'private'
                        ? '#8B5CF6'
                        : '#22C55E',
                  }}
                />
                <span
                  className="text-[11px] font-semibold"
                  style={{
                    color:
                      child.status === 'anomaly'
                        ? '#EF4444'
                        : child.status === 'private'
                        ? '#8B5CF6'
                        : '#22C55E',
                  }}
                >
                  {child.status === 'anomaly' ? '⚠ Alert' : child.status === 'private' ? '🔒 Private' : 'Safe'}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Map or Privacy placeholder — fills remaining space above action buttons */}
      <div className="mx-4 rounded-2xl overflow-hidden flex-1 min-h-0 relative">
        {isPrivate ? (
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-3"
            style={{
              background: '#0A1220',
              border: '1.5px solid rgba(139,92,246,0.2)',
              borderRadius: 16,
            }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(139,92,246,0.1)', border: '1.5px solid rgba(139,92,246,0.25)' }}
            >
              <ShieldCheck size={28} className="text-[#8B5CF6]" />
            </div>
            <p className="text-white text-sm font-bold">Location hidden</p>
            <p className="text-[#4B5563] text-xs text-center px-6">Private Zone active — GPS logging is off</p>
          </div>
        ) : (
          <>
          <div style={{ position: 'absolute', inset: 0, isolation: 'isolate' }}>
          <MapContainer
            key={selected.id}
            center={slot.currentPos}
            zoom={16}
            style={{ width: '100%', height: '100%' }}
            zoomControl={false}
            attributionControl={false}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              maxZoom={19}
            />

            {slot.predictions.map((pred, i) => (
              <Polyline
                key={i}
                positions={pred.path}
                pathOptions={{
                  color:     pred.color,
                  weight:    pred.weight,
                  opacity:   i === 0 ? 0.9 : i === 1 ? 0.55 : 0.3,
                  dashArray: pred.dashArray ?? undefined,
                  lineCap:   'round',
                }}
              />
            ))}

            {/* Accuracy ring */}
            <CircleMarker
              center={slot.currentPos}
              radius={22}
              pathOptions={{
                fillColor:   isAnomaly ? '#EF444418' : '#3B82F618',
                fillOpacity: 1,
                color:       isAnomaly ? '#EF444445' : '#3B82F645',
                weight:      1.5,
              }}
            />
            {/* Core dot */}
            <CircleMarker
              center={slot.currentPos}
              radius={7}
              pathOptions={{
                fillColor:   isAnomaly ? '#EF4444' : '#3B82F6',
                fillOpacity: 1,
                color:       '#fff',
                weight:      2,
              }}
            >
              <Tooltip
                permanent
                direction="top"
                offset={[0, -14]}
                className={isAnomaly ? 'oonie-tooltip-alert' : 'oonie-tooltip'}
              >
                {selected.name} · {slot.currentLabel}
              </Tooltip>
            </CircleMarker>
          </MapContainer>
          </div>

          {/* HUD overlay — last-seen info at bottom of map */}
          <div
            className="absolute bottom-0 left-0 right-0 px-3 pb-3 pt-10"
            style={{
              background: 'linear-gradient(to bottom, transparent 0%, rgba(7,16,30,0.92) 60%)',
              zIndex: 10,
            }}
          >
            {/* Confidence legend */}
            <div className="flex items-center gap-3 mb-2">
              {slot.predictions.map((pred, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div
                    className="w-4 h-px"
                    style={{ borderTop: `2px ${pred.dashArray ? 'dashed' : 'solid'} ${pred.color}` }}
                  />
                  <span className="text-[10px] text-[#374151]">
                    {pred.label.split(' ')[0]} {pred.confidence}%
                  </span>
                </div>
              ))}
            </div>
            {/* Last-seen row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock size={12} className="text-[#4B5563]" />
                <div>
                  <p className="text-white text-xs font-semibold leading-tight">{selected.location}</p>
                  <p className="text-[#4B5563] text-[10px]">Last seen {selected.lastSeen}</p>
                </div>
              </div>
              <ChevronRight size={13} className="text-[#1E3A5F]" />
            </div>
          </div>
          </>
        )}
      </div>

      {/* Action buttons */}
      <div className="px-4 pb-24 pt-3 flex gap-3 flex-shrink-0">
        <button
          onClick={onOpenChat}
          className="flex-1 flex items-center justify-center gap-2 font-semibold py-3.5 rounded-2xl border"
          style={{
            background: 'rgba(59,130,246,0.1)',
            border: '1px solid #1E3A5F',
            color: '#60A5FA',
          }}
        >
          <MessageCircle size={16} />
          Message
        </button>
        <button
          onClick={onCallSos}
          className="flex-1 flex items-center justify-center gap-2 text-white font-bold py-3.5 rounded-2xl"
          style={{
            background: '#EF4444',
            boxShadow: '0 4px 18px rgba(239,68,68,0.35)',
          }}
        >
          <Phone size={16} />
          Call SOS
        </button>
      </div>

      {/* ── Level 3: Verification Failed Full-Screen Alert ── */}
      {verificationFailed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 z-[2000] flex flex-col"
          style={{ background: '#080212' }}
        >
          <div className="h-1.5" style={{ background: 'linear-gradient(90deg, #EF4444, #DC2626)' }} />
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-5">
            <motion.div
              animate={{ scale: [1, 1.07, 1] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(239,68,68,0.12)', border: '2px solid rgba(239,68,68,0.3)' }}
            >
              <AlertTriangle size={44} className="text-[#EF4444]" />
            </motion.div>
            <div>
              <p className="text-[#EF4444] text-xs font-bold uppercase tracking-widest mb-2">Level 3 Alert</p>
              <h2 className="text-white text-2xl font-bold leading-tight">Verification Failed</h2>
              <p className="text-[#EF4444] text-sm font-semibold mt-1">Emergency Protocol Activated</p>
            </div>
            <div
              className="w-full rounded-2xl p-4 space-y-3 text-left"
              style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.18)' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse flex-shrink-0" />
                <span className="text-[#FCA5A5] text-sm">Alex failed identity verification</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F97316] flex-shrink-0" />
                <span className="text-[#FDBA74] text-sm">Emergency contacts being notified</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse flex-shrink-0" />
                <span className="text-[#86EFAC] text-sm">Live location sharing activated</span>
              </div>
            </div>
            <p className="text-[#334155] text-xs">Last known · Near Lift 17-18, HKUST · 18:07</p>
          </div>
          <div className="px-5 pb-10 space-y-3">
            <button
              onClick={onCallAlex}
              className="w-full flex items-center justify-center gap-2.5 text-white font-bold py-4 rounded-2xl"
              style={{ background: '#EF4444', boxShadow: '0 4px 24px rgba(239,68,68,0.4)' }}
            >
              <Phone size={18} />
              Call Alex Now
            </button>
            <button
              onClick={onDismissAlert}
              className="w-full py-3 text-[#4B5563] text-sm font-semibold"
            >
              Dismiss Alert
            </button>
          </div>
        </motion.div>
      )}

      {/* ── Tab overlays (analysis / settings / profile) ── */}
      <AnimatePresence>
        {parentTab === 'analysis' && <AnalyticsScreen key="analysis" />}
        {parentTab === 'settings' && <SettingsScreen  key="settings" accent="#8B5CF6" label="Guardian View" />}
        {parentTab === 'profile'  && <ProfileScreen   key="profile"  variant="parent" />}
      </AnimatePresence>

      {/* ── Floating Bottom Nav ── */}
      <BottomNav tabs={PARENT_TABS} active={parentTab} onChange={setParentTab} />
    </motion.div>
  );
}
