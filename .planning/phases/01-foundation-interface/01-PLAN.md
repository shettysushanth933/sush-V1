---
wave: 1
depends_on: []
files_modified: ["package.json", "tailwind.config.ts", "app/page.tsx", "app/globals.css", ".env.example", ".gitignore"]
autonomous: true
requirements: ["AUTH-01", "UI-01", "UI-02"]
---

# Phase 1: Foundation & Interface

## Objective
Setup Next.js, Tailwind, and the basic secure interview UI framework for the Real-Time Voice Agent.

## Tasks

<task>
<action>
Execute `npx -y create-next-app@latest . --typescript --tailwind --eslint --app --src-dir false --import-alias "@/*" --use-npm --force` in the `c:\Users\shett\sush-V1` directory to initialize the foundation. Then modify `app/page.tsx` to remove the default boilerplate, replacing it with a minimal, dark-themed hero section:
```tsx
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-[#0a0a0a] text-[#ededed]">
      <h1 className="text-4xl font-bold mb-8">Sushanth Shetty - AI Twin</h1>
      <p className="text-lg text-gray-400 mb-12">Real-Time Voice Interview Agent</p>
      <button className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition">
        Start Interview
      </button>
    </main>
  );
}
```
</action>
<read_first>
- .planning/PROJECT.md
</read_first>
<acceptance_criteria>
- `package.json` contains `"next"` and `"tailwindcss"`.
- `app/page.tsx` exports the `Home` component containing the exact text `Start Interview`.
</acceptance_criteria>
</task>

<task>
<action>
Set up the environment variables template and gitignore. Create `.env.example` in the root directory containing `GEMINI_API_KEY=""`. Ensure `.env.local` is listed in `.gitignore`.
</action>
<read_first>
- .gitignore
</read_first>
<acceptance_criteria>
- `.env.example` exists and contains `GEMINI_API_KEY=`.
- `.gitignore` contains `.env.local`.
</acceptance_criteria>
</task>

## Verification
- Run `npm run lint` and verify it exits 0.
- Run `npm run build` and verify it exits 0.
- Ensure `AUTH-01`, `UI-01`, and `UI-02` are properly addressed.

## Must Haves
- Clean Next.js initialization without errors.
- Dark minimalist homepage that showcases the project's purpose.
- Secure configuration strategy available.
