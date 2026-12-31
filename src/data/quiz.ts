export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const EMAIL_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which subject line is most professional for a leave request?',
    options: [
      'Hi',
      'Leave Request: Medical Leave (Jan 6) – Roll No. 24CS018',
      'URGENT NEED LEAVE!!!',
    ],
    correctIndex: 1,
    explanation: 'A strong subject line is specific, concise, and avoids all caps or exclamation marks.',
  },
  {
    id: 'q2',
    question: 'Which field hides recipients’ email addresses from each other?',
    options: ['CC', 'To', 'BCC'],
    correctIndex: 2,
    explanation: 'BCC (Blind Carbon Copy) keeps recipient addresses private.',
  },
  {
    id: 'q3',
    question: 'Which greeting is best for a formal email to a hiring manager whose name you know?',
    options: ['Hey there,', 'Dear Ms. Patel,', 'Yo Patel,'],
    correctIndex: 1,
    explanation: 'Use "Dear [Title] [Last Name]," for formal and job-related communication.',
  },
  {
    id: 'q4',
    question: 'What should you do if you miss a deadline on a report?',
    options: [
      'Ignore the email until it is finished',
      'Blame other people in the team',
      'Apologize directly and share the revised delivery time',
    ],
    correctIndex: 2,
    explanation: 'Owning the delay and giving a clear next timeline preserves trust.',
  },
  {
    id: 'q5',
    question: 'Which closing fits a formal job application email?',
    options: ['Sincerely,', 'Later!', 'Thx u!'],
    correctIndex: 0,
    explanation: '"Sincerely," and "Best regards," are standard professional sign-offs.',
  },
];
