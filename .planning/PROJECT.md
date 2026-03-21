# Real-Time Voice Agent for Sushanth Shetty

## What This Is

A pristine, real-time web-based voice agent acting as a digital twin of Sushanth Shetty. Designed specifically for technical interviews, it allows recruiters and engineering leads (e.g., at Sure Finance) to conduct a live, conversational voice interview with an AI that perfectly mirrors Sushanth's experience, technical opinions, and problem-solving mindset using the Gemini Multimodal Live API.

## Core Value

The agent must accurately, naturally, and instantly convey Sushanth's technical depth, behavioral traits, and personality to interviewers without hallucinating outside of his established identity.

## Requirements

### Validated

<!-- Shipped and confirmed valuable. -->

- [x] Web application with a sleek, minimal interface allowing interviewers to click "Start Interview" and use their microphone. (Validated in Phase 1: Foundation & Interface)
- [x] Responsive UI built with Next.js and Tailwind CSS. (Validated in Phase 1: Foundation & Interface)
- [x] Integration with Gemini Multimodal Live API for bi-directional, real-time voice communication. (Validated in Phase 2: Audio Engine & Gemini Integration)
- [x] System prompt/context injection pipeline that seamlessly integrates Sushanth's `identity.md` (experiences, "hot takes", failures, and hobbies). (Validated in Phase 2: Audio Engine & Gemini Integration)
- [x] Low-latency audio streaming and processing. (Validated in Phase 2: Audio Engine & Gemini Integration)
- [x] Audio visualizers indicating when AI is listening vs speaking natively bound to WS events. (Validated in Phase 3: Persona Polish & Visualization)

### Active

<!-- Current scope. Building toward these. -->

(All active requirements completed)

### Out of Scope

<!-- Explicit boundaries. Includes reasoning to prevent re-adding. -->

- Phone call integration (Twilio, etc.) — Adds unnecessary latency and complexity; web interface provides a better controlled premium experience.
- Text-only chat fallback — This is specifically an evaluation of a *voice agent*; text detracts from the real-time API showcase.
- Terminal/CLI interface — Not user-friendly for non-technical recruiters or cross-functional interviewers.

## Context

Sushanth is a Full-Stack Developer & AI Systems Engineer with a focus on fintech and high-performance data systems (like the SOAR platform and Stock Advisor). This project is fundamentally a "show, don't tell" assignment to prove his ability to build meaningful AI applications. The AI must reflect his specific "hot takes" (preferring raw SQL over ORMs, focusing on Agentic workflows over wrappers) and his capacity for growth (learning from WebSocket state-management failures).

## Constraints

- **Tech Stack**: Next.js — Required for Server Actions, optimized rendering, and reacting to real-time events.
- **Styling**: Tailwind CSS — For rapid, sleek UI development.
- **API**: Gemini Multimodal Live API — Mandatory for the real-time voice agent functionality.
- **Performance**: Must prioritize extremely low latency to simulate a natural human conversation.

## Key Decisions

<!-- Decisions that constrain future work. Add throughout project lifecycle. -->

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Web-based Interface | Provides a frictionless experience for hiring managers without requiring phone bridges or local script execution. | — Pending |
| Next.js + Tailwind | Requested by user; provides an excellent React foundation for building fluid, modern frontends. | — Pending |

---
*Last updated: 2026-03-21 after initialization*

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state
