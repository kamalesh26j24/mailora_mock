export interface EmailAbbreviation {
  code: string;
  meaning: string;
  usage: string;
}

export const EMAIL_ABBREVIATIONS: EmailAbbreviation[] = [
  {
    code: 'CC',
    meaning: 'Carbon Copy',
    usage: 'Include someone who should stay informed but does not need to reply.',
  },
  {
    code: 'BCC',
    meaning: 'Blind Carbon Copy',
    usage: 'Include recipients privately without exposing their email addresses to others.',
  },
  {
    code: 'FYI',
    meaning: 'For Your Information',
    usage: 'Share an update when no action or reply is required.',
  },
  {
    code: 'EOD',
    meaning: 'End of Day',
    usage: 'Indicates a deadline by the close of the working day.',
  },
  {
    code: 'RE',
    meaning: 'Regarding',
    usage: 'Shown automatically on replies to keep the conversation subject connected.',
  },
  {
    code: 'FWD',
    meaning: 'Forwarded',
    usage: 'Added when passing an existing email thread along to a new recipient.',
  },
];
