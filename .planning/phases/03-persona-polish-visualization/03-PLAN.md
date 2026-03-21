---
wave: 1
depends_on: []
files_modified: ["components/AudioVisualizer.tsx", "app/page.tsx"]
autonomous: true
requirements: ["UI-03", "PERS-01", "PERS-02"]
---

# Phase 3: Persona Polish & Visualization Execution Plan

## Objective
Finalize the UI by introducing a dynamic, animated audio visualizer component that reacts to the agent's speaking state, completing the digital twin experience.

## Tasks

<task>
<action>
Create `components/AudioVisualizer.tsx`. It should export a React component that takes `isSpeaking` (boolean) as a prop.
Render a sleek, multi-bar CSS animation that pulses vertically using Tailwind CSS. When `isSpeaking` is true, the bars should animate to simulate voice activity. When false, they settle to a flat line.
```tsx
export default function AudioVisualizer({ isSpeaking }: { isSpeaking: boolean }) {
  return (
    <div className="flex items-end justify-center h-16 gap-1 mt-8">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-2 bg-gray-400 rounded-full transition-all duration-150 ${isSpeaking ? 'animate-[pulse_1s_ease-in-out_infinite]' : 'h-1'}`}
          style={{ animationDelay: `${i * 150}ms`, height: isSpeaking ? `${Math.max(20, Math.random() * 100)}%` : '4px' }}
        />
      ))}
    </div>
  );
}
```
</action>
<read_first>
- app/page.tsx
</read_first>
<acceptance_criteria>
- `components/AudioVisualizer.tsx` exists and exports the visualization component.
</acceptance_criteria>
</task>

<task>
<action>
Update `app/page.tsx` to import and utilize the `AudioVisualizer` component. Place it gracefully below the title/description area when `isConnected` is true, passing the `isSpeaking` state down to the component.
</action>
<read_first>
- components/AudioVisualizer.tsx
- app/page.tsx
</read_first>
<acceptance_criteria>
- `app/page.tsx` imports `AudioVisualizer`.
- Execution completes and the file is rendered correctly.
</acceptance_criteria>
</task>

## Verification
- Linter passes cleanly.
- `npm run build` exits 0.

## Must Haves
- The AI interface feels alive and responsive to incoming streams.
