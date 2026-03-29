"use client";

import { useEffect, useRef, useReducer, useState, useMemo, useCallback } from 'react';
import { useVapiLive } from "../hooks/useVapiLive";
import { motion, AnimatePresence, motionValue, useSpring, useTransform } from "framer-motion";
import { ChevronDown, Terminal, Maximize2, Minimize2, LayoutGrid, Search, X, Download, ArrowDown } from "lucide-react";
import { classifyCallerFromResponse } from "../lib/classifyCaller";

type LogEvent = { id: string; timestamp: string; label: string; value?: string };
type TranscriptMessage = { role: string; text: string; receivedAt: number };

type State = {
  voiceState: 'idle' | 'connecting' | 'listening' | 'speaking' | 'ended';
  expandedCardId: string | null;
  activeFilter: string;
  searchQuery: string;
  consoleLogs: LogEvent[];
  isConsoleOpen: boolean;
  isSidebarOpenMobile: boolean;
  highlightedCardId: string | null;
  isScrolledUp: boolean;
  callDuration: number;
  lastCallDuration: number | null;
  hasStartedOnce: boolean;
  callerType: 'friend' | 'recruiter' | 'manager' | 'unknown' | null;
  personaSet: boolean;
  identificationAttempted: boolean;
};

const PROJECTS = [
  {
    id: 'sush-V1',
    title: 'sush-V1',
    category: 'Voice AI',
    language: 'JavaScript',
    pinned: true,
    updated: 'today',
    description: "Real-time AI voice digital twin. Anyone can have a live spoken conversation with an AI that speaks and thinks as me — built using Vapi, Gemini 2.0, and ElevenLabs.",
    stack: ['Next.js 16', 'Vapi.ai', 'Gemini 2.0 Flash', 'ElevenLabs', 'Deepgram Nova-2', 'Tailwind v4'],
    github: 'https://github.com/shettysushanth933/sush-V1',
  },
  {
    id: 'PrepWise',
    title: 'PrepWise',
    category: 'Voice AI',
    language: 'TypeScript',
    pinned: true,
    updated: 'Sep 2025',
    description: "AI mock interview platform with real-time voice calls and automated structured feedback. Full product loop — auth, voice, AI, database, and feedback.",
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Vapi.ai', 'Gemini', 'Firebase Auth', 'Firestore'],
    github: 'https://github.com/shettysushanth933/prepwise',
  },
  {
    id: 'Stock Advisor',
    title: 'Stock Advisor',
    category: 'AI / LLM',
    language: 'Python',
    pinned: true,
    updated: 'Aug 2025',
    description: "Full-stack AI financial analysis tool. Smart Money + Momentum stock screening with real-time news sentiment, fundamental analysis, and AI-generated reports.",
    stack: ['Python', 'LangChain', 'LangGraph', 'Together AI', 'yfinance', 'Streamlit', 'Plotly'],
    github: 'https://github.com/shettysushanth933/stock-advisor',
  },
  {
    id: 'TE_langchain',
    title: 'SkillBridgeAI- ATS Scanner',
    category: 'AI / LLM',
    language: 'Python',
    pinned: true,
    updated: 'Aug 2025',
    description: "Resume vs job description analyzer. PDF resume read visually by Gemini's vision — 5 analysis tabs including skill gap tiers, ATS match, and course recommendations.",
    stack: ['Python', 'Gemini 1.5 Flash', 'Streamlit', 'pdf2image', 'Pillow'],
    github: 'https://github.com/shettysushanth933/TE_langchain',
  },
  {
    id: 'EstimateEstate',
    title: 'EstimateEstate',
    category: 'ML / pred.',
    language: 'Jupyter NB',
    pinned: true,
    updated: 'Aug 2025',
    description: "ML-powered property valuation tool. Input property details and get an instant scikit-learn prediction. Modern Streamlit UI with light/dark theme support.",
    stack: ['Python', 'scikit-learn', 'Streamlit', 'Pandas', 'Joblib', 'Jupyter Notebook'],
    github: 'https://github.com/shettysushanth933/EstimateEstate',
  },
  {
    id: 'SkillbridgeAI_collab',
    title: 'SkillbridgeAI (collab)',
    category: 'AI / LLM',
    language: 'JavaScript',
    pinned: true,
    updated: 'Aug 2025',
    description: "Collaborative JavaScript version of SkillBridge co-built with teammate soham4204. AI-powered resume and job fit analysis in a web-first interface.",
    stack: ['JavaScript', 'AI-powered', 'Web'],
    github: 'https://github.com/soham4204/SkillbridgeAI',
  },
  {
    id: 'EstimateEstate-Mumbai',
    title: 'EstimateEstate-Mumbai',
    category: 'ML / pred.',
    language: 'Python',
    pinned: false,
    updated: 'Oct 2025',
    description: "Mumbai-localized variant of EstimateEstate trained on city-specific real estate data. Domain specificity over model complexity — built because I live here.",
    stack: ['Python', 'scikit-learn', 'Pandas', 'Mumbai dataset'],
    github: 'https://github.com/shettysushanth933/EstimateEstate-Mumbai',
  },
  {
    id: 'aqi-map-visualizer',
    title: 'aqi-map-visualizer',
    category: 'Data viz',
    language: 'JavaScript',
    pinned: false,
    updated: 'last week',
    description: "Interactive map visualizing Air Quality Index data geographically across locations. See pollution levels spatially, not just as a table.",
    stack: ['JavaScript', 'Leaflet', 'AQI API', 'Maps'],
    github: 'https://github.com/shettysushanth933/aqi-map-visualizer',
  },
  {
    id: 'network-log-analysis',
    title: 'network-log-analysis',
    category: 'ML / pred.',
    language: 'Python',
    pinned: false,
    updated: 'Oct 2025',
    description: "Python tool for parsing and analyzing network traffic logs to detect anomalies and visualize patterns. Cybersecurity and monitoring use case.",
    stack: ['Python', 'Pandas', 'data parsing'],
    github: 'https://github.com/shettysushanth933/network-log-analysis',
  },
  {
    id: 'my-netflix-dashboard',
    title: 'my-netflix-dashboard',
    category: 'Data viz',
    language: 'No language',
    pinned: false,
    updated: 'Oct 2025',
    description: "Personal data dashboard analyzing Netflix viewing history — genre trends, binge patterns, and watch habit visualization.",
    stack: ['Data visualization', 'Netflix data'],
    github: 'https://github.com/shettysushanth933/my-netflix-dashboard',
  },
  {
    id: 'route-finder',
    title: 'route-finder',
    category: 'Algorithms',
    language: 'Python',
    pinned: false,
    updated: 'Aug 2025',
    description: "Python pathfinding application computing optimal routes using Dijkstra and A* algorithms. Demonstrates core CS fundamentals applied to real routing.",
    stack: ['Python', 'Dijkstra', 'A*', 'BFS'],
    github: 'https://github.com/shettysushanth933/route-finder',
  },
  {
    id: 'interactive-mapping-dashboard',
    title: 'interactive-mapping-dashboard',
    category: 'Data viz',
    language: 'Python',
    pinned: false,
    updated: 'Aug 2025',
    description: "Python geospatial data dashboard with interactive layers, clickable map elements, and geographic data aggregation and filtering.",
    stack: ['Python', 'Folium', 'Dash', 'Plotly', 'Geospatial APIs'],
    github: 'https://github.com/shettysushanth933/interactive-mapping-dashboard',
  },
  {
    id: 'smart-lighting',
    title: 'smart-lighting',
    category: 'IoT',
    language: 'Python',
    pinned: false,
    updated: 'Aug 2025',
    description: "Python IoT automation for smart lighting control — sensor-triggered or schedule-based LED and smart bulb management.",
    stack: ['Python', 'IoT', 'Raspberry Pi', 'automation'],
    github: 'https://github.com/shettysushanth933/smart-lighting',
  },
  {
    id: 'weather-agent',
    title: 'weather-agent',
    category: 'AI / LLM',
    language: 'Python',
    pinned: false,
    updated: 'Aug 2025',
    description: "Python AI agent that answers natural language weather queries via tool-calling. The LLM decides which tools to call, fetches live data, and reasons over the result.",
    stack: ['Python', 'LangChain', 'Weather API', 'AI Agent'],
    github: 'https://github.com/shettysushanth933/weather-agent',
  }
];

