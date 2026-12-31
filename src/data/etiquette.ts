export interface EtiquetteRule {
  doText: string;
  dontText: string;
}

export const ETIQUETTE_RULES: EtiquetteRule[] = [
  {
    doText: 'Use a clear, descriptive subject line that previews the email topic.',
    dontText: 'Leave the subject line blank or write only "Hi" or "Urgent".',
  },
  {
    doText: 'Verify all recipients and attachments before clicking Send.',
    dontText: 'Hit "Reply All" when only the original sender needs your response.',
  },
  {
    doText: 'Keep formatting clean with short paragraphs and polite language.',
    dontText: 'Write in ALL CAPS, slang, or excessive exclamation marks (!!!).',
  },
  {
    doText: 'Acknowledge emails promptly, even if a full answer will follow later.',
    dontText: 'Ignore important messages for days without a brief status reply.',
  },
  {
    doText: 'End with a respectful closing and your full name and contact details.',
    dontText: 'Close formal messages abruptly with no sign-off or signature.',
  },
];
