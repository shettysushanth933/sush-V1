---
wave: 1
depends_on: []
files_modified: ["src/app/api/vapi-config/route.ts", "src/hooks/useVapi.ts", "src/app/page.tsx", "package.json", ".env.local", ".env.example"]
autonomous: true
requirements: ["AUDIO-05", "PERS-03"]
---

# Phase 4: Vapi Voice Engine Integration Execution Plan

## Objective
Install `@vapi-ai/web`, create a secure config API route, build `useVapi.ts` hook,
and update the page to use Vapi instead of the raw Gemini WebSocket so interviewers get
a managed, production-quality voice experience.

## Tasks

<task>
<action>
Install the Vapi web SDK:

```
npm install @vapi-ai/web
```

Then add the following to `.env.local`:
```
NEXT_PUBLIC_VAPI_PUBLIC_KEY=6b5b7e86-6f8f-4b1c-b742-44a1f5ae3626
```

And add to `.env.example`:
```
NEXT_PUBLIC_VAPI_PUBLIC_KEY=
```
</action>
<acceptance_criteria>
- `node_modules/@vapi-ai/web` directory exists.
- `.env.local` contains `NEXT_PUBLIC_VAPI_PUBLIC_KEY`.
</acceptance_criteria>
</task>

<task>
<action>
Create `src/app/api/vapi-config/route.ts`. This GET API route reads `context/identity.md` from the filesystem and returns it as JSON `{ systemPrompt }`. It should handle the case where the file doesn't exist gracefully.

```ts
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  let systemPrompt = 'You are Sushanth Shetty...';
  try {
    const identityPath = path.join(process.cwd(), 'context', 'identity.md');
    systemPrompt = fs.readFileSync(identityPath, 'utf8');
  } catch {
    console.warn('Could not read identity.md');
  }
  return NextResponse.json({ systemPrompt });
}
```
</action>
<acceptance_criteria>
- File `src/app/api/vapi-config/route.ts` exists.
- It exports a `GET` function.
</acceptance_criteria>
</task>

<task>
<action>
Create `src/hooks/useVapi.ts`. This React hook:
1. Lazily instantiates `new Vapi(process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY)`.
2. On `start()`: fetches `/api/vapi-config` to get the system prompt, then calls `vapi.start()` with an **inline transient assistant config** using Gemini 2.0 Flash as the LLM (model provider = "google").
3. Listens to Vapi events: `call-start`, `call-end`, `speech-start`, `speech-end`, `error`.
4. Exposes: `start`, `stop`, `isConnected`, `isSpeaking`, `error`.

```ts
"use client";
import { useState, useRef, useCallback } from 'react';
import Vapi from '@vapi-ai/web';

export function useVapi() {
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const vapiRef = useRef<Vapi | null>(null);

  const start = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch('/api/vapi-config');
      const { systemPrompt } = await res.json();

      const publicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY!;
      const vapi = new Vapi(publicKey);
      vapiRef.current = vapi;

      vapi.on('call-start', () => setIsConnected(true));
      vapi.on('call-end', () => { setIsConnected(false); setIsSpeaking(false); });
      vapi.on('speech-start', () => setIsSpeaking(true));
      vapi.on('speech-end', () => setIsSpeaking(false));
      vapi.on('error', (e: unknown) => {
        console.error('Vapi error:', e);
        setError(e instanceof Error ? e.message : 'Voice connection failed');
      });

      await vapi.start({
        model: {
          provider: 'google',
          model: 'gemini-2.0-flash',
          systemPrompt,
        },
        voice: {
          provider: 'openai',
          voiceId: 'alloy',
        },
        name: 'Sushanth Shetty - AI Twin',
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to start');
    }
  }, []);

  const stop = useCallback(() => {
    vapiRef.current?.stop();
    setIsConnected(false);
    setIsSpeaking(false);
  }, []);

  return { start, stop, isConnected, isSpeaking, error };
}
```
</action>
<read_first>
- src/hooks/useGeminiLive.ts
</read_first>
<acceptance_criteria>
- `src/hooks/useVapi.ts` exists and exports `useVapi`.
</acceptance_criteria>
</task>

<task>
<action>
Update `src/app/page.tsx` to import `useVapi` instead of `useGeminiLive`. Keep all UI structure identical — only change the hook import and usage.
</action>
<read_first>
- src/app/page.tsx
- src/hooks/useVapi.ts
</read_first>
<acceptance_criteria>
- `src/app/page.tsx` imports `useVapi` from `../../hooks/useVapi`.
- The old `useGeminiLive` import is removed.
</acceptance_criteria>
</task>

## Verification
- Run `npm run build` — must exit 0.
- Check `node_modules/@vapi-ai/web` exists.
- Visit `/api/vapi-config` and confirm it returns `{ systemPrompt: "..." }`.

## Must Haves
- Application compiles successfully.
- `useVapi` hook exists and integrates with `@vapi-ai/web`.
