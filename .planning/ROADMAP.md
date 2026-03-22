# Roadmap: Real-Time Voice Agent for Sushanth Shetty

## Timeline

### Phase 1: Foundation & Interface
**Goal:** Setup Next.js, Tailwind, and the basic secure interview UI framework.
**Requirements:** AUTH-01, UI-01, UI-02

### Phase 2: Audio Engine & Gemini Integration
**Goal:** Implement the complex WebSocket infrastructure and audio capturing/playback using the Gemini Multimodal Live API.
**Requirements:** AUDIO-01, AUDIO-02, AUDIO-03, AUDIO-04

### Phase 3: Persona Polish & Visualization
**Goal:** Inject the `identity.md` context as the system prompt and add the audio visualizer.
**Requirements:** UI-03, PERS-01, PERS-02

### Phase 5: Add transcriptions, UI updates, and refine personality to avoid Sure Finance

**Goal:** [To be planned]
**Requirements**: TBD
**Depends on:** Phase 4
**Plans:** 0 plans

Plans:
- [ ] TBD (run /gsd-plan-phase 5 to break down)

---
*Roadmap defined: 2026-03-21*

### Phase 4: Vapi Voice Engine Integration
**Goal:** Replace the raw Gemini WebSocket integration with the `@vapi-ai/web` SDK using an inline assistant config injected with `identity.md` as the system prompt.
**Requirements:** AUDIO-05, PERS-03
