import { useState, useRef, useCallback } from 'react';
import { AudioRecorder, AudioPlayer } from '../lib/audio';

export function useGeminiLive() {
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const ws = useRef<WebSocket | null>(null);
  const recorder = useRef<AudioRecorder | null>(null);
  const player = useRef<AudioPlayer | null>(null);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleServerContent = useCallback((data: any) => {
    if (data.serverContent?.interrupted) {
      player.current?.stop();
    }
    
    if (data.serverContent?.modelTurn?.parts) {
      setIsSpeaking(true);
      for (const part of data.serverContent.modelTurn.parts) {
        if (part.inlineData && part.inlineData.mimeType.startsWith('audio/pcm')) {
          player.current?.playBase64PCM16(part.inlineData.data);
        }
      }
    } else if (data.serverContent?.turnComplete) {
      setIsSpeaking(false);
    }
  }, []);

  const start = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch('/api/ws-token');
      if (!res.ok) {
        throw new Error('Failed to fetch Gemini API credentials');
      }
      
      const { key, identity } = await res.json();
      
      const url = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContent?key=${key}`;
      
      ws.current = new WebSocket(url);
      player.current = new AudioPlayer();
      
      ws.current.onopen = () => {
        setIsConnected(true);
        // Dispatch Setup message introducing the persona and constraints
        ws.current?.send(JSON.stringify({
          setup: {
            model: "models/gemini-2.0-flash-exp",
            systemInstruction: {
              parts: [{ text: identity }]
            }
          }
        }));
        
        recorder.current = new AudioRecorder((base64String) => {
          if (ws.current?.readyState === WebSocket.OPEN) {
            ws.current.send(JSON.stringify({
              realtimeInput: {
                mediaChunks: [{
                  mimeType: "audio/pcm;rate=16000",
                  data: base64String
                }]
              }
            }));
          }
        });
        recorder.current.start();
      };
      
      ws.current.onmessage = (event) => {
        if (event.data instanceof Blob) {
          const reader = new FileReader();
          reader.onload = () => {
            const text = reader.result as string;
            handleServerContent(JSON.parse(text));
          };
          reader.readAsText(event.data);
        } else {
          handleServerContent(JSON.parse(event.data));
        }
      };
      
      ws.current.onerror = (e) => {
        console.error("WebSocket Error: ", e);
        setError("WebSocket connection failed.");
      };

      ws.current.onclose = () => {
        setIsConnected(false);
        stop();
      };
    } catch (err: unknown) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handleServerContent]);

  const stop = useCallback(() => {
    recorder.current?.stop();
    player.current?.stop();
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current?.close();
    }
    setIsConnected(false);
    setIsSpeaking(false);
  }, []);

  return { start, stop, isConnected, isSpeaking, error };
}
