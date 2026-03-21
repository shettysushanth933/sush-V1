# ARCHITECTURE.md

## Components
1. **Client (Browser)**: Requests microphone access, encodes audio, connects to backend/API via WebSocket.
2. **Server (Next.js Edge/Node API)**: Securely orchestrates the WebSocket connection to the Gemini Multimodal Live API without exposing API keys.
3. **AI Engine (Gemini)**: Processes audio, synthesizes responses, utilizing the injected system prompt (Sushanth's identity).

## Data Flow
Microphone -> AudioContext -> WebSocket -> Gemini API -> WebSocket -> AudioContext -> Speakers.
