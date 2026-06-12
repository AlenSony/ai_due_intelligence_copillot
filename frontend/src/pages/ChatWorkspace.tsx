import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Upload,
  Link2,
  FileText,
  Zap,
  ChevronLeft,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/* ───────────────────────────────────────────── *
 *  Types
 * ───────────────────────────────────────────── */
interface ChatMessage {
  id: string;
  role: 'user' | 'copilot';
  text: string;
  badges?: string[];
}

/* ───────────────────────────────────────────── *
 *  Theme tokens
 * ───────────────────────────────────────────── */
const T = {
  bg: '#05070A',
  card: '#0F131A',
  border: '#1E2633',
  accent: '#0066FF',
  accentLight: '#3385FF',
  white: '#FFFFFF',
  muted: '#94A3B8',
};

/* ───────────────────────────────────────────── *
 *  Seed conversation
 * ───────────────────────────────────────────── */
const SEED_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    role: 'user',
    text: 'Summarize the key risk factors from Tesla\'s 2025 10-K filing.',
  },
  {
    id: '2',
    role: 'copilot',
    text: 'Based on my analysis of Tesla\'s 2025 Form 10-K, here are the most material risk factors:\n\n1. **Supply-Chain Concentration** — 68% of battery-grade lithium is sourced from two suppliers, creating single-point-of-failure exposure.\n\n2. **Regulatory Headwinds** — The EU Carbon Border Adjustment Mechanism (CBAM) introduces new tariff structures on exported vehicles manufactured outside the bloc.\n\n3. **Deferred Revenue Recognition** — $4.2B in FSD deferred revenue remains contingent on regulatory approval of Level 4 autonomy, introducing significant timing risk.\n\n4. **Litigation Exposure** — 14 active class-action suits related to Autopilot incidents, with aggregate potential liability estimated at $1.8B.',
    badges: ['SYSTEM // RISK_AGENT_READ', 'SYSTEM // SEC_PARSER_10K'],
  },
  {
    id: '3',
    role: 'user',
    text: 'Are there any red-flag clauses in the executive compensation section?',
  },
  {
    id: '4',
    role: 'copilot',
    text: 'Yes — I\'ve flagged two non-standard clauses in the proxy statement (DEF 14A):\n\n🚩 **Accelerated Vesting Trigger** — Section 4.3(b) grants full vesting of all unvested equity awards upon a "change of control," defined broadly to include acquisition of >15% voting power. This is below the standard 30–50% threshold.\n\n🚩 **Golden Parachute Multiplier** — The CEO severance package includes a 4.5x base salary multiplier, significantly above the 2–3x market median for S&P 500 companies.\n\nBoth clauses may indicate entrenchment provisions that could impact acquisition economics.',
    badges: ['SYSTEM // COMP_AGENT', 'SYSTEM // PROXY_PARSER'],
  },
];

/* ───────────────────────────────────────────── *
 *  Sidebar
 * ───────────────────────────────────────────── */
