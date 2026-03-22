---
wave: 1
depends_on: []
files_modified:
  - context/identity.md
  - src/app/api/vapi-config/route.ts
  - src/hooks/useVapiLive.ts
  - src/app/page.tsx
autonomous: true
requirements: []
---

# Phase 5: Implement Transcriptions, UI Upgrade, and Persona Fix

## Objective
Update the voice agent to completely drop any mentions of "Sure Finance", speak directly as Sushanth Shetty in the 1st person, add a real-time transcription history UI, and improve the overall UI styling to look more premium.

## Tasks

<task>
<read_first>
- context/identity.md
</read_first>

<action>
Rewrite `context/identity.md` entirely to remove the words "Sure Finance Edition", "Sure Finance", and any assumption that this is an interview for Sure Finance. Keep the 1st person perspective ("I am Sushanth Shetty"). Rewrite the "Key Evidence" section to just be general project highlights, maintaining the focus on Fintech/AI integrations without naming "Sure Finance". Explicitly add a behavioral rule: "Do NOT mention Sure Finance under any circumstances. You are building tools for general Fintech AI integration, not for Sure Finance."
</action>

<acceptance_criteria>
- `cat context/identity.md` output does not contain the word "Sure" or "Finance" acting as a company name.
- `cat context/identity.md` output contains explicit instruction not to mention Sure Finance.
</acceptance_criteria>
</task>

<task>
<read_first>
- src/app/api/vapi-config/route.ts
</read_first>

<action>
Update `src/app/api/vapi-config/route.ts` to reflect the new generic identity. Change the fallback `identity` string to just say "You are Sushanth Shetty..." without mentioning Sure Finance. In the `assistantConfig`, ensure the `firstMessage` reads: "Hello! I'm Sushanth Shetty. Feel free to ask me anything about my experience, projects, or technical skills." - verify it is currently like this, if not, update it.
</action>

<acceptance_criteria>
- `grep "Sure Finance" src/app/api/vapi-config/route.ts` exits with 1 (not found).
</acceptance_criteria>
</task>

<task>
<read_first>
- src/hooks/useVapiLive.ts
</read_first>

<action>
Modify `src/hooks/useVapiLive.ts` to support transcript history.
1. Add state: `const [transcripts, setTranscripts] = useState<{role: string, text: string}[]>([]);`
2. Update the `stop` function to reset: `setTranscripts([]);`
3. Inside `start()`, add an event listener for `message`:
   `vapiInstance.on('message', (msg: any) => { if (msg.type === 'transcript' && msg.transcriptType === 'final') { setTranscripts(prev => [...prev, { role: msg.role, text: msg.transcript }]); } });`
4. Return `transcripts` from the hook alongside everything else.
</action>

<acceptance_criteria>
- `grep "transcripts" src/hooks/useVapiLive.ts` returns the state definition.
- `grep "transcriptType === 'final'" src/hooks/useVapiLive.ts` returns the logic for filtering transcripts.
</acceptance_criteria>
</task>

<task>
<read_first>
- src/app/page.tsx
</read_first>

<action>
Modify `src/app/page.tsx` to handle the new `transcripts` array returned by `useVapiLive`. Add a premium-looking UI section below the audio visualizer (or integrated with it) to display the transcription history.
Use glassmorphism aesthetics (`backdrop-filter: blur()`, semi-transparent backgrounds with borders, gradient text for the title if desired). Map through the `transcripts` array, rendering User messages on one side (or with a specific color, e.g., blue) and Agent messages on the other side (e.g., green). Ensure the UI is dynamic and responsive.
</action>

<acceptance_criteria>
- `grep "transcripts.map" src/app/page.tsx` is found.
- The UI contains the glassmorphism CSS (e.g., `background: rgba(...)` or `backdropFilter: 'blur(...)'`).
</acceptance_criteria>
</task>

## Verification Criteria
We must verify backward from the goal:
- [ ] No more "Sure Finance". Verification: Run `grep -ri "Sure Finance" context src` and ensure no results.
- [ ] Transcriptions are captured. Verification: Boot up `npm run dev` and ensure starting the app shows a transcript of "Hello! I'm Sushanth Shetty...".
- [ ] UI is premium. Verification: Manual visual inspection.
