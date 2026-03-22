# Phase 04 Research: Vapi Voice Engine Integration

## Objective
Identify the required steps, patterns, and architectural considerations to replace the custom Gemini WebSocket audio engine with the managed `@vapi-ai/web` SDK, while adhering to the user's decision to serve the assistant configuration from the backend.

## Findings & Technical Approach

### 1. Vapi Initialization & Assistant Configuration
- **Current Pattern:** The app calls `/api/ws-token` to get Gemini credentials and the `identity.md` text. The frontend component then opens a WebSocket and passes the text inline.
- **New Pattern (D-01 confirmed):** 
  - The frontend should call an endpoint (e.g., `/api/vapi-config`) which will return the entire Vapi `assistant` JSON object structure (including the `systemPrompt` populated with `identity.md`), as well as the Vapi **Public Key**.
  - The frontend dynamically imports/loads `@vapi-ai/web`, instantiates it with `const vapi = new Vapi(publicKey)`, and calls `vapi.start(assistantConfig)`.
  - *Risk:* Passing the entire config dynamically means the backend must construct an object compatible with the Vapi `Assistant` interface.

### 2. Audio Visualizer State Mapping
- Vapi provides distinct event listeners unlike the raw binary blobs of Gemini:
  - `call-start` and `call-end`: for connection state.
  - `speech-start` and `speech-end`: (binary speaking boolean).
  - `volume-level`: emits continuous decibel level data (0 to 1).
- **Strategy:** We should expose *both* a binary `isSpeaking` (or equivalent) in the hook AND a volume level state. Since the current `AudioVisualizer.tsx` likely expects simple states or CSS/canvas animations, standardizing on Vapi's `volume-level` enables a much richer, smoother animation curve for a premium feel.

### 3. Modularity - Hook Rewrite
- The current `useGeminiLive.ts` hook holds `AudioRecorder`, `AudioPlayer`, and raw `WebSocket` logic.
- Vapi completely abstracts away the WebRTC/audio buffer handling. We can abandon `AudioRecorder` and `AudioPlayer` components, making the new `useVapiLive.ts` hook dramatically lighter—essentially just wrapping the `vapi.on(...)` event emitters into React state.

## Validation Architecture

To ensure the new integration maintains or improves the real-time twin quality (Nyquist requirements):

- **Data Flow / Config Validation:** Ensure the `/api/vapi-config` successfully loads and translates `context/identity.md` into the `systemPrompt` field without truncation.
- **Microphone / Permission Handling:** Vapi handles `getUserMedia()` automatically on `vapi.start()`. Ensure no permission race conditions happen immediately when clicking "Start Interview".
- **Interruption Testing:** Verify that when the AI is speaking, the user speaking naturally interrupts the AI's audio stream. Vapi handles this by default, but we must verify that its UI state updates accurately reflect the interruption.
- **Visualizer Fidelity:** Verify that the `volume-level` listener performs efficiently (without triggering extreme React re-renders) by optimizing state updates or using native DOM refs for the visualizer.
