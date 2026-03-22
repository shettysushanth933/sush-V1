# Phase 04: Vapi Voice Engine Integration - Context

**Gathered:** 2026-03-22
**Status:** Ready for planning

<domain>
## Phase Boundary

Integrating a managed voice engine (Vapi) to replace manual Gemini WebSockets, enabling robust interruption handling, native visualizer support, and significantly cleaner client code.

</domain>

<decisions>
## Implementation Decisions

### Assistant Configuration
- **D-01:** Backend/Environment Config — The Vapi Assistant configuration (including the selected model, voice, and system instructions derived from `context/identity.md`) will be served from a local backend API route (similar to the existing `/api/ws-token` pattern). The frontend client will simply fetch this configuration payload and immediately pass it into `vapi.start()`, ensuring the React code remains extremely thin and clean.

### the agent's Discretion
- **Audio Visualizer Mapping:** The agent can decide whether to hook into Vapi's rich `volume-level` events for dynamic decibel visualization, or adapt it back to the existing binary `isSpeaking` state logic.
- **Vapi Client Wrap:** Structure of the Vapi client hook hook wrapper (e.g., refactoring `useGeminiLive.ts` into a `useVapiLive.ts`).

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Context & Roadmap
- `.planning/REQUIREMENTS.md` — Active constraints and required features (AUDIO-05, PERS-03)
- `.planning/ROADMAP.md` — Phase 4 description

### Existing Architecture References
- `src/hooks/useGeminiLive.ts` — The current raw WebSocket implementation that Vapi is replacing.
- `src/components/AudioVisualizer.tsx` — The UI component relying on voice engine state.

</canonical_refs>
