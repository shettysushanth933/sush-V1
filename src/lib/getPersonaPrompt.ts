import fs from 'fs';
import path from 'path';

/**
 * Returns the system prompt string for the given caller type.
 * callerType: 'friend' | 'recruiter' | 'manager' | 'unknown'
 */
export function getPersonaPrompt(callerType: string) {
  const fileMap: Record<string, string> = {
    friend:    'identity-friend.md',
    recruiter: 'identity-recruiter.md',
    manager:   'identity-manager.md',
    unknown:   'identity.md',
  };

  const filename = fileMap[callerType] ?? 'identity.md';
  const filePath = path.join(process.cwd(), 'context', filename);
  return fs.readFileSync(filePath, 'utf-8');
}
