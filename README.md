# Sushanth Shetty — AI Twin

A high-performance, real-time voice digital twin built with Next.js and the Vapi.ai SDK. This agent acts as a professional representation of Sushanth Shetty, capable of discussing technical architecture, AI/ML integration, and project experience in a natural, conversational manner.

## 🚀 Features

- **Real-Time Voice Interaction:** Zero-latency conversation powered by Vapi.ai.
- **Dynamic Personas:** Context-aware responses driven by `identity.md`.
- **Live Transcriptions:** Real-time visibility into the conversation history with a premium UI.
- **Premium Aesthetics:** Modern dark-mode interface with glassmorphism and smooth animations.
- **Bi-directional Data Flow:** Optimized state management for a seamless "AI-to-Human" experience.

## 🛠️ Tech Stack

- **Frontend:** [Next.js](https://nextjs.org/) (App Router), Tailwind CSS
- **Voice Engine:** [Vapi.ai](https://vapi.ai/)
- **Large Language Model:** Google Gemini 2.0 Flash
- **Voice Synthesis:** 11labs
- **Transcription:** Deepgram (Nova-2)

## 📦 Getting Started

### Prerequisites

- Node.js (v18+)
- Vapi.ai API Key ([Sign up here](https://dashboard.vapi.ai/))

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/shettysushanth933/sush-V1.git
   cd sush-V1
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env.local` file in the root directory:
   ```env
   VAPI_PUBLIC_KEY=your_vapi_public_key
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) to interact with your AI twin.

## 🧠 Personality Configuration

The agent's personality, professional background, and behavioral rules are defined in `context/identity.md`. You can modify this file to refine how the agent represents you.

---
Built by [Sushanth Shetty](https://github.com/shettysushanth933)
