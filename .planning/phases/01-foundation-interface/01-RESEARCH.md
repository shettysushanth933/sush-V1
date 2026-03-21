# Phase 1: Foundation & Interface - Research

## Focus
We need to set up a robust Next.js (App Router) project with Tailwind CSS and prepare the environment for the Gemini Multimodal Live API WebSocket backend.

## Approach
- Next.js scaffold: `npx create-next-app@latest .`
- UI framework: Tailwind CSS with dark theme tailored to a sophisticated fintech vibe.
- API Security: We need a `.env.local` file strictly for storing the `GEMINI_API_KEY`.

## Validation Architecture
- **Compile Phase Check**: `npm run build` must succeed.
- **Lint Check**: `npm run lint` must pass.
- **Structure Check**: `app/page.tsx` and `.env.example` must exist.
