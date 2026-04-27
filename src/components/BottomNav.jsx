import { Home, Settings, User, BarChart2 } from 'lucide-react';

/**
 * Floating pill bottom navigation bar.
 *
 * Props:
 *   tabs     — array of { key, label, icon }
 *   active   — key of the currently active tab
 *   onChange — (key) => void
 */
export default function BottomNav({ tabs, active, onChange }) {
  return (
    <>
      {/* Gradient fade — blocks content drifting into the nav zone */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: 110,
          zIndex: 1099,
          background: 'linear-gradient(to bottom, transparent 0%, rgba(7,16,30,0.92) 55%, #07101E 100%)',
        }}
      />
      {/* Pill nav */}
      <div
        className="absolute bottom-5 left-4 right-4 z-[1100] flex items-center justify-around"
        style={{
          height: 56,
          borderRadius: 28,
          background: 'rgba(15,25,41,0.98)',
          border: '1px solid rgba(255,255,255,0.07)',
          backdropFilter: 'blur(32px)',
          boxShadow: '0 8px 40px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.5)',
        }}
      >
        {tabs.map(({ key, label, Icon }) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-all duration-200 active:scale-95"
            >
              <Icon
                size={20}
                style={{ color: isActive ? '#8B5CF6' : '#3B5270' }}
              />
              <span
                className="text-[9px] font-semibold leading-none"
                style={{ color: isActive ? '#8B5CF6' : '#3B5270' }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

// Pre-built tab configs
export const CHILD_TABS = [
  { key: 'home',     label: 'Home',     Icon: Home     },
  { key: 'settings', label: 'Settings', Icon: Settings },
  { key: 'profile',  label: 'Profile',  Icon: User     },
];

export const PARENT_TABS = [
  { key: 'home',     label: 'Home',     Icon: Home     },
  { key: 'analysis', label: 'Analysis', Icon: BarChart2 },
  { key: 'settings', label: 'Settings', Icon: Settings },
  { key: 'profile',  label: 'Profile',  Icon: User     },
];
