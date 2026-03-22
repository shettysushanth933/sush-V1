"use client";

import { useEffect, useRef } from 'react';
import { useVapiLive } from "../hooks/useVapiLive";

export default function Home() {
  const { start, stop, isConnected, isSpeaking, transcripts } = useVapiLive();
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (transcriptEndRef.current) {
      transcriptEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [transcripts]);

  // Orb state logic
  const orbState = !isConnected ? 'idle' : (isSpeaking ? 'speaking' : 'listening');
  const statusText = !isConnected ? 'Click to start' : (isSpeaking ? 'Sushanth is speaking...' : 'Listening...');

  return (
    <main className="min-h-screen flex flex-col items-center justify-between font-[family-name:var(--font-geist-sans)]" style={{ backgroundColor: '#0a0a0a', padding: '4rem 2rem 0' }}>
      
      {/* Zone 1 — Hero */}
      <div className="flex flex-col items-center text-center mt-12 w-full">
        <h1 style={{ fontSize: '56px', fontWeight: 300, letterSpacing: '-0.03em', color: '#ffffff', lineHeight: 1.1, margin: 0 }}>
          Sushanth Shetty
        </h1>
        <h2 style={{ fontSize: '16px', color: '#888888', fontWeight: 400, marginTop: '8px', marginBottom: '6px' }}>
          Full-Stack Developer & AI/ML Engineer
        </h2>
        <p style={{ fontSize: '13px', color: '#666666' }}>
          Ask me anything. I'll answer as Sushanth.
        </p>
      </div>

      {/* Zone 2 — Voice orb */}
      <div className="flex flex-col items-center justify-center flex-1 w-full my-8" style={{ minHeight: '220px' }}>
        <button 
          onClick={isConnected ? stop : start}
          className="relative rounded-full outline-none focus:outline-none flex items-center justify-center cursor-pointer"
          style={{ 
            width: '140px', height: '140px',
            backgroundColor: '#1a1a1a',
            border: orbState !== 'speaking' ? '1px solid rgba(255, 255, 255, 0.15)' : 'none',
            animation: orbState === 'idle' ? 'pulseIdle 3s ease-in-out infinite' : (orbState === 'listening' ? 'pulseListen 0.8s ease-in-out infinite' : 'none'),
            boxShadow: orbState === 'listening' ? '0 0 40px rgba(74, 158, 255, 0.4)' : 'none',
            overflow: 'hidden',
          }}
        >
          {orbState === 'speaking' && (
            <div 
              style={{
                position: 'absolute', inset: '-5px',
                background: 'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(255, 255, 255, 0.9) 360deg)',
                animation: 'spin 1s linear infinite',
                borderRadius: '50%',
              }}
            />
          )}
          {orbState === 'speaking' && (
            <div 
              style={{
                position: 'absolute', inset: '1px',
                backgroundColor: '#1a1a1a',
                borderRadius: '50%',
                zIndex: 10
              }}
            />
          )}
        </button>
        <div style={{ fontSize: '13px', color: '#666666', marginTop: '28px', letterSpacing: '0.01em' }}>
          {statusText}
        </div>
      </div>

      {/* Zone 3 — Live transcript */}
      <div className="w-full flex justify-center border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.05)', backgroundColor: '#0a0a0a' }}>
        <div className="w-full max-w-2xl px-6 pt-6 pb-2 scrollbar-hide" style={{ height: '280px', overflowY: 'auto' }}>
          {(!transcripts || transcripts.length === 0) ? (
            <div className="flex items-center justify-center h-full" style={{ color: '#444444', fontSize: '14px', letterSpacing: '0.01em' }}>
              Conversation will appear here
            </div>
          ) : (
            <div className="flex flex-col gap-6 pb-6">
              {transcripts.map((t, i) => {
                const isUser = t.role === 'user';
                return (
                  <div key={i} className="flex flex-col animate-fade-in" style={{ alignItems: isUser ? 'flex-end' : 'flex-start', textAlign: isUser ? 'right' : 'left' }}>
                    <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#555555', marginBottom: '6px' }}>
                      {isUser ? 'You' : 'Sushanth'}
                    </span>
                    <div style={{ fontSize: '15px', lineHeight: '1.6', color: isUser ? '#ffffff' : '#aaaaaa', maxWidth: '85%' }}>
                      {t.text}
                    </div>
                  </div>
                );
              })}
              <div ref={transcriptEndRef} />
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulseIdle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }
        @keyframes pulseListen {
          0%, 100% { transform: scale(1); box-shadow: 0 0 20px rgba(74, 158, 255, 0.3); }
          50% { transform: scale(1.08); box-shadow: 0 0 40px rgba(74, 158, 255, 0.5); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-fade-in {
          animation: fadeIn 200ms ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </main>
  );
}
