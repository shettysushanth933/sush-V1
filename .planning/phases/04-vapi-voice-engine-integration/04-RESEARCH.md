# Phase 4: Vapi Voice Engine Integration - Research

## What is Vapi?
Vapi (vapi.ai) is a managed voice AI platform that handles the full WebRTC+VAD+TTS pipeline. Unlike the raw Gemini WebSocket approach, a developer needs only to:
1. Install `@vapi-ai/web`
2. Call `vapi.start({ ... assistantConfig ... })` with a transient assistant object
3. Listen to events: `call-start`, `call-end`, `speech-start`, `speech-end`, `message`

## Why Replace Gemini WebSocket?
- Vapi handles echo cancellation, turn detection, latency buffering, and audio routing in managed infrastructure
- The SDK is 3 lines vs 100+ lines of manual PCM encoding/decoding
- Automatic reconnect, barge-in (user interrupting AI), and on-device voice activity detection (VAD) are built in
- Vapi supports using any LLM backend (Gemini, GPT, Claude) — we'll configure it to use Google's Gemini 2.0 Flash

## Architecture for Identity Injection
Rather than re-fetching `identity.md` via the existing ws-token route and storing it client-side, we need to pass it to Vapi as the `systemPrompt`. This requires:

1. A new secure **API route** (`src/app/api/vapi-config/route.ts`) that:
   - Reads `context/identity.md` server-side
   - Returns the system prompt text (the Vapi public key is safe as `NEXT_PUBLIC_VAPI_PUBLIC_KEY` since its job is identifying the client app, not secret auth)
2. A **React hook** `useVapi.ts` that:
   - Fetches the system prompt from `/api/vapi-config`
   - Calls `vapi.start()` with a transient assistant config using `model.provider = "google"` and `model.model = "gemini-2.0-flash"`
   - Exposes `start()`, `stop()`, `isConnected`, `isSpeaking`, `error`

## Environment Variables
- `NEXT_PUBLIC_VAPI_PUBLIC_KEY` — Vapi public key (safe to expose to client bundle)

## Key Vapi SDK Patterns
```ts
const vapi = new Vapi(NEXT_PUBLIC_VAPI_PUBLIC_KEY);
vapi.start({
  model: { provider: "google", model: "gemini-2.0-flash", systemPrompt: identity },
  voice: { provider: "playht", voiceId: "jennifer" }
});
vapi.on("speech-start", () => setIsSpeaking(true));
vapi.on("speech-end", () => setIsSpeaking(false));
vapi.on("call-end", () => setIsConnected(false));
```
