export interface DailyTip {
  category: string;
  title: string;
  text: string;
}

export const DAILY_TIPS: DailyTip[] = [
  {
    category: 'Clarity',
    title: 'Lead with the purpose',
    text: 'Put the main reason for your email in the first two sentences so busy readers immediately know what you need.',
  },
  {
    category: 'Mobile',
    title: 'Keep subject lines mobile-friendly',
    text: 'Aim for 5–8 clear words so your subject line never gets cut off on Android notification bars.',
  },
  {
    category: 'Structure',
    title: 'Use one email per topic',
    text: 'Combining unrelated requests in a single email makes replies slower and easier to miss.',
  },
  {
    category: 'Accuracy',
    title: 'Proofread names before hitting send',
    text: 'Double-check the spelling of the recipient’s name, title, and any attached dates or links.',
  },
  {
    category: 'Action',
    title: 'End with a clear next step',
    text: 'Tell the reader exactly what action you need and mention a polite deadline when relevant.',
  },
  {
    category: 'Tone',
    title: 'Read it out loud once',
    text: 'Reading a draft aloud helps catch stiff phrasing, missing words, or accidentally blunt sentences.',
  },
  {
    category: 'Formatting',
    title: 'Break up long paragraphs',
    text: 'Short 2–3 line paragraphs and bullet lists are dramatically easier to scan on a phone screen.',
  },
  {
    category: 'Attachments',
    title: 'Mention attachments in the body',
    text: 'Always note what file is attached and double-check that it is actually added before sending.',
  },
  {
    category: 'Etiquette',
    title: 'Reply within 24–48 business hours',
    text: 'Even if you do not have the full answer yet, send a quick note confirming you received the email.',
  },
  {
    category: 'Closing',
    title: 'Include contact details in your signature',
    text: 'Adding your role, ID, or phone number saves back-and-forth messages when urgent follow-ups arise.',
  },
];
