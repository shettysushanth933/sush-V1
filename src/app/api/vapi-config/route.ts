import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const publicKey = process.env.VAPI_PUBLIC_KEY;
  if (!publicKey) {
    return NextResponse.json({ error: 'VAPI_PUBLIC_KEY is missing' }, { status: 500 });
  }

  let identity = 'You are Sushanth Shetty. Keep your responses short, conversational, and highly technical.';
  try {
    const identityPath = path.join(process.cwd(), 'context', 'identity.md');
    identity = fs.readFileSync(identityPath, 'utf8');
  } catch (error) {
    console.warn('Could not read identity.md, falling back to default persona.');
  }

  const assistantConfig = {
    model: {
      provider: "google",
      model: "gemini-2.0-flash",
      messages: [
        {
          role: "system",
          content: identity,
        },
      ],
    },
    voice: {
      provider: "11labs",
      voiceId: "bIHbv24MWmeRgasZH58o",
      speed: 0.9,
    },
    transcriber: {
      provider: "deepgram",
      model: "nova-2",
      language: "en",
    },
    firstMessage: "Hey, I'm Sushanth's AI twin. Before we start — are you a friend, a recruiter, or a manager? Just so I know how to talk to you.",
  };

  return NextResponse.json({ publicKey, assistantConfig });
}
