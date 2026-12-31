export type LessonLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Lesson {
  id: string;
  title: string;
  level: LessonLevel;
  duration: string;
  summary: string;
  keyPoints: string[];
  avoidExample: string;
  betterExample: string;
}

export const LESSONS: Lesson[] = [
  {
    id: 'lesson-1',
    title: 'Clear & Actionable Subject Lines',
    level: 'Beginner',
    duration: '4 min',
    summary:
      'Learn how to write specific subject lines that tell the reader exactly what the email is about before they open it.',
    keyPoints: [
      'Keep subject lines under 8–10 words so they do not get cut off on mobile screens.',
      'State the core topic and any deadline or action needed.',
      'Avoid vague labels like "Hi", "Question", or "Important".',
    ],
    avoidExample: 'Question about project',
    betterExample: 'Approval Needed: Q1 Budget Draft by Friday 3 PM',
  },
  {
    id: 'lesson-2',
    title: 'Professional Greetings & Sign-Offs',
    level: 'Beginner',
    duration: '5 min',
    summary:
      'Choose the right salutation and closing based on how formally you know the recipient.',
    keyPoints: [
      'Use "Dear [Name]," or "Hello [Name]," for formal and workplace emails.',
      'Match your closing to the tone: "Best regards," "Kind regards," or "Sincerely,".',
      'Include your full name, role, and contact info in your signature.',
    ],
    avoidExample: 'Hey buddy, ... Thx!',
    betterExample: 'Dear Ms. Patel, ... Best regards, Aarav Nair',
  },
  {
    id: 'lesson-3',
    title: 'Structuring Concise Email Bodies',
    level: 'Intermediate',
    duration: '6 min',
    summary:
      'Organize messages into a short opening, clear context, and one focused call to action so busy readers can respond quickly.',
    keyPoints: [
      'Put the main request or update in the first two sentences.',
      'Use short paragraphs (2–3 lines) or bullet points for easy scanning.',
      'Highlight dates, amounts, and deliverables cleanly.',
    ],
    avoidExample: 'One long paragraph mixing background, three questions, and a deadline at the end.',
    betterExample: 'Opening purpose → 2–3 bullet points → Clear next step and deadline.',
  },
  {
    id: 'lesson-4',
    title: 'Polite Tone & Professional Requests',
    level: 'Intermediate',
    duration: '6 min',
    summary:
      'Turn blunt demands into respectful, persuasive requests that build goodwill without sounding overly hesitant.',
    keyPoints: [
      'Replace commands with courteous phrasing like "Could you please share..."',
      'Acknowledge the recipient’s time when asking for a favor or urgent turnaround.',
      'Keep tone warm, respectful, and confident.',
    ],
    avoidExample: 'Send me the updated slides ASAP.',
    betterExample: 'Could you please share the updated slides by 4 PM today so we can finalize the deck?',
  },
  {
    id: 'lesson-5',
    title: 'Handling Delays, Apologies & Tough News',
    level: 'Advanced',
    duration: '7 min',
    summary:
      'Communicate setbacks honestly and professionally while protecting trust with clear recovery plans.',
    keyPoints: [
      'Own the issue directly without making excuses or blaming others.',
      'Explain the impact briefly and state the exact revised timeline.',
      'Offer a concrete next step to prevent repeat issues.',
    ],
    avoidExample: 'Sorry, we missed the deadline because things got really busy this week.',
    betterExample:
      'I apologize for the delay on the report. We are completing final QA now and will deliver it by 11 AM tomorrow.',
  },
  {
    id: 'lesson-6',
    title: 'Executive Summaries & High-Stakes Follow-Ups',
    level: 'Advanced',
    duration: '8 min',
    summary:
      'Write crisp emails to senior leaders, clients, and hiring managers that drive decisions without unnecessary filler.',
    keyPoints: [
      'Lead with a one-sentence recommendation or status summary.',
      'Quantify results, risks, and options concisely in bullet form.',
      'Close with a specific decision request and proposed time.',
    ],
    avoidExample: 'Just checking in again to see if you had a chance to read my last email.',
    betterExample:
      'Following up on the vendor proposal—do you approve Option B so we can confirm onboarding for Monday?',
  },
];
