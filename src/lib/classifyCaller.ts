
/**
 * Classifies caller type from their response to the opening question.
 * Returns: 'friend' | 'recruiter' | 'manager' | 'unknown'
 */
export function classifyCallerFromResponse(transcriptText: string) {
  const text = transcriptText.toLowerCase().trim();

  // Friend / personal signals
  const friendKeywords = [
    'friend', 'bro', 'buddy', 'mate', 'classmate', 'college',
    'know you', 'know sushanth', 'family', 'brother', 'sister',
    'cousin', 'just checking', 'hang', 'chill', 'casual'
  ];

  // Recruiter / interviewer signals
  const recruiterKeywords = [
    'recruiter', 'hiring', 'interview', 'position', 'role',
    'opportunity', 'opening', 'candidate', 'applying', 'resume',
    'job', 'company', 'hr', 'talent', 'screening', 'assessment',
    'evaluate', 'application'
  ];

  // Manager / senior professional signals
  const managerKeywords = [
    'manager', 'lead', 'senior', 'director', 'cto', 'vp',
    'head of', 'engineering', 'technical', 'architect', 'principal',
    'colleague', 'team', 'working together', 'professional',
    'project', 'collaborate'
  ];

  const friendScore = friendKeywords.filter(k => text.includes(k)).length;
  const recruiterScore = recruiterKeywords.filter(k => text.includes(k)).length;
  const managerScore = managerKeywords.filter(k => text.includes(k)).length;

  const max = Math.max(friendScore, recruiterScore, managerScore);

  if (max === 0) return 'unknown';
  if (friendScore === max) return 'friend';
  if (recruiterScore === max) return 'recruiter';
  return 'manager';
}
