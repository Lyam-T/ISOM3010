import { useState, useEffect, useRef, useMemo } from 'react';
import {
  MapContainer,
  TileLayer,
  Polyline,
  CircleMarker,
  Tooltip,
  Marker,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { EyeOff, Eye, ChevronUp, ChevronDown, Zap, PauseCircle, Lock, ShieldCheck, MapPinOff, EyeOff as EyeOffIcon, BellOff, LocateFixed } from 'lucide-react';
import { TIME_SLOTS, HKUST_CENTER, getSlotByValue, getSlotIndex } from '../data/routes';
import BottomNav, { CHILD_TABS } from './BottomNav';
import SettingsScreen from './SettingsScreen';
import ProfileScreen from './ProfileScreen';

// ── Fly-to helper ──────────────────────────────────────────────────────────────
function MapFlyTo({ position }) {
  const map = useMap();
  const prevPos = useRef(null);
  useEffect(() => {
    if (!prevPos.current || prevPos.current.toString() !== position.toString()) {
      map.flyTo(position, 16.8, { duration: 1.1, easeLinearity: 0.3 });
      prevPos.current = position;
    }
  }, [position, map]);
  return null;
}

// ── Animated current-location DivIcon ─────────────────────────────────────────
function makePulseIcon(anomaly) {
  const c    = anomaly ? '#EF4444' : '#3B82F6';
  const bg   = anomaly ? 'rgba(239,68,68,0.10)' : 'rgba(59,130,246,0.10)';
  const ring = anomaly ? 'rgba(239,68,68,0.32)' : 'rgba(59,130,246,0.32)';
  return L.divIcon({
    className: 'pulse-icon',
    html: `
      <div style="position:relative;width:80px;height:80px;transform:translate(-50%,-50%)">
        <div class="pulse-ring-outer" style="
          position:absolute;inset:0;border-radius:50%;
          background:${bg};border:1.5px solid ${ring};
        "></div>
        <div class="pulse-ring-middle" style="
          position:absolute;inset:18px;border-radius:50%;
          background:${anomaly ? 'rgba(239,68,68,0.18)' : 'rgba(59,130,246,0.18)'};
        "></div>
        <div style="
          position:absolute;inset:33px;border-radius:50%;
          background:${c};border:3px solid #fff;
          box-shadow:0 0 18px ${c}99;
        "></div>
      </div>`,
    iconSize:   [80, 80],
    iconAnchor: [40, 40],
  });
}

// ── Main component ─────────────────────────────────────────────────────────────
export default function MapScreen({ onSimulateAnomaly, alertActive, privacyZone, onPrivacyZoneEntry }) {
  const [sliderValue,   setSliderValue]   = useState(0);
  const [snoozeActive,  setSnoozeActive]  = useState(false);
  const [privacyMode,   setPrivacyMode]   = useState(false);
  const [sheetExpanded, setSheetExpanded] = useState(true);
  const [showSnoozeOtp, setShowSnoozeOtp] = useState(false);
  const [snoozeOtp,     setSnoozeOtp]     = useState(['', '', '', '']);
  const [snoozeAttempts, setSnoozeAttempts] = useState(0);
  const [snoozeOtpError, setSnoozeOtpError] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showResumeModal,  setShowResumeModal]  = useState(false);
  const [childTab, setChildTab] = useState('home');
  const snoozeOtpRefs = [useRef(), useRef(), useRef(), useRef()];
  const privacyTriggeredRef = useRef(false);
  const resumeTriggeredRef  = useRef(false);

  const SNOOZE_MAX = 3;
  const SNOOZE_CODE = '1234';

  const anomalyTriggeredRef = useRef(false);

  const handleSnoozeToggle = () => {
    if (snoozeActive) {
      setSnoozeActive(false);
    } else {
      setSnoozeOtp(['', '', '', '']);
      setSnoozeOtpError(false);
      setShowSnoozeOtp(true);
      // auto-focus first input after modal mounts
      setTimeout(() => snoozeOtpRefs[0].current?.focus(), 80);
    }
  };

  const handleSnoozeOtpInput = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...snoozeOtp];
    next[index] = value;
    setSnoozeOtp(next);
    setSnoozeOtpError(false);
    if (value && index < 3) snoozeOtpRefs[index + 1].current?.focus();
    if (next.every((v) => v !== '')) {
      if (next.join('') === SNOOZE_CODE) {
        setTimeout(() => {
          setShowSnoozeOtp(false);
          setSnoozeActive(true);
          setSnoozeAttempts(0);
        }, 350);
      } else {
        const nextAttempts = snoozeAttempts + 1;
        setSnoozeAttempts(nextAttempts);
        if (nextAttempts >= SNOOZE_MAX) {
          setShowSnoozeOtp(false);
        } else {
          setSnoozeOtpError(true);
          setTimeout(() => {
            setSnoozeOtp(['', '', '', '']);
            setSnoozeOtpError(false);
            snoozeOtpRefs[0].current?.focus();
          }, 800);
        }
      }
    }
  };

  const handleSnoozeOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !snoozeOtp[index] && index > 0) {
      snoozeOtpRefs[index - 1].current?.focus();
    }
  };

  const slot      = getSlotByValue(sliderValue);
  const slotIndex = getSlotIndex(sliderValue);

  // Auto-trigger anomaly when slider hits the 18:00 slot
  useEffect(() => {
    if (slotIndex === 4 && !snoozeActive && !anomalyTriggeredRef.current && !alertActive) {
      anomalyTriggeredRef.current = true;
      const t = setTimeout(() => onSimulateAnomaly(TIME_SLOTS[4]), 900);
      return () => clearTimeout(t);
    }
    if (slotIndex < 4) anomalyTriggeredRef.current = false;
  }, [slotIndex, snoozeActive, alertActive, onSimulateAnomaly]);

  // Auto-trigger privacy zone when entering HKUST (slot 1)
  // Auto-exit privacy zone and show logging-resumed banner at slot 2
  useEffect(() => {
    if (slotIndex === 1 && !privacyTriggeredRef.current) {
      privacyTriggeredRef.current = true;
      setShowPrivacyModal(true);
      onPrivacyZoneEntry?.(true);
    }
    if (slotIndex === 2 && !resumeTriggeredRef.current) {
      resumeTriggeredRef.current = true;
      setShowResumeModal(true);
      onPrivacyZoneEntry?.(false); // exit privacy zone
    }
    if (slotIndex === 0) {
      privacyTriggeredRef.current = false;
      resumeTriggeredRef.current  = false;
      onPrivacyZoneEntry?.(false);
    }
  }, [slotIndex, onPrivacyZoneEntry]);

  const pulseIcon = useMemo(() => makePulseIcon(slot.anomaly), [slot.anomaly]);

  const sliderBg = `linear-gradient(to right, #8B5CF6 ${sliderValue}%, #1E3A5F ${sliderValue}%)`;

  // How far through the trail to draw (based on fine slider position within slot)
  const trailPositions = slot.historicalTrail ?? [];
  const expectedPositions = slot.expectedTrail ?? [];

  return (
    <div
      className="relative w-full h-full"
      style={{ cursor: privacyMode ? 'crosshair' : 'default' }}
    >
      {/* ── Leaflet map (isolation: isolate boxes in Leaflet z-indices) ── */}
      <div style={{ position: 'absolute', inset: 0, isolation: 'isolate' }}>
      <MapContainer
        center={HKUST_CENTER}
        zoom={16.5}
        style={{ width: '100%', height: '100%' }}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          maxZoom={19}
        />
        <MapFlyTo position={slot.currentPos} />

        {/* ── History trail — where the user HAS BEEN ── */}
        {trailPositions.length > 1 && (
          <>
            {/* Outer glow pass */}
            <Polyline
              key={`trail-glow-${slotIndex}`}
              positions={trailPositions}
              pathOptions={{
                color:     slot.anomaly ? '#EF444440' : '#3B82F630',
                weight:    10,
                opacity:   1,
                lineCap:   'round',
                lineJoin:  'round',
              }}
            />
            {/* Main trail */}
            <Polyline
              key={`trail-main-${slotIndex}`}
              positions={trailPositions}
              pathOptions={{
                color:     slot.anomaly ? '#F97316' : '#60A5FA',
                weight:    3,
                opacity:   0.75,
                lineCap:   'round',
                lineJoin:  'round',
              }}
            />
          </>
        )}

        {/* ── Expected path (anomaly only) — where user SHOULD have gone ── */}
        {slot.anomaly && expectedPositions.length > 1 && (
          <Polyline
            key="expected-trail"
            positions={expectedPositions}
            pathOptions={{
              color:     '#22C55E',
              weight:    2,
              opacity:   0.45,
              dashArray: '8 6',
              lineCap:   'round',
            }}
          />
        )}

        {/* ── Deviation point marker (anomaly only) ── */}
        {slot.anomaly && slot.deviationPoint && (
          <CircleMarker
            center={slot.deviationPoint}
            radius={7}
            pathOptions={{
              fillColor:   '#F97316',
              fillOpacity: 0.9,
              color:       '#fff',
              weight:      2,
            }}
          >
            <Tooltip permanent direction="right" offset={[10,0]} className="oonie-tooltip-alert">
              ⚠ Deviated here
            </Tooltip>
          </CircleMarker>
        )}

        {/* ── Breadcrumb waypoints (visited places) ── */}
        {(slot.breadcrumbs ?? []).map((crumb, i) => (
          <CircleMarker
            key={`crumb-${slotIndex}-${i}`}
            center={crumb.pos}
            radius={5}
            pathOptions={{
              fillColor:   '#60A5FA',
              fillOpacity: 0.5,
              color:       '#3B82F6',
              weight:      1.5,
              opacity:     0.6,
            }}
          >
            <Tooltip direction="top" offset={[0,-8]} className="oonie-tooltip">
              {crumb.label} · {crumb.time}
            </Tooltip>
          </CircleMarker>
        ))}

        {/* ── Prediction paths (where user might go NEXT) ── */}
        {slot.predictions.map((pred, i) => (
          <Polyline
            key={`pred-${slotIndex}-${i}`}
            positions={pred.path}
            pathOptions={{
              color:     pred.color,
              weight:    pred.weight,
              opacity:   i === 0 ? 0.88 : i === 1 ? 0.55 : 0.28,
              dashArray: pred.dashArray ?? undefined,
              lineCap:   'round',
              lineJoin:  'round',
            }}
          />
        ))}

        {/* ── Prediction destination dots ── */}
        {slot.predictions.map((pred, i) => (
          <CircleMarker
            key={`dest-${slotIndex}-${i}`}
            center={pred.dest}
            radius={i === 0 ? 8 : i === 1 ? 6 : 5}
            pathOptions={{
              fillColor:   pred.color,
              fillOpacity: i === 0 ? 0.95 : i === 1 ? 0.55 : 0.3,
              color:       pred.color,
              weight:      i === 0 ? 2.5 : 1.5,
              opacity:     i === 0 ? 1 : 0.5,
            }}
          >
            <Tooltip
              permanent
              direction={i === 1 ? 'left' : 'right'}
              offset={[10, 0]}
              className={pred.color === '#EF4444' ? 'oonie-tooltip-alert' : 'oonie-tooltip'}
            >
              {pred.label} · {pred.confidence}%
            </Tooltip>
          </CircleMarker>
        ))}

        {/* ── Current position ── */}
        <Marker position={slot.currentPos} icon={pulseIcon}>
          <Tooltip
            permanent
            direction="top"
            offset={[0, -44]}
            className={slot.anomaly ? 'oonie-tooltip-alert' : 'oonie-tooltip'}
          >
            {slot.currentLabel}
          </Tooltip>
        </Marker>
      </MapContainer>
      </div>{/* end isolation wrapper */}

      {/* ── Status bar ── */}
      <div
        className="absolute top-0 left-0 right-0 z-[1000] flex items-center justify-between px-5"
        style={{
          height: 44,
          paddingTop: 10,
          background: 'linear-gradient(to bottom, rgba(7,16,30,0.96) 0%, transparent 100%)',
        }}
      >
        <span className="text-white text-[13px] font-semibold">{slot.time}</span>
        <span className="text-white/50 text-[11px] font-semibold tracking-widest uppercase">
          Oonie
        </span>
        {privacyZone ? (
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={11} className="text-[#8B5CF6]" />
            <span className="text-[#8B5CF6] text-[10px] font-bold">PRIV</span>
          </div>
        ) : snoozeActive ? (
          <div className="flex items-center gap-1.5">
            <PauseCircle size={11} className="text-[#F59E0B]" />
            <span className="text-[#F59E0B] text-[10px] font-bold">PAUSED</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
            <span className="text-[#22C55E] text-[10px] font-bold">LIVE</span>
          </div>
        )}
      </div>

      {/* ── Privacy zone map overlay (subtle purple tint on map) ── */}
      {privacyZone && (
        <div
          className="absolute inset-0 z-[500] pointer-events-none"
          style={{ background: 'rgba(139,92,246,0.04)' }}
        />
      )}

      {/* ── Snooze grey-out overlay ── */}
      {snoozeActive && (
        <div
          className="absolute inset-0 z-[950] flex flex-col items-center justify-center gap-2"
          style={{ background: 'rgba(7,16,30,0.72)', backdropFilter: 'blur(2px)' }}
        >
          <PauseCircle size={36} className="text-[#F59E0B] opacity-70" />
          <span className="text-[#F59E0B] text-xs font-bold tracking-widest uppercase mt-1">
            Tracking Paused
          </span>
          <span className="text-[#3B4F6A] text-[11px]">Expect Disruption Mode Active</span>
        </div>
      )}

      {/* ── Privacy Zone entry modal ── */}
      <AnimatePresence>
        {showPrivacyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[1200] flex items-end pb-24 px-5"
            style={{ background: 'rgba(4,9,20,0.78)', backdropFilter: 'blur(6px)' }}
          >
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320, delay: 0.05 }}
              className="w-full rounded-3xl overflow-hidden"
              style={{
                background: '#0F1929',
                border: '1px solid rgba(139,92,246,0.3)',
                boxShadow: '0 16px 60px rgba(0,0,0,0.7)',
              }}
            >
              {/* Top section */}
              <div
                className="flex flex-col items-center gap-3.5 px-6 pt-7 pb-5"
                style={{ background: 'rgba(139,92,246,0.04)' }}
              >
                <div
                  className="w-[72px] h-[72px] rounded-full flex items-center justify-center"
                  style={{
                    background: 'rgba(139,92,246,0.12)',
                    border: '1.5px solid rgba(139,92,246,0.35)',
                  }}
                >
                  <ShieldCheck size={32} className="text-[#8B5CF6]" />
                </div>
                <p className="text-white text-[20px] font-extrabold text-center leading-snug">
                  Private Zone Entered
                </p>
                <div
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full"
                  style={{
                    background: 'rgba(139,92,246,0.12)',
                    border: '1px solid rgba(139,92,246,0.25)',
                  }}
                >
                  <span className="text-[#A78BFA] text-[12px] font-semibold">📍 HKUST Campus</span>
                </div>
                <p className="text-center text-[13px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
                  This zone is marked Private. All GPS logging, route tracking and sharing have been automatically paused.
                </p>
              </div>

              <div className="h-px" style={{ background: 'rgba(255,255,255,0.04)' }} />

              {/* Feature list */}
              <div className="px-6 py-4 space-y-3">
                {[
                  { icon: <MapPinOff size={16} className="text-[#8B5CF6] flex-shrink-0" />, label: 'GPS logging paused' },
                  { icon: <EyeOffIcon size={16} className="text-[#8B5CF6] flex-shrink-0" />, label: 'Route sharing disabled' },
                  { icon: <BellOff size={16} className="text-[#8B5CF6] flex-shrink-0" />, label: 'Anomaly alerts suppressed' },
                ].map((f) => (
                  <div key={f.label} className="flex items-center gap-3">
                    {f.icon}
                    <span className="text-[13px] font-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>{f.label}</span>
                  </div>
                ))}
              </div>

              <div className="h-px" style={{ background: 'rgba(255,255,255,0.04)' }} />

              {/* CTA */}
              <div className="px-5 pt-4 pb-6">
                <button
                  onClick={() => setShowPrivacyModal(false)}
                  className="w-full h-[52px] rounded-2xl text-white font-bold text-[15px]"
                  style={{
                    background: '#8B5CF6',
                    boxShadow: '0 8px 24px rgba(139,92,246,0.4)',
                  }}
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── GPS Logging Resumed modal ── */}
      <AnimatePresence>
        {showResumeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[1200] flex items-end pb-24 px-5"
            style={{ background: 'rgba(4,9,20,0.72)', backdropFilter: 'blur(6px)' }}
          >
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320, delay: 0.05 }}
              className="w-full rounded-3xl overflow-hidden"
              style={{
                background: '#0F1929',
                border: '1px solid rgba(34,197,94,0.25)',
                boxShadow: '0 16px 60px rgba(0,0,0,0.7)',
              }}
            >
              {/* Top */}
              <div
                className="flex flex-col items-center gap-3.5 px-6 pt-7 pb-5"
                style={{ background: 'rgba(34,197,94,0.03)' }}
              >
                <div
                  className="w-[72px] h-[72px] rounded-full flex items-center justify-center"
                  style={{
                    background: 'rgba(34,197,94,0.1)',
                    border: '1.5px solid rgba(34,197,94,0.3)',
                  }}
                >
                  <LocateFixed size={30} className="text-[#22C55E]" />
                </div>
                <p className="text-white text-[20px] font-extrabold text-center leading-snug">
                  GPS Tracking Resumed
                </p>
                <div
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full"
                  style={{
                    background: 'rgba(34,197,94,0.1)',
                    border: '1px solid rgba(34,197,94,0.2)',
                  }}
                >
                  <span className="text-[#4ADE80] text-[12px] font-semibold">
                    Left HKUST Campus · 18:15
                  </span>
                </div>
                <p className="text-center text-[13px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
                  You've left the private zone. Location logging, route sharing and anomaly detection are now active again.
                </p>
              </div>

              <div className="h-px" style={{ background: 'rgba(255,255,255,0.04)' }} />

              {/* CTA */}
              <div className="px-5 pt-4 pb-6">
                <button
                  onClick={() => setShowResumeModal(false)}
                  className="w-full h-[52px] rounded-2xl text-white font-bold text-[15px]"
                  style={{
                    background: '#16A34A',
                    boxShadow: '0 8px 24px rgba(34,197,94,0.3)',
                  }}
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Bottom Sheet — only on Home tab ── */}
      {childTab === 'home' && (
      <div
        className="absolute left-0 right-0 z-[1000]"
        style={{ bottom: sheetExpanded ? 0 : 76 }}
      >
        <div
          className="rounded-t-3xl border-t border-white/[0.05]"
          style={{
            background: 'rgba(7,16,30,0.97)',
            backdropFilter: 'blur(32px)',
            boxShadow: '0 -8px 40px rgba(0,0,0,0.65)',
          }}
        >
          {/* Handle + summary row */}
          <button
            className="w-full flex flex-col items-center pt-2.5 pb-1"
            onClick={() => setSheetExpanded((v) => !v)}
          >
            <div className="w-10 h-1 rounded-full bg-[#1C334F] mb-3" />
            <div className="flex w-full items-center justify-between px-5 pb-2">
              <div className="text-left">
                <p className={`text-[15px] font-bold leading-snug ${slot.anomaly ? 'text-[#EF4444]' : 'text-white'}`}>
                  {slot.heading}
                </p>
                <p className="text-[#4B6080] text-xs mt-0.5">
                  {slot.time} · {slot.predictions[0].label}{' '}
                  <span className="text-[#60A5FA]">({slot.predictions[0].confidence}%)</span>
                </p>
              </div>
              {sheetExpanded
                ? <ChevronDown size={16} className="text-[#2D4A6B]" />
                : <ChevronUp   size={16} className="text-[#2D4A6B]" />}
            </div>
          </button>

          {sheetExpanded && (
            <div className="px-5 pb-28 space-y-4">

              {/* Snooze toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#E2E8F0] text-sm font-semibold">
                    {snoozeActive ? 'Expect Disruption Active' : 'Snooze Alerts'}
                  </p>
                  <p className="text-[11px] mt-0.5" style={{ color: snoozeActive ? '#F59E0B' : '#3B5270' }}>
                    {snoozeActive ? '⏸ Tracking paused · tap to resume' : 'Pause detection · requires OTP'}
                  </p>
                </div>
                <button
                  onClick={handleSnoozeToggle}
                  aria-label="toggle snooze"
                  className="relative flex-shrink-0 rounded-full overflow-hidden transition-all duration-300"
                  style={{
                    width: 48,
                    height: 26,
                    backgroundColor: snoozeActive ? '#F59E0B' : '#162035',
                  }}
                >
                  <span
                    className="absolute top-[3px] left-0 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300"
                    style={{ transform: snoozeActive ? 'translateX(25px)' : 'translateX(3px)' }}
                  />
                </button>
              </div>

              <div className="h-px bg-[#0F1E30]" />

              {/* ── Time-Travel slider ── */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[#E2E8F0] text-sm font-semibold">Route Playback</p>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      slot.anomaly
                        ? 'bg-[#EF444418] text-[#EF4444]'
                        : 'bg-[#1D4ED820] text-[#60A5FA]'
                    }`}
                  >
                    {slot.time}
                  </span>
                </div>

                {/* Mini history timeline above slider */}
                <div className="flex items-center gap-1.5 mb-3">
                  {TIME_SLOTS.map((s, i) => (
                    <div key={s.time} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full h-1 rounded-full transition-colors duration-300"
                        style={{
                          background:
                            i < slotIndex
                              ? '#3B82F6'
                              : i === slotIndex
                              ? s.anomaly ? '#EF4444' : '#8B5CF6'
                              : '#0F1E30',
                        }}
                      />
                      <span
                        className="text-[9px] font-semibold transition-colors"
                        style={{
                          color:
                            i === slotIndex
                              ? s.anomaly ? '#EF4444' : '#8B5CF6'
                              : i < slotIndex ? '#3B4F6A' : '#1E2F44',
                        }}
                      >
                        {s.time}
                      </span>
                    </div>
                  ))}
                </div>

                <input
                  type="range"
                  min={0}
                  max={99}
                  value={sliderValue}
                  onChange={(e) => setSliderValue(Number(e.target.value))}
                  className="w-full"
                  style={{ background: sliderBg }}
                />

                {/* Breadcrumb summary */}
                {slot.breadcrumbs && slot.breadcrumbs.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {slot.breadcrumbs.slice(-4).map((crumb, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1 rounded-full px-2 py-0.5"
                        style={{ background: '#0F1E30', border: '1px solid #1C334F' }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] opacity-60" />
                        <span className="text-[9px] text-[#3B5270] font-medium">
                          {crumb.label}
                        </span>
                        <span className="text-[9px] text-[#1C334F]">{crumb.time}</span>
                      </div>
                    ))}
                    {slotIndex === 4 && (
                      <div
                        className="flex items-center gap-1 rounded-full px-2 py-0.5"
                        style={{
                          background: 'rgba(239,68,68,0.08)',
                          border: '1px solid rgba(239,68,68,0.3)',
                        }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-pulse" />
                        <span className="text-[9px] text-[#EF4444] font-semibold">⚠ Deviated</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="h-px bg-[#0F1E30]" />

            </div>
          )}
        </div>
      </div>
      )}{/* end bottom sheet home-only guard */}

      {/* ── Snooze OTP confirmation modal ── */}
      {showSnoozeOtp && (
        <div
          className="absolute inset-0 z-[1050] flex items-end"
          style={{ background: 'rgba(4,9,20,0.78)', backdropFilter: 'blur(6px)' }}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="w-full rounded-t-3xl px-6 pb-10 pt-5"
            style={{ background: '#0F1C2E', border: '1px solid rgba(139,92,246,0.3)' }}
          >
            <div className="w-10 h-1 rounded-full bg-[#1C334F] mx-auto mb-5" />
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(245,158,11,0.12)' }}
              >
                <PauseCircle size={20} className="text-[#F59E0B]" />
              </div>
              <div>
                <p className="text-white text-[16px] font-bold">Confirm Snooze</p>
                <p className="text-[#64748B] text-xs mt-0.5">Enter OTP to enable Expect Disruption mode</p>
              </div>
            </div>
            <div className="flex justify-center gap-3.5 my-5">
              {snoozeOtp.map((digit, i) => (
                <input
                  key={i}
                  ref={snoozeOtpRefs[i]}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleSnoozeOtpInput(i, e.target.value)}
                  onKeyDown={(e) => handleSnoozeOtpKeyDown(i, e)}
                  className="text-center text-2xl font-bold outline-none transition-all"
                  style={{
                    width: 58, height: 64, borderRadius: 14,
                    background: snoozeOtpError ? 'rgba(239,68,68,0.10)' : digit ? '#1E293B' : '#0A1628',
                    border: `2px solid ${snoozeOtpError ? '#EF4444' : digit ? '#8B5CF6' : '#1C334F'}`,
                    color: '#fff',
                  }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center gap-1.5">
                <Lock size={11} className="text-[#1C334F]" />
                <span className="text-[#1C334F] text-xs">Code: 1234</span>
              </div>
              {snoozeOtpError
                ? <span className="text-[#EF4444] text-xs font-semibold">Incorrect · {SNOOZE_MAX - snoozeAttempts} left</span>
                : <span className="text-[#4B5563] text-xs">{SNOOZE_MAX - snoozeAttempts} attempt{SNOOZE_MAX - snoozeAttempts !== 1 ? 's' : ''} remaining</span>
              }
            </div>
            <button
              onClick={() => setShowSnoozeOtp(false)}
              className="w-full py-3 text-[#4B5563] text-sm font-semibold"
            >
              Cancel
            </button>
          </motion.div>
        </div>
      )}

      {/* ── Settings / Profile overlays ── */}
      <AnimatePresence>
        {childTab === 'settings' && <SettingsScreen key="settings" accent="#3B82F6" label="Child View" />}
        {childTab === 'profile'  && <ProfileScreen  key="profile"  variant="child" />}
      </AnimatePresence>

      {/* ── Floating Bottom Nav ── */}
      <BottomNav tabs={CHILD_TABS} active={childTab} onChange={setChildTab} />
    </div>
  );
}
