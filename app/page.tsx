"use client";

import { useGeminiLive } from "../hooks/useGeminiLive";
import AudioVisualizer from "../components/AudioVisualizer";

export default function Home() {
  const { start, stop, isConnected, isSpeaking, error } = useGeminiLive();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-[#0a0a0a] text-[#ededed]">
      <div className="absolute top-8 right-8 flex items-center gap-3">
        {isConnected && (
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isSpeaking ? 'bg-green-400' : 'bg-blue-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 ${isSpeaking ? 'bg-green-500' : 'bg-blue-500'}`}></span>
            </span>
            <span className="text-sm font-medium text-gray-300">
              {isSpeaking ? 'Agent Speaking...' : 'Listening...'}
            </span>
          </div>
        )}
      </div>

      <h1 className="text-4xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500 tracking-tight">
        Sushanth Shetty - AI Twin
      </h1>
      <p className="text-lg text-gray-400 mb-8 text-center max-w-lg">
        A real-time voice digital twin. Click below to start a live interview.
      </p>

      {isConnected && (
         <div className="mb-12 w-full flex justify-center">
            <AudioVisualizer isSpeaking={isSpeaking} />
         </div>
      )}

      {error && (
        <div className="mb-8 p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200 text-sm">
          {error}
        </div>
      )}

      {!isConnected ? (
        <button 
          onClick={start}
          className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-transform active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
        >
          Start Interview
        </button>
      ) : (
        <button 
          onClick={stop}
          className="px-8 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-500 transition-transform active:scale-95 shadow-[0_0_20px_rgba(220,38,38,0.3)]"
        >
          End Interview
        </button>
      )}
    </main>
  );
}
