---
wave: 1
depends_on: []
files_modified: ["app/api/ws-token/route.ts", "lib/audio-worklet.ts", "hooks/useGeminiLive.ts", "app/page.tsx", "package.json"]
autonomous: true
requirements: ["AUDIO-01", "AUDIO-02", "AUDIO-03", "AUDIO-04"]
---

# Phase 2: Audio Engine & Gemini Integration

## Objective
Implement internal audio context management, microphone recording, PCM stream playback, and bi-directional WebSocket connection to the Gemini Multimodal Live API.

## Tasks

<task>
<action>
Create an API route to safely retrieve the Gemini API key from the server environment instead of bundling it in the client code. Create `app/api/ws-token/route.ts` that exports a GET request returning JSON `{ "key": process.env.GEMINI_API_KEY }`.
</action>
<read_first>
- .env.example
</read_first>
<acceptance_criteria>
- `app/api/ws-token/route.ts` exists.
- The route exports a GET function.
</acceptance_criteria>
</task>

<task>
<action>
Create audio management utilities in `lib/audio.ts`. Implement a class `AudioRecorder` that utilizes `navigator.mediaDevices.getUserMedia` and `AudioContext` to record audio at 16kHz, converting it to base64 strings. Implement a class `AudioPlayer` that uses `AudioContext` to queue and play incoming 16kHz PCM Int16 arrays or base64 strings.
Note: For simplicity, use `ScriptProcessorNode` or a generic `AudioWorkletNode` approach standard to web audio APIs.
</action>
<read_first>
- app/page.tsx
</read_first>
<acceptance_criteria>
- `lib/audio.ts` exists and exports `AudioRecorder` and `AudioPlayer`.
</acceptance_criteria>
</task>

<task>
<action>
Create a custom React hook `hooks/useGeminiLive.ts` that manages the WebSocket connection `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContent?key=...`.
The hook should expose variables like `isConnected`, `isMuted`, `start()`, and `stop()`.
When `start()` is invoked, fetch the key from `/api/ws-token`, open the WebSocket, initialize the `AudioRecorder` to stream microphone data into the WebSocket, and pipe WebSocket incoming server content arrays into the `AudioPlayer`. Ensure incoming `ServerContent` with `interrupted: true` halts the `AudioPlayer` to satisfy AUDIO-04.
</action>
<read_first>
- lib/audio.ts
</read_first>
<acceptance_criteria>
- `hooks/useGeminiLive.ts` exports `useGeminiLive`.
- Source code contains a reference to `wss://generativelanguage.googleapis.com`.
</acceptance_criteria>
</task>

<task>
<action>
Update `app/page.tsx` to integrate `useGeminiLive`. Hook the "Start Interview" button to the `start()` function. When connected, display a "Connected! Speak to the agent" status indicator next to a "Disconnect" button. Ensure the layout remains minimal and dark-themed matching Phase 1. Add `lucide-react` or similar basic icons for microphone status if desired (update `package.json` optionally, or use plain text / SVG).
</action>
<read_first>
- app/page.tsx
- hooks/useGeminiLive.ts
</read_first>
<acceptance_criteria>
- `app/page.tsx` imports `useGeminiLive`.
- The "Start Interview" button correctly triggers the hook.
</acceptance_criteria>
</task>

## Verification
- Run `npm run lint` and verify no errors.
- Start the server (`npm run dev`) and test fetching the API route `/api/ws-token` manually (it should return 200).
- Review `app/page.tsx` to ensure UI layout integrates the new hook properly.

## Must Haves
- The application compiles.
- A WebSocket architecture exists targeting the Gemini Multimodal Live API endpoint.
- Audio recording and playing capabilities are strictly scoped within `lib/audio.ts`.
