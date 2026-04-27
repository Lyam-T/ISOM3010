import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell, MapPin, Shield, Moon, Smartphone, Wifi, Lock,
  ChevronRight, Volume2, BellOff, Globe, Vibrate,
} from 'lucide-react';

/**
 * Props:
 *   accent  — '#3B82F6' (child) | '#8B5CF6' (parent)
 *   label   — 'Child View' | 'Guardian View'
 */
function Toggle({ on, onChange, accent }) {
  return (
    <button
      onClick={() => onChange(!on)}
      aria-label="toggle"
      className="relative flex-shrink-0 rounded-full overflow-hidden transition-all duration-300"
      style={{ width: 44, height: 24, backgroundColor: on ? accent : '#162035' }}
    >
      <span
        className="absolute top-[3px] left-0 w-[18px] h-[18px] bg-white rounded-full shadow-md transition-transform duration-300"
        style={{ transform: on ? 'translateX(23px)' : 'translateX(3px)' }}
      />
    </button>
  );
}

function RowToggle({ icon: Icon, title, subtitle, value, onChange, accent }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${accent}18` }}
        >
          <Icon size={15} style={{ color: accent }} />
        </div>
        <div>
          <p className="text-[#E2E8F0] text-sm font-semibold leading-tight">{title}</p>
          {subtitle && <p className="text-[#3B5270] text-[11px] mt-0.5">{subtitle}</p>}
        </div>
      </div>
      <Toggle on={value} onChange={onChange} accent={accent} />
    </div>
  );
}

function RowNav({ icon: Icon, title, subtitle, value, accent }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${accent}18` }}
        >
          <Icon size={15} style={{ color: accent }} />
        </div>
        <div>
          <p className="text-[#E2E8F0] text-sm font-semibold leading-tight">{title}</p>
          {subtitle && <p className="text-[#3B5270] text-[11px] mt-0.5">{subtitle}</p>}
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        {value && <span className="text-[11px] text-[#3B5270]">{value}</span>}
        <ChevronRight size={14} className="text-[#1E3A5F]" />
      </div>
    </div>
  );
}

export default function SettingsScreen({ accent = '#8B5CF6', label = 'Guardian View' }) {
  const [notifications, setNotifications]     = useState(true);
  const [soundAlerts,   setSoundAlerts]        = useState(true);
  const [vibration,     setVibration]          = useState(true);
  const [liveTracking,  setLiveTracking]       = useState(true);
  const [privacyMode,   setPrivacyModeState]   = useState(true);
  const [darkMode,      setDarkMode]           = useState(true);
  const [offlineMap,    setOfflineMap]         = useState(false);
  const [biometric,     setBiometric]          = useState(true);

  const section = (title) => (
    <p className="text-[10px] font-bold uppercase tracking-widest mt-1 mb-2" style={{ color: accent + '99' }}>
      {title}
    </p>
  );

  const divider = <div className="h-px bg-[#0F1E30] my-1" />;

  const card = (children) => (
    <div
      className="rounded-2xl px-4 py-3 space-y-3.5"
      style={{ background: '#111E30', border: '1px solid #1E2F44' }}
    >
      {children}
    </div>
  );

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
      <div className="px-5 pt-14 pb-4 flex-shrink-0">
        <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: accent }}>{label}</p>
        <h2 className="text-white text-xl font-bold mt-0.5">Settings</h2>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-4 pb-28 space-y-3" style={{ scrollbarWidth: 'none' }}>

        {section('Notifications')}
        {card(
          <>
            <RowToggle icon={Bell}    title="Push Notifications"  subtitle="Alerts, updates & reminders"   value={notifications} onChange={setNotifications} accent={accent} />
            {divider}
            <RowToggle icon={Volume2} title="Sound Alerts"        subtitle="Play audio on anomaly"         value={soundAlerts}   onChange={setSoundAlerts}   accent={accent} />
            {divider}
            <RowToggle icon={Vibrate} title="Vibration"           subtitle="Haptic feedback on alerts"     value={vibration}     onChange={setVibration}     accent={accent} />
            {divider}
            <RowToggle icon={BellOff} title="Do Not Disturb"      subtitle="Mute non-critical alerts"      value={!notifications && !soundAlerts} onChange={(v) => { setNotifications(!v); setSoundAlerts(!v); }} accent={accent} />
          </>
        )}

        {section('Location & Tracking')}
        {card(
          <>
            <RowToggle icon={MapPin}     title="Live Tracking"       subtitle="Real-time GPS updates"      value={liveTracking} onChange={setLiveTracking} accent={accent} />
            {divider}
            <RowToggle icon={Shield}     title="Privacy Zones"       subtitle="Auto-pause GPS at safe zones" value={privacyMode}  onChange={setPrivacyModeState} accent={accent} />
            {divider}
            <RowToggle icon={Wifi}       title="Offline Maps"        subtitle="Cache maps for low-signal areas" value={offlineMap}   onChange={setOfflineMap}   accent={accent} />
            {divider}
            <RowNav    icon={Globe}      title="Update Interval"     subtitle="How often location refreshes" value="15 sec"        accent={accent} />
          </>
        )}

        {section('Appearance & Security')}
        {card(
          <>
            <RowToggle icon={Moon}       title="Dark Mode"           subtitle="Always-on dark theme"       value={darkMode}    onChange={setDarkMode}    accent={accent} />
            {divider}
            <RowToggle icon={Lock}       title="Biometric Lock"      subtitle="Face ID / fingerprint"      value={biometric}   onChange={setBiometric}   accent={accent} />
            {divider}
            <RowNav    icon={Smartphone} title="App Version"         subtitle="Oonie v1.0.0 (build 42)"                         accent={accent} />
          </>
        )}

        {/* Danger zone */}
        <div
          className="rounded-2xl px-4 py-3"
          style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.15)' }}
        >
          <button className="w-full text-left">
            <p className="text-[#EF4444] text-sm font-semibold">Sign Out</p>
            <p className="text-[#EF444466] text-[11px] mt-0.5">You will need to log in again</p>
          </button>
        </div>

      </div>
    </motion.div>
  );
}
