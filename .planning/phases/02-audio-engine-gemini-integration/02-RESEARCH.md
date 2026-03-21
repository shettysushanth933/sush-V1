# Phase 2: Audio Engine & Gemini Integration - Research

## Context
The goal is to implement a real-time voice agent using the Gemini Multimodal Live API within a Next.js App Router application.

## Core WebSocket Infrastructure
- The Gemini Live API requires a bi-directional WebSocket connection (`BidiGenerateContent`).
- Audio must be encoded using base64 PCM 16-bit at 16kHz for ingestion.
- The API responds with ServerContent JSON featuring base64 PCM audio arrays.

## Browser Audio Capture and Playback
- **Capture:** `navigator.mediaDevices.getUserMedia({ audio: true })`. An `AudioContext` and an `AudioWorkletNode` or `ScriptProcessorNode` can be used to sample real-time audio from the microphone down to 16kHz.
- **Playback:** Use the `AudioContext.createBufferSource()` or a custom AudioWorklet to queue and play back the incoming PCM chunks sequentially without gap artifacts.

## Architecture
- A React custom hook `useLiveAPI` should encapsulate the WebSocket connection and message routing, emitting events for when the AI is speaking vs listening.
- A secure backend route (`app/api/ws-token/route.ts` or similar) can fetch the API key, or we can use NEXT_PUBLIC_GEMINI_API_KEY with appropriate referrer restrictions if building purely client-side for ultra-low latency. Given the assignment rules and constraints, using a secure Next.js edge proxy or short-lived token is ideal, but passing the token to the client safely is sufficient for Phase 2.

## Validation Architecture
- **Compile Phase:** Ensure the Next.js app builds with the new complex audio hooks.
- **API Connectivity:** WebSocket connects and receives the `Setup` message confirmation.
- **Hardware Integration:** The browser successfully requests and activates the microphone.
