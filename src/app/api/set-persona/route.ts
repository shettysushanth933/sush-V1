import { NextResponse } from 'next/server';
import { getPersonaPrompt } from '../../../lib/getPersonaPrompt';

export async function POST(request: Request) {
  try {
    const { callerType } = await request.json();

    const validTypes = ['friend', 'recruiter', 'manager', 'unknown'];
    const safeType = validTypes.includes(callerType) ? callerType : 'unknown';

    const systemPrompt = getPersonaPrompt(safeType);

    return NextResponse.json({ systemPrompt, callerType: safeType });
  } catch (error) {
    console.error('set-persona error:', error);
    return NextResponse.json(
      { error: 'Failed to load persona' },
      { status: 500 }
    );
  }
}
