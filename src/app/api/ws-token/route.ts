import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return NextResponse.json({ error: 'GEMINI_API_KEY is missing' }, { status: 500 });
  }

  let identity = 'You are Sushanth Shetty. Keep your responses short, conversational, and highly technical.';
  try {
    const identityPath = path.join(process.cwd(), 'context', 'identity.md');
    identity = fs.readFileSync(identityPath, 'utf8');
  } catch (error) {
    console.warn('Could not read identity.md, falling back to default persona.');
  }

  return NextResponse.json({ key, identity });
}
