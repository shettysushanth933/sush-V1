# Phase 2: Audio Engine & Gemini Integration - Validation

## Validation Strategy
1. **Automated compilation**: `npm run build` exits successfully.
2. **Audio Setup**: The browser must prompt for Microphone access when "Start Interview" is clicked.
3. **WebSocket Test**: When connected, the network tab should show an active WebSocket upgrade.
4. **Latency Verification**: Audio messages should route immediately without buffering delays larger than 500ms.