function Sidebar() {
  const [formatTab, setFormatTab] = useState<'sec' | 'pdf'>('sec');
  const [company, setCompany] = useState('Tesla Inc.');
  const [year, setYear] = useState(2025);
  const navigate = useNavigate();

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{
        background: T.card,
        borderRight: `1px solid ${T.border}`,
        display: 'flex',
        flexDirection: 'column',
        padding: 24,
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* ── Top ── */}
      <div>
        {/* Back + Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <button
            onClick={() => navigate('/')}
            style={{
              background: 'transparent',
              border: `1px solid ${T.border}`,
              borderRadius: 6,
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: T.muted,
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = T.accentLight)}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = T.border)}
          >
            <ChevronLeft size={16} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Zap size={16} color={T.accentLight} />
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.15em',
                color: T.accentLight,
                fontFamily: "'Orbitron', sans-serif",
              }}
            >
              COPILOT // CHAT
            </span>
          </div>
        </div>

        {/* Company Field */}
        <label
          style={{
            fontSize: 10,
            color: T.muted,
            fontWeight: 600,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: 8,
          }}
        >
          TARGET COMPANY
        </label>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          style={{
            width: '100%',
            background: T.bg,
            border: `1px solid ${T.border}`,
            borderRadius: 6,
            padding: '10px 14px',
            color: T.white,
            fontSize: 14,
            outline: 'none',
            marginBottom: 20,
            fontFamily: 'inherit',
          }}
        />

        {/* Year Field */}
        <label
          style={{
            fontSize: 10,
            color: T.muted,
            fontWeight: 600,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: 8,
          }}
        >
          FISCAL YEAR
        </label>
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          style={{
            width: '100%',
            background: T.bg,
            border: `1px solid ${T.border}`,
            borderRadius: 6,
            padding: '10px 14px',
            color: T.white,
            fontSize: 14,
            outline: 'none',
            marginBottom: 24,
            fontFamily: 'inherit',
          }}
        />

        {/* Format Selector */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 8,
            marginBottom: 20,
          }}
        >
          {(['sec', 'pdf'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFormatTab(tab)}
              style={{
                background: formatTab === tab ? 'rgba(0,102,255,0.08)' : 'transparent',
                border: `1px solid ${formatTab === tab ? T.accent : T.border}`,
                borderRadius: 6,
                padding: '10px 0',
                color: formatTab === tab ? T.accentLight : T.muted,
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                transition: 'all 0.2s',
                fontFamily: 'inherit',
              }}
            >
              {tab === 'sec' ? <Link2 size={14} /> : <FileText size={14} />}
              {tab === 'sec' ? 'SEC Link' : 'PDF Document'}
            </button>
          ))}
        </div>

        {/* Dynamic Input */}
        <AnimatePresence mode="wait">
          {formatTab === 'sec' ? (
            <motion.input
              key="sec-input"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              type="text"
              placeholder="Paste filing URL..."
              style={{
                width: '100%',
                background: T.bg,
                border: `1px solid ${T.border}`,
                borderRadius: 6,
                padding: '10px 14px',
                color: T.white,
                fontSize: 13,
                outline: 'none',
                fontFamily: 'inherit',
              }}
            />
          ) : (
            <motion.div
              key="pdf-upload"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              style={{
                border: `1px dashed ${T.border}`,
                borderRadius: 6,
                padding: 16,
                textAlign: 'center',
                color: T.muted,
                fontSize: 12,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Upload size={20} />
              <span>Drop PDF here or click to upload</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Bottom: Ingest Button ── */}
      <motion.button
        whileHover={{ boxShadow: `0 0 24px rgba(0,102,255,0.4)` }}
        whileTap={{ scale: 0.97 }}
        style={{
          background: T.accent,
          color: T.white,
          width: '100%',
          padding: 12,
          fontWeight: 600,
          fontSize: 13,
          textTransform: 'uppercase',
          borderRadius: 4,
          border: 'none',
          cursor: 'pointer',
          letterSpacing: '0.06em',
          transition: 'opacity 0.2s',
          fontFamily: "'Orbitron', sans-serif",
        }}
      >
        Ingest &amp; Analyze
      </motion.button>
    </motion.aside>
  );
}

/* ───────────────────────────────────────────── *
 *  Chat Bubble
 * ───────────────────────────────────────────── */
function ChatBubble({ msg, index }: { msg: ChatMessage; index: number }) {
  const isUser = msg.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.08, type: 'spring', stiffness: 200 }}
      style={{
        alignSelf: isUser ? 'flex-end' : 'flex-start',
        maxWidth: isUser ? '70%' : '80%',
      }}
    >
      {/* Badges */}
      {msg.badges && msg.badges.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 6,
            marginBottom: 8,
          }}
        >
          {msg.badges.map((badge) => (
            <span
              key={badge}
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.06em',
                color: T.accentLight,
                background: 'rgba(0,102,255,0.1)',
                border: `1px solid rgba(0,102,255,0.2)`,
                borderRadius: 4,
                padding: '3px 8px',
                fontFamily: "'Orbitron', monospace",
              }}
            >
              {badge}
            </span>
          ))}
        </div>
      )}

      {/* Bubble */}
      <div
        style={{
          background: isUser ? T.border : 'rgba(15, 19, 26, 0.5)',
          border: isUser ? 'none' : `1px solid ${T.border}`,
          color: T.white,
          padding: isUser ? '14px 18px' : 18,
          borderRadius: isUser ? '12px 12px 0 12px' : '12px 12px 12px 0',
          fontSize: 14,
          lineHeight: isUser ? 1.5 : 1.6,
          whiteSpace: 'pre-wrap',
        }}
        dangerouslySetInnerHTML={{
          __html: msg.text
            .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#e2e8f0">$1</strong>')
            .replace(/🚩/g, '<span style="font-size:16px">🚩</span>'),
        }}
      />
    </motion.div>
  );
}

/* ───────────────────────────────────────────── *
 *  Main Chat Panel
 * ───────────────────────────────────────────── */
function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>(SEED_MESSAGES);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), role: 'user', text: trimmed },
    ]);
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';

    // Simulated copilot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'copilot',
          text: 'Processing your query across the multi-agent pipeline. The relevant filing sections have been identified and are being cross-referenced with historical data.',
          badges: ['SYSTEM // QUERY_ROUTER', 'SYSTEM // RAG_RETRIEVER'],
        },
      ]);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const autoResize = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 80) + 'px';
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ── Top Navbar ── */}
      <div
        style={{
          height: 64,
          borderBottom: `1px solid ${T.border}`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 32px',
          justifyContent: 'space-between',
          background: 'rgba(15, 19, 26, 0.8)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ color: T.white, fontSize: 14, fontWeight: 500 }}>
            Tesla Inc. — 2025 Form 10-K RAG Engine
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="status-dot" />
          <span style={{ fontSize: 12, color: T.muted }}>Connected</span>
        </div>
      </div>

      {/* ── Conversation Log ── */}
      <div
        ref={scrollRef}
        className="chat-scroll"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '32px 32px 140px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {messages.map((msg, i) => (
          <ChatBubble key={msg.id} msg={msg} index={i} />
        ))}
      </div>

      {/* ── Bottom Prompt Console ── */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: `linear-gradient(180deg, rgba(5,7,10,0) 0%, ${T.bg} 40%)`,
          padding: '24px 32px 32px 32px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            background: T.card,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            padding: '8px 16px',
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)',
            gap: 12,
          }}
        >
          <textarea
            ref={textareaRef}
            value={input}
            onChange={autoResize}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder="Ask your multi-agent copilot anything regarding financial data metrics..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: T.white,
              fontSize: 14,
              resize: 'none',
              maxHeight: 80,
              lineHeight: 1.5,
              fontFamily: 'inherit',
              padding: '6px 0',
            }}
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleSend}
            style={{
              background: T.accent,
              width: 36,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 6,
              cursor: 'pointer',
              border: 'none',
              flexShrink: 0,
              transition: 'transform 0.1s',
            }}
          >
            <Send size={16} color={T.white} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────── *
 *  Chat Workspace (exported page)
 * ───────────────────────────────────────────── */
export default function ChatWorkspace() {
  return (
    <div className="chat-workspace">
      <Sidebar />
      <ChatPanel />
    </div>
  );
}
