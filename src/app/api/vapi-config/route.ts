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
    },
    transcriber: {
      provider: "deepgram",
      model: "nova-2",
      language: "en",
    },
    firstMessage: "Hello! I'm Sushanth Shetty. Feel free to ask me anything about my experience, projects, or technical skills.",
  };

  return NextResponse.json({ publicKey, assistantConfig });
}
