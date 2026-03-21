"use client";

import { useGeminiLive } from "../../hooks/useGeminiLive";
import AudioVisualizer from "../../components/AudioVisualizer";

export default function Home() {
  const { start, stop, isConnected, isSpeaking, error } = useGeminiLive();

  return (
    <main style={{ display: 'flex', minHeight: '100vh', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: '#0a0a0a', color: '#ededed', fontFamily: 'var(--font-geist-sans, system-ui, sans-serif)', position: 'relative' }}>
      {isConnected && (
        <div style={{ position: 'absolute', top: '2rem', right: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: isSpeaking ? '#22c55e' : '#3b82f6', display: 'inline-block', boxShadow: isSpeaking ? '0 0 8px #22c55e' : '0 0 8px #3b82f6' }} />
          <span style={{ fontSize: '0.875rem', color: '#d1d5db' }}>{isSpeaking ? 'Agent Speaking...' : 'Listening...'}</span>
        </div>
      )}

      <h1 style={{ fontSize: '2.5rem', fontWeight: 700, textAlign: 'center', marginBottom: '1rem', color: '#ffffff', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
        Sushanth Shetty — AI Twin
      </h1>
      <p style={{ fontSize: '1.125rem', color: '#9ca3af', textAlign: 'center', maxWidth: '38rem', marginBottom: isConnected ? '1rem' : '3rem' }}>
        A real-time voice digital twin. Click below to start a live interview.
      </p>

      {isConnected && (
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
          <AudioVisualizer isSpeaking={isSpeaking} />
        </div>
      )}

      {error && (
        <div style={{ marginBottom: '2rem', padding: '1rem', background: 'rgba(153,27,27,0.4)', border: '1px solid #ef4444', borderRadius: '0.5rem', color: '#fca5a5', fontSize: '0.875rem' }}>
          {error}
        </div>
      )}

      {!isConnected ? (
        <button
          onClick={start}
          style={{ padding: '1rem 2.5rem', background: '#ffffff', color: '#000000', fontWeight: 700, fontSize: '1rem', borderRadius: '9999px', border: 'none', cursor: 'pointer', boxShadow: '0 0 24px rgba(255,255,255,0.2)' }}
          onMouseOver={e => (e.currentTarget.style.background = '#e5e7eb')}
          onMouseOut={e => (e.currentTarget.style.background = '#ffffff')}
        >
          Start Interview
        </button>
      ) : (
        <button
          onClick={stop}
          style={{ padding: '1rem 2.5rem', background: '#dc2626', color: '#ffffff', fontWeight: 700, fontSize: '1rem', borderRadius: '9999px', border: 'none', cursor: 'pointer', boxShadow: '0 0 24px rgba(220,38,38,0.4)' }}
          onMouseOver={e => (e.currentTarget.style.background = '#ef4444')}
          onMouseOut={e => (e.currentTarget.style.background = '#dc2626')}
        >
          End Interview
        </button>
      )}
    </main>
  );
}
