"use client";

import { useEffect, useRef } from 'react';
import { useVapiLive } from "../hooks/useVapiLive";
import AudioVisualizer from "../components/AudioVisualizer";

export default function Home() {
  const { start, stop, isConnected, isSpeaking, volumeLevel, error, transcripts } = useVapiLive();
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (transcriptEndRef.current) {
      transcriptEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [transcripts]);

  return (
    <main style={{ 
      display: 'flex', minHeight: '100vh', flexDirection: 'column', alignItems: 'center', 
      justifyContent: 'center', padding: '2rem', background: 'radial-gradient(circle at top, #111827, #000000)', 
      color: '#ededed', fontFamily: 'var(--font-geist-sans, system-ui, sans-serif)', position: 'relative',
      overflowX: 'hidden'
    }}>
      {/* Background ambient glow */}
      <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, rgba(0,0,0,0) 70%)', pointerEvents: 'none', zIndex: 0 }} />

      {isConnected && (
        <div style={{ position: 'absolute', top: '2rem', right: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.03)', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(8px)', zIndex: 10 }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: isSpeaking ? '#22c55e' : '#3b82f6', display: 'inline-block', boxShadow: isSpeaking ? '0 0 12px #22c55e' : '0 0 12px #3b82f6', transition: 'all 0.3s ease' }} />
          <span style={{ fontSize: '0.875rem', color: '#e5e7eb', fontWeight: 500 }}>{isSpeaking ? 'Sushanth Speaking...' : 'Listening...'}</span>
        </div>
      )}

      <div style={{ zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, textAlign: 'center', marginBottom: '1rem', background: 'linear-gradient(to right, #ffffff, #a1a1aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
          Sushanth Shetty — AI Twin
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#9ca3af', textAlign: 'center', maxWidth: '42rem', marginBottom: isConnected ? '2rem' : '4rem', fontWeight: 300 }}>
          A real-time voice digital twin. Click below to start a live interview.
        </p>

        {isConnected && (
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <AudioVisualizer isSpeaking={isSpeaking} volumeLevel={volumeLevel} />
          </div>
        )}

        {error && (
          <div style={{ marginBottom: '2rem', padding: '1rem', background: 'rgba(153,27,27,0.2)', border: '1px solid rgba(239,68,68,0.5)', borderRadius: '0.75rem', color: '#fca5a5', fontSize: '0.875rem', backdropFilter: 'blur(4px)', maxWidth: '38rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        {!isConnected ? (
          <button
            onClick={start}
            style={{ padding: '1.25rem 3rem', background: '#ffffff', color: '#000000', fontWeight: 700, fontSize: '1.125rem', borderRadius: '9999px', border: 'none', cursor: 'pointer', boxShadow: '0 0 32px rgba(255,255,255,0.15)', transition: 'all 0.2s ease', transform: 'scale(1)' }}
            onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(255,255,255,0.25)'; }}
            onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 0 32px rgba(255,255,255,0.15)'; }}
          >
            Start Interview
          </button>
        ) : (
          <button
            onClick={stop}
            style={{ padding: '1.25rem 3rem', background: 'rgba(220,38,38,0.1)', color: '#ef4444', fontWeight: 700, fontSize: '1.125rem', borderRadius: '9999px', border: '1px solid rgba(239,68,68,0.5)', cursor: 'pointer', boxShadow: '0 0 32px rgba(220,38,38,0.1)', transition: 'all 0.2s ease', backdropFilter: 'blur(4px)' }}
            onMouseOver={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.2)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(239,68,68,0.2)'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'rgba(220,38,38,0.1)'; e.currentTarget.style.boxShadow = '0 0 32px rgba(220,38,38,0.1)'; }}
          >
            End Interview
          </button>
        )}

        {/* Transcripts UI */}
        {isConnected && transcripts && transcripts.length > 0 && (
          <div style={{ 
            width: '100%', maxWidth: '48rem', display: 'flex', flexDirection: 'column', gap: '1rem', 
            marginTop: '3rem', padding: '1.5rem', background: 'rgba(255, 255, 255, 0.02)', 
            backdropFilter: 'blur(16px)', borderRadius: '1.5rem', border: '1px solid rgba(255, 255, 255, 0.05)', 
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)' 
          }}>
            <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              Live Transcript
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxHeight: '40vh', overflowY: 'auto', paddingRight: '0.5rem', pb: '1rem' }} className="scrollbar-hide">
              {transcripts.map((t, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: t.role === 'user' ? 'flex-end' : 'flex-start', animation: 'fadeIn 0.3s ease' }}>
                  <span style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.375rem', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '0 0.5rem' }}>
                    {t.role === 'user' ? 'You' : 'Sushanth'}
                  </span>
                  <div style={{ 
                    padding: '0.875rem 1.25rem', borderRadius: '1.25rem', 
                    background: t.role === 'user' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255, 255, 255, 0.05)', 
                    color: t.role === 'user' ? '#eff6ff' : '#e5e7eb', 
                    border: t.role === 'user' ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid rgba(255, 255, 255, 0.1)', 
                    maxWidth: '85%', lineHeight: 1.6, fontSize: '0.9375rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}>
                    {t.text}
                  </div>
                </div>
              ))}
              <div ref={transcriptEndRef} />
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}} />
    </main>
  );
}
