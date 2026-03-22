---
wave: 1
depends_on: []
files_modified:
  - src/app/api/vapi-config/route.ts
  - src/hooks/useVapiLive.ts
  - src/components/AudioVisualizer.tsx
  - src/app/page.tsx
  - package.json
autonomous: true
requirements:
  - AUDIO-05
  - PERS-03
---

# Phase 4 Plan: Vapi Voice Engine Integration

## Objective
Replace the raw Gemini WebSocket connection with the `@vapi-ai/web` SDK. The configuration will be fetched from a new backend route to keep the client minimal, and the visualizer will be adapted to utilize Vapi's `volume-level` events.

## Tasks

<task>
<read_first>
- src/app/api/ws-token/route.ts
</read_first>
<action>
Create `src/app/api/vapi-config/route.ts` that returns the Vapi assistant configuration.
1. Read `context/identity.md`.
2. Return a JSON response containing `publicKey` (from `process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY`) and `assistantConfig`.
3. The `assistantConfig` should specify the model (`gemini-2.0-flash-exp`), the provider, and inject `identity.md` directly into the `systemPrompt` field.
</action>
<acceptance_criteria>
- `src/app/api/vapi-config/route.ts` exists and returns a valid JSON structure with `publicKey` and `assistantConfig`.
- The returned `assistantConfig` contains `systemPrompt` populated with the contents of `context/identity.md`.
</acceptance_criteria>
</task>

<task>
<read_first>
- src/hooks/useGeminiLive.ts
- package.json
</read_first>
<action>
1. Install `@vapi-ai/web`. Add `"@vapi-ai/web": "^2.1.2"` to dependencies in `package.json`.
2. Create `src/hooks/useVapiLive.ts` to entirely replace `useGeminiLive.ts`.
3. The hook should expose `start`, `stop`, `isConnected`, `isSpeaking`, `volumeLevel`, and `error`.
4. `start()` should fetch from `/api/vapi-config`, instantiate `new Vapi(publicKey)`, bind event listeners (`call-start`, `call-end`, `speech-start`, `speech-end`, `volume-level`, `error`), and call `vapi.start(assistantConfig)`.
5. Remove `src/lib/audio` usages if they are strictly WebRTC buffers handled natively by Vapi.
</action>
<acceptance_criteria>
- `package.json` contains `@vapi-ai/web`.
- `src/hooks/useVapiLive.ts` exposes `volumeLevel` (number 0-1) in addition to boolean connection/speaking states.
- The hook fetches from `/api/vapi-config` and instantiates the `Vapi` class.
</acceptance_criteria>
</task>

<task>
<read_first>
- src/components/AudioVisualizer.tsx
- src/app/page.tsx
</read_first>
<action>
1. Update `src/app/page.tsx` to import and use `useVapiLive` instead of `useGeminiLive`.
2. Pass the new `volumeLevel` (alongside `isSpeaking`) down to `AudioVisualizer`.
3. Update `src/components/AudioVisualizer.tsx` to visually scale or react to the continuous `volumeLevel` (e.g., dynamically adjusting height/opacity of visualizer bars based on the 0-1 volume value) rather than just a binary on/off.
</action>
<acceptance_criteria>
- `src/app/page.tsx` imports and uses `useVapiLive`.
- `src/components/AudioVisualizer.tsx` accepts a `volume` prop (or similar) and uses it in its rendering mapping logic.
</acceptance_criteria>
</task>

## Verification
### Goal Backward Verification
- **AUDIO-05:** Does the app use `@vapi-ai/web` SDK instead of raw WebSockets?
- **PERS-03:** Is the `identity.md` seamlessly passed into the Vapi agent?

### How to test
1. Run `npm run dev`.
2. Navigate to `http://localhost:3000`.
3. Click "Start Interview" ensuring microphone access is granted.
4. Verify you can converse and that the audio visualizer reflects dynamic volume during speech.
