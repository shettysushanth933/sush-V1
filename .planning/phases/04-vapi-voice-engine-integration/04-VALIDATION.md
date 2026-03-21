# Phase 4: Vapi Voice Engine Integration - Validation

## Validation Strategy

1. **Compile Check:** `npm run build` exits with code 0.
2. **Lint Check:** `npm run lint` exits with code 0 (no TypeScript errors).
3. **SDK Install Check:** `node_modules/@vapi-ai/web` exists.
4. **Route Check:** GET `/api/vapi-config` returns 200 with `{ systemPrompt: "..." }`.
5. **UI Check:** Clicking "Start Interview" triggers a Vapi call (triggers mic permission prompt).
