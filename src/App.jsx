import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import MapScreen from './components/MapScreen';
import AnomalyAlert from './components/AnomalyAlert';
import VerificationScreen from './components/VerificationScreen';
import ParentScreen from './components/ParentScreen';
import ChatScreen from './components/ChatScreen';
import CallingScreen from './components/CallingScreen';
import SosScreen from './components/SosScreen';

export default function App() {
  // 'map' | 'alert' | 'verification'
  const [currentStep, setCurrentStep] = useState('map');
  // 'child' | 'parent'
  const [view, setView] = useState('child');
  const [anomalyData, setAnomalyData] = useState(null);
  const [verificationFailed, setVerificationFailed] = useState(false);
  // parent sub-screens: null | 'chat' | 'calling' | 'sos'
  const [parentScreen, setParentScreen] = useState(null);
  // child emergency SOS (bypasses OTP)
  const [childSos, setChildSos] = useState(false);
  // privacy zone active (child inside a marked private zone)
  const [privacyZone, setPrivacyZone] = useState(false);

  const handleSimulateAnomaly = (data) => {
    setAnomalyData(data);
    setCurrentStep('alert');
  };

  const handleVerifyMe = () => {
    setCurrentStep('verification');
  };

  const handleEmergency = () => {
    // Emergency escalation bypasses OTP — go straight to SOS
    setChildSos(true);
  };

  const handleVerificationFailed = () => {
    setCurrentStep('map');
    setAnomalyData(null);
    setVerificationFailed(true);
    setView('parent');
    setParentScreen(null);
  };

  const handleVerificationComplete = () => {
    setCurrentStep('map');
    setAnomalyData(null);
  };

  // True from the moment the child triggers L1 until they verify successfully
  const anomalyActive = currentStep === 'alert' || currentStep === 'verification' || verificationFailed;

  return (
    <div className="min-h-screen bg-[#060A12] flex flex-col items-center justify-center py-6 px-4 gap-6">

      {/* View toggle */}
      <div className="flex bg-[#111827] rounded-full p-1 gap-1 shadow-xl border border-white/5">
        {[
          { key: 'child', label: 'My View', color: 'bg-[#3B82F6]' },
          { key: 'parent', label: 'Parent View', color: 'bg-[#8B5CF6]' },
        ].map(({ key, label, color }) => (
          <button
            key={key}
            onClick={() => {
              setView(key);
            }}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
              view === key ? `${color} text-white shadow-md` : 'text-[#64748B] hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Phone frame */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{
          width: 390,
          height: 844,
          borderRadius: 44,
          border: '10px solid #111827',
          boxShadow:
            '0 50px 100px rgba(0,0,0,0.9), 0 20px 40px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.06)',
          background: '#0A0E1A',
        }}
      >
        {/* Dynamic island */}
        <div
          className="absolute top-2 left-1/2 -translate-x-1/2 z-[2000] bg-black rounded-full"
          style={{ width: 120, height: 34 }}
        />

        {/* Child layer — always mounted, isolated stacking context */}
        <div className="absolute inset-0 z-[1]">
          <MapScreen
            onSimulateAnomaly={handleSimulateAnomaly}
            alertActive={currentStep === 'alert'}
            privacyZone={privacyZone}
            onPrivacyZoneEntry={setPrivacyZone}
          />
          <AnimatePresence>
            {currentStep === 'alert' && (
              <AnomalyAlert
                key="alert"
                data={anomalyData}
                onVerifyMe={handleVerifyMe}
                onEmergency={handleEmergency}
                onFailed={handleVerificationFailed}
              />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {currentStep === 'verification' && (
              <VerificationScreen
                key="verification"
                onComplete={handleVerificationComplete}
                onBack={() => setCurrentStep('alert')}
                onFailed={handleVerificationFailed}
              />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {childSos && (
              <SosScreen
                key="child-sos"
                onEnd={() => setChildSos(false)}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Parent layer — higher stacking context, sits fully above child */}
        <div className="absolute inset-0 z-[2] pointer-events-none">
          <AnimatePresence>
            {view === 'parent' && (
              <ParentScreen
                key="parent"
                anomalyActive={anomalyActive}
                privacyZone={privacyZone}
                verificationFailed={verificationFailed}
                onDismissAlert={() => { setVerificationFailed(false); setCurrentStep('map'); setAnomalyData(null); }}
                onOpenChat={() => setParentScreen('chat')}
                onCallAlex={() => setParentScreen('calling')}
                onCallSos={() => setParentScreen('sos')}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {view === 'parent' && parentScreen === 'chat' && (
              <ChatScreen
                key="chat"
                onBack={() => setParentScreen(null)}
                onCallAlex={() => setParentScreen('calling')}
              />
            )}
            {view === 'parent' && parentScreen === 'calling' && (
              <CallingScreen
                key="calling"
                onEnd={() => setParentScreen(null)}
                onMessage={() => setParentScreen('chat')}
              />
            )}
            {view === 'parent' && parentScreen === 'sos' && (
              <SosScreen
                key="sos"
                onEnd={() => setParentScreen(null)}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 text-[11px] text-[#4B5563]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-0.5 bg-[#3B82F6] rounded" />
          <span>Highest confidence</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-6" style={{ borderTop: '2px dashed #F59E0B' }} />
          <span>Alternative</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-6" style={{ borderTop: '2px dashed #94A3B8' }} />
          <span>Low confidence</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-6" style={{ borderTop: '2px dashed #EF4444' }} />
          <span>Anomalous</span>
        </div>
      </div>
    </div>
  );
}
