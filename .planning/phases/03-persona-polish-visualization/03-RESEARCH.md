# Phase 3: Persona Polish & Visualization - Research

## Interface Visualization
- The `useGeminiLive` hook exposes an `isSpeaking` boolean, but standard audio visualizers require frequency data.
- However, since Phase 2 proved that Next.js components can re-render based on connection state, a simplified CSS-based animation or passing an `AnalyserNode` from the `AudioPlayer` is possible.
- Given the minimal design requirements, using CSS animations tied to the `isSpeaking` state is perfectly sufficient for UI-03 and reduces Web Audio API complexity, though an `AnalyserNode` can be connected to a generic HTML `<canvas>` if high fidelity is desired.
- We will opt for a clean, CSS-based pulse visualizer reflecting the system's focus on the digital twin identity.

## Persona Injection Verification
- The `identity.md` was wired into `ws-token` during Phase 2. We verify that it dictates responses as Sushanth dynamically.

## Validation Architecture
- **Compile Check:** Ensure `npm run build` remains successful.
- **Visualizer Check:** A new `AudioVisualizer` component exists and renders on the screen.
