import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Send, AlertTriangle, Phone } from 'lucide-react';

const INITIAL_MESSAGES = [
  {
    id: 1,
    from: 'parent',
    text: "Alex, are you ok? Your route looks unusual.",
    time: '18:07',
    read: true,
  },
  {
    id: 2,
    from: 'parent',
    text: 'Please confirm your identity or call me back.',
    time: '18:08',
    read: true,
  },
];

export default function ChatScreen({ onBack, onCallAlex }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput]       = useState('');
  const bottomRef               = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMsg = () => {
    const text = input.trim();
    if (!text) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    setMessages((prev) => [...prev, { id: Date.now(), from: 'parent', text, time, read: false }]);
    setInput('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMsg(); }
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 28, stiffness: 280 }}
      className="absolute inset-0 z-[1300] flex flex-col pointer-events-auto"
      style={{ background: '#0A0E1A' }}
    >
      {/* Header */}
      <div
        className="flex-shrink-0 flex items-center gap-3 px-4 pt-14 pb-3"
        style={{ background: 'rgba(10,14,26,0.97)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
      >
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: '#1E293B' }}
        >
          <ArrowLeft size={16} className="text-[#94A3B8]" />
        </button>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-base flex-shrink-0"
          style={{ background: '#7C3AED', color: '#fff' }}
        >
          A
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white text-[15px] font-bold leading-tight">Alex Chen</p>
          <p className="text-[#EF4444] text-[11px] font-semibold mt-0.5">⚠ No response · 18:09</p>
        </div>
        <button
          onClick={onCallAlex}
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)' }}
        >
          <Phone size={16} className="text-[#EF4444]" />
        </button>
      </div>

      {/* Urgent banner */}
      <div
        className="flex-shrink-0 flex items-center gap-2 px-4 py-2.5"
        style={{ background: 'rgba(239,68,68,0.08)', borderBottom: '1px solid rgba(239,68,68,0.12)' }}
      >
        <AlertTriangle size={13} className="text-[#EF4444] flex-shrink-0" />
        <span className="text-[#EF4444] text-[11px] font-semibold">
          Verification failed — last seen near Lift 17-18
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {/* Date divider */}
        <div className="flex items-center justify-center">
          <span className="text-[#334155] text-[11px]">Today 18:07</span>
        </div>

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.from === 'parent' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className="max-w-[72%] rounded-[18px] px-4 py-3 space-y-1"
              style={{
                borderBottomRightRadius: msg.from === 'parent' ? 4 : 18,
                borderBottomLeftRadius: msg.from !== 'parent' ? 4 : 18,
                background: msg.from === 'parent' ? '#3B82F6' : '#1E293B',
              }}
            >
              <p className="text-white text-[14px] leading-[1.4]">{msg.text}</p>
              <p
                className="text-[10px] text-right"
                style={{ color: msg.from === 'parent' ? 'rgba(255,255,255,0.6)' : '#334155' }}
              >
                {msg.time} {msg.from === 'parent' ? (msg.read ? '✓✓' : '✓') : ''}
              </p>
            </div>
          </div>
        ))}

        {/* No response indicator */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px" style={{ background: 'rgba(239,68,68,0.2)' }} />
          <span className="text-[#EF4444] text-[11px]">No response</span>
          <div className="flex-1 h-px" style={{ background: 'rgba(239,68,68,0.2)' }} />
        </div>

        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div
        className="flex-shrink-0 flex items-center gap-3 px-4 py-3"
        style={{ background: 'rgba(10,14,26,0.98)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
      >
        <input
          type="text"
          placeholder="Message Alex..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          className="flex-1 rounded-full px-4 h-11 text-white text-sm outline-none"
          style={{ background: '#111E30', color: '#fff', border: '1px solid #1C334F' }}
        />
        <button
          onClick={sendMsg}
          disabled={!input.trim()}
          className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-opacity disabled:opacity-40"
          style={{ background: '#3B82F6' }}
        >
          <Send size={17} className="text-white" />
        </button>
      </div>
    </motion.div>
  );
}