const CATEGORY_COLORS: Record<string, { color: string, border: string }> = {
  'AI / LLM': { color: '#a78bfa', border: 'rgba(167,139,250,0.2)' },
  'ML / pred.': { color: '#fb923c', border: 'rgba(251,146,60,0.2)' },
  'Voice AI': { color: '#34d399', border: 'rgba(52,211,153,0.2)' },
  'Data viz': { color: '#60a5fa', border: 'rgba(96,165,250,0.2)' },
  'Web / app': { color: '#f472b6', border: 'rgba(244,114,182,0.2)' },
  'IoT': { color: '#fbbf24', border: 'rgba(251,191,36,0.2)' },
  'Academic': { color: '#9ca3af', border: 'rgba(156,163,175,0.2)' },
  'Algorithms': { color: '#67e8f9', border: 'rgba(103,232,249,0.2)' }
};

const LANG_COLORS: Record<string, string> = {
  'Python': '#3572A5',
  'TypeScript': '#3178c6',
  'JavaScript': '#f1e05a',
  'Jupyter NB': '#DA5B0B',
  'No language': '#444444',
};

const FILTERS = ['All', 'AI / LLM', 'Voice AI', 'ML', 'Data viz', 'Web', 'Other'];

const ProjectCard = ({ proj, state, dispatch }: { proj: typeof PROJECTS[0], state: State, dispatch: any }) => {
  const isExpanded = state.expandedCardId === proj.id;
  const isHighlighted = state.highlightedCardId === proj.id;
  const langColor = LANG_COLORS[proj.language] || LANG_COLORS['No language'];

  const x = motionValue(0);
  const y = motionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layout
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onClick={() => dispatch({ type: 'TOGGLE_CARD', payload: proj.id })}
      animate={{
        borderColor: isHighlighted ? 'rgba(0,255,136,0.45)' : (isExpanded ? 'rgba(0,255,136,0.2)' : 'rgba(255,255,255,0.05)'),
        backgroundColor: isHighlighted ? 'rgba(0,255,136,0.04)' : (isExpanded ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.02)'),
      }}
      transition={{ duration: 0.15 }}
      className="cursor-pointer rounded-lg border overflow-hidden perspective-1000"
    >
      <div className="p-3 flex items-center gap-3 relative" style={{ transform: "translateZ(20px)" }}>
        {proj.pinned && (
          <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#00ff88] shadow-[0_0_4px_#00ff88]" />
        )}
        <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: langColor }} />
        <div className="text-[12px] font-medium text-[#e0e0e0] truncate flex-1 leading-tight">{proj.title}</div>
        <span className="font-mono text-[10px] text-[#333] shrink-0 mr-1">{proj.updated}</span>
        <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} className="text-[#444] shrink-0">
          <ChevronDown size={12} />
        </motion.div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-3 pb-3 overflow-hidden"
            style={{ transform: "translateZ(10px)" }}
          >
            <div className="pt-2 border-t border-white/5 flex flex-col gap-3">
              <p className="text-[11px] text-[#888] leading-relaxed">{proj.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {proj.stack.slice(0, 4).map(tech => (
                  <span key={tech} className="text-[9px] font-mono text-[#00ff88]/80 px-1.5 py-0.5 rounded bg-[#00ff88]/5 border border-[#00ff88]/10">
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-mono text-[#555] hover:text-[#00ff88] transition-colors inline-block"
                onClick={(e) => e.stopPropagation()}
              >
                View Source →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Orb = ({ state, isConnected, isSpeaking, isUserSpeaking, handleToggle, label }: { state: State, isConnected: boolean, isSpeaking: boolean, isUserSpeaking: boolean, handleToggle: () => void, label: string }) => {
  const orbX = motionValue(0);
  const orbY = motionValue(0);

  const orbXSpring = useSpring(orbX, { stiffness: 200, damping: 20 });
  const orbYSpring = useSpring(orbY, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    // Magnetic pull: move max 15px
    orbX.set(distanceX * 0.15);
    orbY.set(distanceY * 0.15);
  };

  const handleMouseLeave = () => {
    orbX.set(0);
    orbY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center p-20" // Extra padding for magnetic area
    >
      {/* Ripple Rings - LIVE & BREATHING */}
      <AnimatePresence>
        {(isConnected || isUserSpeaking) && [1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{
              scale: [0.8, 2.8],
              opacity: [0, 0.4, 0],
              borderWidth: ["1px", "0px"]
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "circOut"
            }}
            className="absolute w-32 h-32 rounded-full border border-[#00ff88]/30 shadow-[0_0_15px_rgba(0,255,136,0.1)]"
          />
        ))}
      </AnimatePresence>

      <motion.button
        onClick={handleToggle}
        style={{ x: orbXSpring, y: orbYSpring }}
        className="relative flex items-center justify-center cursor-pointer group z-10"
      >
        <motion.div
          initial={false}
          animate={{
            scale: state.voiceState === 'idle' ? [1.0, 1.03, 1.0] : (isUserSpeaking ? 1.08 : 1.0),
            borderColor: isConnected ? 'rgba(0,255,136,0.4)' : 'rgba(255,255,255,0.1)',
          }}
          transition={state.voiceState === 'idle' ? { repeat: Infinity, duration: 4, ease: "easeInOut" } : { duration: 0.3 }}
          style={{
            boxShadow: state.voiceState === 'idle' ? '0 0 0 1px rgba(0,255,136,0.08)' : (isUserSpeaking ? '0 0 50px rgba(0, 255, 136, 0.2)' : 'none')
          }}
          className="w-32 h-32 rounded-full flex items-center justify-center bg-[#121214] border active:scale-95 transition-transform"
        >
          <AnimatePresence mode="wait">
            {isSpeaking && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 rounded-full border-t border-l border-[#00ff88] animate-spin duration-[1000ms]"
              />
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className={`z-10 text-[11px] font-medium tracking-[0.05em] text-center px-4 leading-snug ${isSpeaking ? 'text-[#00ff88]' :
                  (isUserSpeaking ? 'text-[#f0f0f0]' :
                    (state.voiceState === 'connecting' ? 'text-[#888]' : 'text-[#555]'))
                }`}
            >
              {label}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.button>
    </div>
  );
};

type Action =
  | { type: 'SET_VOICE_STATE'; payload: State['voiceState'] }
  | { type: 'TOGGLE_CARD'; payload: string }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'ADD_LOG'; payload: Omit<LogEvent, 'id' | 'timestamp'> }
  | { type: 'TOGGLE_CONSOLE' }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SET_HIGHLIGHT'; payload: string | null }
  | { type: 'SET_SCROLLED_UP'; payload: boolean }
  | { type: 'TICK_DURATION' }
  | { type: 'SET_DURATION'; payload: { current: number, last: number | null } }
  | { type: 'MARK_STARTED' }
  | { type: 'SET_CALLER_TYPE'; payload: State['callerType'] }
  | { type: 'SET_PERSONA_APPLIED' }
  | { type: 'SET_IDENTIFICATION_ATTEMPTED' }
  | { type: 'RESET_PERSONA' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_VOICE_STATE':
      return { ...state, voiceState: action.payload };
    case 'TOGGLE_CARD':
      return { ...state, expandedCardId: state.expandedCardId === action.payload ? null : action.payload };
    case 'SET_FILTER':
      return { ...state, activeFilter: action.payload, expandedCardId: null };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload, expandedCardId: null };
    case 'ADD_LOG': {
      const now = new Date();
      const h = now.getHours().toString().padStart(2, '0');
      const m = now.getMinutes().toString().padStart(2, '0');
      const s = now.getSeconds().toString().padStart(2, '0');
      const newLog = { ...action.payload, id: Math.random().toString(), timestamp: `[${h}:${m}:${s}]` };
      const logs = [...state.consoleLogs, newLog];
      if (logs.length > 50) logs.shift();
      return { ...state, consoleLogs: logs };
    }
    case 'TOGGLE_CONSOLE':
      return { ...state, isConsoleOpen: !state.isConsoleOpen };
    case 'TOGGLE_SIDEBAR':
      return { ...state, isSidebarOpenMobile: !state.isSidebarOpenMobile };
    case 'SET_HIGHLIGHT':
      return { ...state, highlightedCardId: action.payload };
    case 'SET_SCROLLED_UP':
      return { ...state, isScrolledUp: action.payload };
    case 'TICK_DURATION':
      return { ...state, callDuration: state.callDuration + 1 };
    case 'SET_DURATION':
      return { ...state, callDuration: action.payload.current, lastCallDuration: action.payload.last };
    case 'MARK_STARTED':
      return { ...state, hasStartedOnce: true };
    case 'SET_CALLER_TYPE':
      return { ...state, callerType: action.payload };
    case 'SET_PERSONA_APPLIED':
      return { ...state, personaSet: true };
    case 'SET_IDENTIFICATION_ATTEMPTED':
      return { ...state, identificationAttempted: true };
    case 'RESET_PERSONA':
      return { ...state, callerType: null, personaSet: false, identificationAttempted: false };
    default:
      return state;
  }
}

export default function Home() {
  const { start, stop, isConnected, isSpeaking, volumeLevel, transcripts: vapiTranscripts, setSystemPrompt } = useVapiLive();
  const [state, dispatch] = useReducer(reducer, {
    voiceState: 'idle',
    expandedCardId: null,
    activeFilter: 'All',
    searchQuery: '',
    consoleLogs: [],
    isConsoleOpen: false,
    isSidebarOpenMobile: false,
    highlightedCardId: null,
    isScrolledUp: false,
    callDuration: 0,
    lastCallDuration: null,
    hasStartedOnce: false,
    callerType: null,
    personaSet: false,
    identificationAttempted: false
  });

  const [transcripts, setTranscripts] = useState<TranscriptMessage[]>([]);
  const transcriptContainerRef = useRef<HTMLDivElement>(null);
  const consoleContainerRef = useRef<HTMLDivElement>(null);
  const autoScrollEnabled = useRef(true);

  const prevConnectedRef = useRef(false);
  const prevSpeakingRef = useRef(false);
  const prevTranscriptsLengthRef = useRef(0);
  const initializedRef = useRef(false);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const [showHint, setShowHint] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!state.hasStartedOnce && !isConnected) setShowHint(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, [state.hasStartedOnce, isConnected]);
 
  const handleStartCall = useCallback(async () => {
    dispatch({ type: 'SET_VOICE_STATE', payload: 'connecting' });
    try {
      await start();
    } catch (e) {
      dispatch({ type: 'SET_VOICE_STATE', payload: 'idle' });
    }
  }, [start]);

  // Keyboard shortcut: Spacebar to toggle call
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') return;
        e.preventDefault();
        if (isConnected) stop(); else handleStartCall();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isConnected, stop, handleStartCall]);

  // Sync transcripts with receivedAt timestamps
  useEffect(() => {
    if (vapiTranscripts.length > transcripts.length) {
      const newMessages = vapiTranscripts.slice(transcripts.length).map(m => ({
        ...m,
        receivedAt: Date.now()
      }));
      setTranscripts(prev => [...prev, ...newMessages]);

      newMessages.forEach(msg => {
        if (
          isConnected &&
          !state.identificationAttempted &&
          msg.role === 'user' &&
          msg.text.trim().length > 0
        ) {
          dispatch({ type: 'SET_IDENTIFICATION_ATTEMPTED' });

          const callerType = classifyCallerFromResponse(msg.text);
          dispatch({ type: 'SET_CALLER_TYPE', payload: callerType });

          fetch('/api/set-persona', {
            method: 'POST', // Changed from default map to fetch
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ callerType }),
          })
            .then(res => res.json())
            .then(({ systemPrompt }) => {
              if (typeof setSystemPrompt === 'function' && systemPrompt) {
                setSystemPrompt(systemPrompt);
              }
              dispatch({ type: 'SET_PERSONA_APPLIED' });
              dispatch({ type: 'ADD_LOG', payload: { label: `Caller identified: ${callerType}` } });
              dispatch({ type: 'ADD_LOG', payload: { label: `Persona switched: ${callerType === 'friend' ? 'Casual mode' : (callerType === 'recruiter' ? 'Interview mode' : 'Professional mode')}` } });
            })
            .catch(err => console.error('Persona injection failed:', err));
        }
      });

      // Scan for project mentions to highlight sidebar
      const latest = newMessages[newMessages.length - 1];
      if (latest.role === 'assistant') {
        const text = latest.text.toLowerCase();
        const keywords = [
          { id: 'prepwise', key: 'prepwise' },
          { id: 'Stock Advisor', key: 'stock advisor' },
          { id: 'EstimateEstate', key: 'estimateestate' },
          { id: 'SkillbridgeAI_collab', key: 'skillbridge' },
          { id: 'sush-V1', key: 'sush-v1' },
          { id: 'weather-agent', key: 'weather agent' },
          { id: 'aqi-map-visualizer', key: 'aqi' },
          { id: 'route-finder', key: 'route finder' },
          { id: 'smart-lighting', key: 'smart lighting' },
          { id: 'my-netflix-dashboard', key: 'netflix' },
          { id: 'network-log-analysis', key: 'network log' },
          { id: 'interactive-mapping-dashboard', key: 'interactive mapping' }
        ];
        const match = keywords.find(k => text.includes(k.key));
        if (match) {
          dispatch({ type: 'SET_HIGHLIGHT', payload: match.id });
          setTimeout(() => dispatch({ type: 'SET_HIGHLIGHT', payload: null }), 2000);
        }
      }
    }
  }, [vapiTranscripts, transcripts.length]);

  // Scroll logic
  const handleTranscriptScroll = () => {
    if (!transcriptContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = transcriptContainerRef.current;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 30;
    autoScrollEnabled.current = isAtBottom;
    dispatch({ type: 'SET_SCROLLED_UP', payload: !isAtBottom });
  };

  useEffect(() => {
    if (autoScrollEnabled.current && transcriptContainerRef.current) {
      transcriptContainerRef.current.scrollTop = transcriptContainerRef.current.scrollHeight;
    }
  }, [transcripts]);

  // Call Duration Timer
  useEffect(() => {
    if (isConnected) {
      dispatch({ type: 'SET_DURATION', payload: { current: 0, last: null } });
      timerIntervalRef.current = setInterval(() => {
        dispatch({ type: 'TICK_DURATION' });
      }, 1000);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
        const final = state.callDuration;
        dispatch({ type: 'SET_DURATION', payload: { current: final, last: final } });
        setTimeout(() => {
          dispatch({ type: 'SET_DURATION', payload: { current: 0, last: null } });
        }, 2500);
      }
    }
    return () => { if (timerIntervalRef.current) clearInterval(timerIntervalRef.current); };
  }, [isConnected]);

  // Page Title Update
  useEffect(() => {
    let title = "sush-V1";
    if (isConnected) {
      if (state.voiceState === 'connecting') title = "Connecting... — sush-V1";
      else if (isSpeaking) title = "● Speaking — sush-V1";
      else title = "● Listening — sush-V1";
    }
    document.title = title;
    return () => { document.title = "sush-V1"; };
  }, [isConnected, state.voiceState, isSpeaking]);

  // Log Initialization
  useEffect(() => {
    if (!initializedRef.current) {
      dispatch({ type: 'ADD_LOG', payload: { label: 'Vapi client initialized' } });
      initializedRef.current = true;
    }
  }, []);

  // Voice State updates + Logs
  useEffect(() => {
    const newState: State['voiceState'] = isConnected ? (isSpeaking ? 'speaking' : 'listening') : (state.voiceState === 'connecting' ? 'connecting' : 'idle');

    // Ended state logic:
    if (!isConnected && prevConnectedRef.current) {
      dispatch({ type: 'SET_VOICE_STATE', payload: 'ended' });
      dispatch({ type: 'ADD_LOG', payload: { label: 'Call ended' } });
      dispatch({ type: 'RESET_PERSONA' });
      setTimeout(() => dispatch({ type: 'SET_VOICE_STATE', payload: 'idle' }), 2000);
    } else {
      dispatch({ type: 'SET_VOICE_STATE', payload: newState });
    }

    if (isConnected && !prevConnectedRef.current) {
      dispatch({ type: 'ADD_LOG', payload: { label: 'Call started' } });
      dispatch({ type: 'MARK_STARTED' });
    }

    prevConnectedRef.current = isConnected;
  }, [isConnected, isSpeaking]);

  // Filter & Search Logic
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(proj => {
      const matchesFilter = state.activeFilter === 'All' ||
        (state.activeFilter === 'ML' && proj.category === 'ML / pred.') ||
        (state.activeFilter === 'Web' && proj.category === 'Web / app') ||
        (state.activeFilter === 'Other' && !['AI / LLM', 'Voice AI', 'ML / pred.', 'Data viz', 'Web / app'].includes(proj.category)) ||
        proj.category === state.activeFilter;

      const q = state.searchQuery.toLowerCase();
      const matchesSearch = proj.title.toLowerCase().includes(q) || proj.description.toLowerCase().includes(q);

      return matchesFilter && matchesSearch;
    }).sort((a, b) => (a.pinned === b.pinned ? 0 : a.pinned ? -1 : 1));
  }, [state.activeFilter, state.searchQuery]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const exportTranscript = () => {
    if (transcripts.length === 0) return;
    const h = "─────────────────────────────\n";
    const header = `${h}sush-V1 — Conversation Transcript\nDate: ${new Date().toISOString()}\nDuration: ${formatTime(state.lastCallDuration || 0)}\n${h}\n\n`;
    const body = transcripts.map(m => {
      const time = new Date(m.receivedAt).toLocaleTimeString([], { hour12: false });
      return `[${time}] ${m.role === 'user' ? 'YOU' : 'SUSHANTH'}: ${m.text}`;
    }).join('\n');

    const blob = new Blob([header + body], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sush-v1-transcript-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const callLabel = useMemo(() => {
    if (state.voiceState === 'connecting') return "Connecting...";
    if (state.voiceState === 'listening') return "Listening";
    if (state.voiceState === 'speaking') return "Sushanth is speaking";
    if (state.voiceState === 'ended') return "Call ended";
    return "Click to speak";
  }, [state.voiceState, isConnected]);

  const visualizerStatus = useMemo(() => {
    if (state.voiceState === 'connecting') return "Connecting...";
    if (state.voiceState === 'listening') return "Listening...";
    if (state.voiceState === 'speaking') return "Speaking...";
    if (state.voiceState === 'ended') return "Call ended";
    return "Ready";
  }, [state.voiceState]);

  const isUserSpeaking = isConnected && !isSpeaking && volumeLevel > 0.02;

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="flex flex-col md:flex-row h-screen w-screen bg-[#0a0a0b] text-[#f0f0f0] overflow-hidden relative"
    >

      {/* MESH BACKGROUND - LIVING & DYNAMIC */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* STATIC HIGHER-VISIBILITY CORNER GLOWS */}
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-[#00ff88]/15 blur-[160px] rounded-full opacity-60" />
        <div className="absolute -bottom-60 -right-60 w-[800px] h-[800px] bg-[#00ff88]/10 blur-[180px] rounded-full opacity-50" />

        {/* DYNAMIC MESH LAYERS */}
        <motion.div
          animate={{
            x: [0, 40, -40, 0],
            y: [0, -40, 40, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#00ff88]/5 blur-[120px] rounded-full"
        />
        <motion.div
          animate={{
            x: [0, -50, 50, 0],
            y: [0, 50, -50, 0],
            scale: [1, 1.1, 1.2, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-[#00ff88]/3 blur-[140px] rounded-full"
        />
        <motion.div
          animate={{
            x: [0, 30, -30, 0],
            y: [0, 30, -30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-[#00ff88]/2 blur-[100px] rounded-full"
        />

        {/* CURSOR GLOW - REDUCED SIZE */}
        <motion.div
          className="absolute w-[250px] h-[250px] bg-[#00ff88]/5 blur-[80px] rounded-full"
          animate={{
            x: mousePos.x - 125,
            y: mousePos.y - 125,
          }}
          transition={{ type: 'spring', damping: 35, stiffness: 200, mass: 0.5 }}
        />
      </div>

      {/* SIDEBAR */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-[320px] bg-[#0d0d0d]/80 backdrop-blur-xl border-r border-white/5 
        transition-transform duration-300 transform md:relative md:translate-x-0
        ${state.isSidebarOpenMobile ? 'translate-x-0' : '-translate-x-full'}
        flex flex-col h-full
      `}>
        <div className="p-6 border-b border-white/5 flex flex-col gap-1">
          <div className="flex items-center gap-2 mb-1">
            <LayoutGrid size={14} className="text-[#00ff88]" />
            <span className="font-medium text-[11px] tracking-[0.12em] text-[#f0f0f0] uppercase">Projects</span>
          </div>
          <span className="text-[12px] text-[#444] font-mono">14 repositories curated</span>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-white/5">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#333] group-focus-within:text-[#555] transition-colors" size={14} />
            <input
              type="text"
              placeholder="// search projects..."
              value={state.searchQuery}
              onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
              className="w-full h-8 bg-white/[0.03] border border-white/[0.07] rounded-md px-10 font-mono text-[12px] text-[#aaa] placeholder-[#333] focus:border-white/[0.15] outline-none transition-all"
            />
            {state.searchQuery && (
              <button
                onClick={() => dispatch({ type: 'SET_SEARCH', payload: '' })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#444] hover:text-[#aaa] transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills */}
        <div className="px-4 py-3 flex flex-wrap gap-1.5 border-b border-white/5">
          {FILTERS.map(f => {
            const active = state.activeFilter === f;
            return (
              <button
                key={f}
                onClick={() => dispatch({ type: 'SET_FILTER', payload: f })}
                className={`px-2.5 py-1 rounded-full text-[10px] font-medium transition-colors ${active
                    ? 'bg-[#00ff88]/10 border border-[#00ff88]/30 text-[#00ff88]'
                    : 'bg-transparent border border-white/5 text-[#555] hover:text-[#888]'
                  }`}
              >
                {f}
              </button>
            )
          })}
        </div>

        {/* Project List */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.05, delayChildren: 0.2 }
            }
          }}
          initial="hidden"
          animate="show"
          className="flex-1 overflow-y-auto scrollbar-hide p-4 space-y-2"
        >
          {filteredProjects.length === 0 ? (
            <div className="h-20 flex items-center justify-center font-mono text-[12px] text-[#333]">
              { "// no projects match" }
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredProjects.map(proj => (
                <ProjectCard key={proj.id} proj={proj} state={state} dispatch={dispatch} />
              ))}
            </AnimatePresence>
          )}
        </motion.div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 h-full overflow-y-auto relative z-10 flex flex-col items-center pb-20 scrollbar-hide">

        {/* Mobile Header */}
        <div className="md:hidden w-full p-4 flex justify-between items-center border-b border-white/5 bg-[#0a0a0b]/80 backdrop-blur-md sticky top-0 z-50">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#666]">sush-V1</div>
          <button onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })} className="p-2 text-[#00ff88]">
            <LayoutGrid size={20} />
          </button>
        </div>

        {/* HERO */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="pt-16 pb-2 flex flex-col items-center text-center px-6"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-[52px] font-light tracking-[-0.02em] text-[#f0f0f0] mb-2 leading-none"
          >
            Sushanth Shetty
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-[15px] text-[#666] mb-1 font-normal"
          >
            Full-Stack Developer & AI/ML Engineer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-[13px] text-[#444] font-normal"
          >
            Speak to my AI twin. It answers as me.
          </motion.p>
        </motion.section>

        {/* TIMER */}
        <div className="h-8 flex items-center justify-center mb-6">
          <AnimatePresence>
            {(isConnected || state.lastCallDuration !== null) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-mono text-[13px] text-[#444]"
              >
                {formatTime(state.callDuration || state.lastCallDuration || 0)}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* PERSONA MODE BADGE */}
        <div className="h-8 flex items-center justify-center mb-6">
          <AnimatePresence>
            {state.personaSet && state.callerType && isConnected && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.3 }}
                className="font-mono text-[11px] rounded-full px-[10px] py-[3px] flex items-center gap-2"
                style={{
                  backgroundColor: state.callerType === 'friend' ? 'rgba(251, 146, 60, 0.1)' : (state.callerType === 'recruiter' ? 'rgba(52, 211, 153, 0.1)' : 'rgba(96, 165, 250, 0.1)'),
                  borderWidth: '1px',
                  borderStyle: 'solid',
                  borderColor: state.callerType === 'friend' ? 'rgba(251, 146, 60, 0.25)' : (state.callerType === 'recruiter' ? 'rgba(52, 211, 153, 0.25)' : 'rgba(96, 165, 250, 0.25)'),
                  color: state.callerType === 'friend' ? '#fb923c' : (state.callerType === 'recruiter' ? '#34d399' : '#60a5fa')
                }}
              >
                <div className="w-[5px] h-[5px] rounded-full" style={{ backgroundColor: state.callerType === 'friend' ? '#fb923c' : (state.callerType === 'recruiter' ? '#34d399' : '#60a5fa') }} />
                {state.callerType === 'friend' ? "Casual mode" : (state.callerType === 'recruiter' ? "Interview mode" : "Professional mode")}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* VISUALIZER & ORB */}
        <section className="flex flex-col items-center w-full mb-16 relative">
          <div className="flex flex-col items-center gap-10">
            {/* Bars */}
            <div className="flex justify-center items-end gap-1.5 h-16 w-32">
              {Array.from({ length: 7 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 rounded-sm"
                  animate={{
                    backgroundColor: isSpeaking ? '#00ff88' : (isUserSpeaking ? '#ffffff' : '#ffffff'),
                    opacity: isSpeaking ? 1.0 : (isUserSpeaking ? 0.55 : 0.15),
                    height: isConnected
                      ? (isSpeaking
                        ? ["8px", "64px", "8px"]
                        : (isUserSpeaking ? `${Math.max(8, volumeLevel * 80)}px` : ["8px", "16px", "8px"]))
                      : ["8px", "16px", "8px"]
                  }}
                  transition={{
                    backgroundColor: { duration: 0.2 },
                    height: isConnected && !isSpeaking ? { duration: 0.1 } : { repeat: Infinity, duration: isSpeaking ? 0.8 : 2, delay: i * (isSpeaking ? 0.1 : 0.15) }
                  }}
                />
              ))}
            </div>

            {/* Orb with Ripple & Magnetic */}
            <div className="flex flex-col items-center gap-4">
              <Orb state={state} isConnected={isConnected} isSpeaking={isSpeaking} isUserSpeaking={isUserSpeaking} handleToggle={isConnected ? stop : handleStartCall} label={callLabel} />

              <AnimatePresence>
                {showHint && state.voiceState === 'idle' && (
                  <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="font-mono text-[11px] text-[#2a2a2a]"
                  >
                    or press space
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="font-mono text-[12px] text-[#333] mt-8 tracking-widest uppercase">{visualizerStatus}</div>
        </section>

        {/* TRANSCRIPT & CONSOLE */}
        <section className="w-full max-w-4xl px-8 grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">

          {/* Transcript */}
          <div className="flex flex-col border-t border-white/5 pt-6 h-[340px] relative">
            <div className="flex items-center gap-2 mb-6 opacity-30">
              <div className="w-1 h-1 bg-[#00ff88] rounded-full" />
              <span className="font-mono text-[10px] uppercase tracking-widest">Transcription</span>
            </div>

            <div
              ref={transcriptContainerRef}
              onScroll={handleTranscriptScroll}
              className="flex-1 overflow-y-auto scrollbar-hide flex flex-col gap-6 pr-2"
            >
              {transcripts.length === 0 ? (
                <div className="h-full flex items-center justify-center text-[#333] italic text-sm">Waiting for conversation...</div>
              ) : (
                <>
                  {transcripts.map((msg, i) => {
                    const isUser = msg.role === 'user';
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                      >
                        <span className="text-[9px] font-mono tracking-widest text-[#333] mb-1 uppercase leading-none">
                          {isUser ? 'YOU' : 'SUSHANTH'}
                        </span>
                        <p className={`text-[14px] leading-relaxed max-w-[90%] font-normal ${isUser ? 'text-[#f0f0f0]' : 'text-[#888]'}`}>{msg.text}</p>
                      </motion.div>
                    )
                  })}
                </>
              )}
            </div>

            {/* Jump to latest */}
            <AnimatePresence>
              {state.isScrolledUp && (
                <motion.button
                  initial={{ opacity: 0, y: 8, x: '-50%' }}
                  animate={{ opacity: 1, y: 0, x: '-50%' }}
                  exit={{ opacity: 0, y: 8, x: '-50%' }}
                  onClick={() => { autoScrollEnabled.current = true; if (transcriptContainerRef.current) transcriptContainerRef.current.scrollTop = transcriptContainerRef.current.scrollHeight; dispatch({ type: 'SET_SCROLLED_UP', payload: false }); }}
                  className="absolute bottom-16 left-1/2 p-2 px-4 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/25 text-[#00ff88] font-mono text-[11px] flex items-center gap-2 shadow-lg backdrop-blur-md"
                >
                  <ArrowDown size={12} />
                  New message
                </motion.button>
              )}
            </AnimatePresence>

            {/* Export */}
            <AnimatePresence>
              {!isConnected && transcripts.length > 0 && (
                <motion.button
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  onClick={exportTranscript}
                  className="mt-4 flex items-center gap-2 font-mono text-[11px] text-[#444] hover:text-[#00ff88] transition-colors self-start border border-white/5 hover:border-[#00ff88]/20 rounded-md py-1.5 px-3"
                >
                  <Download size={12} />
                  Export transcript ↓
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Console */}
          <div className="flex flex-col border-t border-white/5 pt-6 relative">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 opacity-30">
                <div className="w-1 h-1 bg-[#444] rounded-full" />
                <span className="font-mono text-[10px] uppercase tracking-widest leading-none">System Console</span>
              </div>
              <button onClick={() => dispatch({ type: 'TOGGLE_CONSOLE' })} className="text-[#444] hover:text-[#00ff88] transition-colors p-1">
                {state.isConsoleOpen ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
              </button>
            </div>

            {/* STATUS ROW */}
            <div className="flex items-center gap-4 mb-4 pb-2 border-b border-white/5 opacity-80">
              {['VAPI', 'GEMINI', 'DEEPGRAM'].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <motion.div
                    animate={isConnected ? { scale: [1, 1.4, 1], opacity: [1, 0.6, 1] } : {}}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-[#00ff88] shadow-[0_0_4px_#00ff88]' : 'bg-[#333]'}`}
                  />
                  <span className="font-mono text-[10px] tracking-[0.08em] text-[#444]">{s}</span>
                </div>
              ))}
            </div>

            <div className={`
              flex-1 rounded-lg transition-all duration-300 overflow-hidden relative
              ${state.isConsoleOpen ? 'h-[240px] bg-white/[0.01] border border-white/5' : 'h-10 bg-transparent border-none'}
            `}>
              {state.isConsoleOpen ? (
                <div ref={consoleContainerRef} className="absolute inset-0 p-4 overflow-y-auto scrollbar-hide font-mono text-[11px]">
                  {state.consoleLogs.map(log => (
                    <div key={log.id} className="mb-1.5 flex gap-3">
                      <span className="text-[#00ff88]/50 shrink-0">{log.timestamp}</span>
                      <span className="text-[#666] shrink-0 font-medium">{log.label}</span>
                      <span className="text-[#aaa] truncate">{log.value}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  onClick={() => dispatch({ type: 'TOGGLE_CONSOLE' })}
                  className="w-full h-full flex items-center justify-center cursor-pointer group"
                >
                  <div className="text-[10px] font-mono text-[#222] group-hover:text-[#444] transition-colors">Expand log history</div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Mobile Sidebar Close Overlay */}
        {state.isSidebarOpenMobile && (
          <div
            className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-30"
            onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          />
        )}
      </main>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes pulseIdle {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.05); opacity: 1; border-color: rgba(0,255,136,0.15); }
        }
        @keyframes pulseListen {
          0%, 100% { transform: scale(1.0); border-color: rgba(0,255,136,0.2); }
          50% { transform: scale(1.1); border-color: rgba(0,255,136,0.6); box-shadow: 0 0 60px rgba(0,255,136,0.3); }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}} />
    </div>
  );
}
