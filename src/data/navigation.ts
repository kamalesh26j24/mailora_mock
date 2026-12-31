export type NavSection =
  | 'home'
  | 'learn'
  | 'examples'
  | 'practice'
  | 'saved'
  | 'progress';

export interface NavItem {
  id: NavSection;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  badge?: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    shortLabel: 'Home',
    title: 'Welcome to Mailora',
    description:
      'Your central hub to master professional email writing with clear guides, examples, and daily practice.',
  },
  {
    id: 'learn',
    label: 'Learn',
    shortLabel: 'Learn',
    title: 'Learn Email Skills',
    description:
      'Structured lessons covering tone, subject lines, clarity, greetings, sign-offs, and email etiquette.',
    badge: '6',
  },
  {
    id: 'examples',
    label: 'Examples',
    shortLabel: 'Examples',
    title: 'Email Examples',
    description:
      'Browse real-world templates for work updates, follow-ups, requests, apologies, and introductions.',
  },
  {
    id: 'practice',
    label: 'Practice',
    shortLabel: 'Practice',
    title: 'Interactive Practice',
    description:
      'Sharpen your writing with guided prompts, quick rewrites, and instant feedback exercises.',
  },
  {
    id: 'saved',
    label: 'Saved',
    shortLabel: 'Saved',
    title: 'Saved Items',
    description:
      'Quick access to your bookmarked lessons, favorite templates, and drafts saved for later.',
  },
  {
    id: 'progress',
    label: 'Progress',
    shortLabel: 'Progress',
    title: 'Your Progress',
    description:
      'Track completed lessons, practice streaks, and skill milestones as your writing improves.',
  },
];
