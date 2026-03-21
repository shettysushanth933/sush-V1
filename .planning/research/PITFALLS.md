# PITFALLS.md

## Common Mistakes
- **Audio Routing Latency**: Buffering too much audio client-side before sending. **Prevention**: Send chunked base64/binary via WebSocket continuously.
- **Echo/Feedback**: The AI hearing itself through the user's speakers. **Prevention**: Use echo cancellation natively in the browser's MediaStream constraints.
- **Key Exposure**: Placing the Gemini API key on the client. **Prevention**: Use a secure server-side WebSocket proxy.
