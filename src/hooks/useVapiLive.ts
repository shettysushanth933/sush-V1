import { useState, useRef, useCallback, useEffect } from 'react';
import Vapi from '@vapi-ai/web';

export function useVapiLive() {
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<{role: string, text: string}[]>([]);
  
  const vapi = useRef<Vapi | null>(null);

  const stop = useCallback(() => {
    if (vapi.current) {
      vapi.current.stop();
      vapi.current = null;
    }
    setIsConnected(false);
    setIsSpeaking(false);
    setVolumeLevel(0);
    setTranscripts([]);
  }, []);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      stop();
    };
  }, [stop]);

  const start = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch('/api/vapi-config');
      if (!res.ok) {
        throw new Error('Failed to fetch Vapi credentials and config');
      }
      
      const { publicKey, assistantConfig } = await res.json();
      
      const vapiInstance = new Vapi(publicKey);
      vapi.current = vapiInstance;
      
      vapiInstance.on('call-start', () => {
        setIsConnected(true);
      });
      
      vapiInstance.on('call-end', () => {
        setIsConnected(false);
        setIsSpeaking(false);
        setVolumeLevel(0);
      });
      
      vapiInstance.on('speech-start', () => setIsSpeaking(true));
      vapiInstance.on('speech-end', () => setIsSpeaking(false));
      
      vapiInstance.on('volume-level', (vol: number) => {
        setVolumeLevel(vol);
      });
      
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      vapiInstance.on('error', (e: any) => {
        console.error("Vapi Error:", e);
        setError(e.message || "An error occurred with the voice engine.");
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      vapiInstance.on('message', (msg: any) => {
        if (msg.type === 'transcript' && msg.transcriptType === 'final') {
          setTranscripts(prev => [...prev, { role: msg.role, text: msg.transcript }]);
        }
      });

      await vapiInstance.start(assistantConfig);

    } catch (err: unknown) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    }
  }, []);

  const setSystemPrompt = useCallback((systemPrompt: string) => {
    if (vapi.current) {
      const vapiAny = vapi.current as any;
      if (typeof vapiAny.setSystemPrompt === 'function') {
        vapiAny.setSystemPrompt(systemPrompt);
      } else if (typeof vapiAny.send === 'function') {
        // Fallback for newer vapi versions
        vapiAny.send({ 
          type: "update", 
          assistant: { model: { messages: [{ role: "system", content: systemPrompt }] } } 
        });
      }
    }
  }, []);

  return { start, stop, isConnected, isSpeaking, volumeLevel, error, transcripts, setSystemPrompt };
}
