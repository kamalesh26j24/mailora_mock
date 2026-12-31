import { useState } from 'react';
import type { NavSection } from '../data/navigation';

const DAILY_TIPS = [
  {
    title: 'Lead with the purpose',
    text: 'Put the main reason for your email in the first two sentences so busy readers immediately know what you need.',
  },
  {
    title: 'Keep subject lines mobile-friendly',
    text: 'Aim for 5–8 clear words so your subject line never gets cut off on Android notification bars.',
  },
  {
    title: 'Use one email per topic',
    text: 'Combining unrelated requests in a single email makes replies slower and easier to miss.',
  },
  {
    title: 'Proofread names before hitting send',
    text: 'Double-check the spelling of the recipient’s name, title, and any attached dates or links.',
  },
  {
    title: 'End with a clear next step',
    text: 'Tell the reader exactly what action you need and mention a polite deadline when relevant.',
  },
  {
    title: 'Read it out loud once',
    text: 'Reading a draft aloud helps catch stiff phrasing, missing words, or accidentally blunt sentences.',
  },
];

interface HomePageProps {
  onNavigate: (section: NavSection) => void;
}

interface QuickAction {
  id: NavSection;
  label: string;
  description: string;
  badge: string;
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    id: 'learn',
    label: 'Start Learning',
    description: 'Explore step-by-step lessons on tone, structure, and email etiquette.',
    badge: '6 Lessons',
  },
  {
    id: 'examples',
    label: 'Browse Examples',
    description: 'View ready-to-use email templates for work, college, and follow-ups.',
    badge: 'Templates',
  },
  {
    id: 'practice',
    label: 'Practice Writing',
    description: 'Try guided prompts and polish your professional writing skills.',
    badge: 'Hands-on',
  },
  {
    id: 'saved',
    label: 'Open Saved',
    description: 'Revisit bookmarked lessons, favorite samples, and saved notes.',
    badge: 'Bookmarks',
  },
  {
    id: 'progress',
    label: 'View Progress',
    description: 'Check completed lessons, milestones, and your learning streak.',
    badge: 'Insights',
  },
];

const INTRO_HIGHLIGHTS = [
  {
    title: 'Clear Structure',
    text: 'Learn how to craft strong subject lines, polite openings, concise bodies, and confident sign-offs.',
  },
  {
    title: 'Real-World Ready',
    text: 'Use practical email examples tailored for everyday academic, office, and client communication.',
  },
  {
    title: 'Built for Android',
    text: 'Clean blue-and-white layouts with touch-friendly buttons designed for smooth mobile reading and writing.',
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  const dayIndex = Math.floor(Date.now() / 86400000) % DAILY_TIPS.length;
  const [tipIndex, setTipIndex] = useState(dayIndex);
  const currentTip = DAILY_TIPS[tipIndex];

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % DAILY_TIPS.length);
  };

  return (
    <div className="home-page">
      <section className="hero-card home-hero" aria-labelledby="welcome-title">
        <span className="hero-eyebrow">Welcome to Mailora</span>
        <h2 id="welcome-title" className="hero-title">
          Write confident, professional emails effortlessly
        </h2>
        <p className="hero-desc">
          Mailora is your all-in-one learning companion for clear, polite, and effective email
          communication. Master the fundamentals with bite-sized lessons, practical examples, and
          guided practice—right from your Android phone or desktop.
        </p>
        <div className="hero-cta-row">
          <button
            type="button"
            className="btn-hero-primary"
            onClick={() => onNavigate('learn')}
          >
            Get Started
          </button>
          <button
            type="button"
            className="btn-hero-secondary"
            onClick={() => onNavigate('examples')}
          >
            Explore Examples
          </button>
        </div>
      </section>

      <section className="inbox-card daily-tip-card" aria-labelledby="daily-tip-heading">
        <div className="inbox-toolbar">
          <h3 id="daily-tip-heading" className="inbox-title">
            Daily Writing Tip
          </h3>
          <button type="button" className="copy-btn" onClick={handleNextTip}>
            Next Tip &rarr;
          </button>
        </div>
        <div className="daily-tip-body">
          <span className="qa-badge">
            Tip {tipIndex + 1} of {DAILY_TIPS.length}
          </span>
          <h4 className="daily-tip-title">{currentTip.title}</h4>
          <p className="daily-tip-text">{currentTip.text}</p>
        </div>
      </section>

      <section className="inbox-card home-intro-card" aria-labelledby="intro-heading">
        <div className="inbox-toolbar">
          <h3 id="intro-heading" className="inbox-title">
            About Mailora
          </h3>
          <span className="intro-pill">Smart Email Guide</span>
        </div>
        <div className="intro-grid">
          {INTRO_HIGHLIGHTS.map((item) => (
            <article key={item.title} className="intro-item">
              <h4 className="intro-item-title">{item.title}</h4>
              <p className="intro-item-text">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="inbox-card" aria-labelledby="quick-access-heading">
        <div className="inbox-toolbar">
          <h3 id="quick-access-heading" className="inbox-title">
            Quick Access
          </h3>
          <span className="intro-muted">Jump right in</span>
        </div>
        <div className="quick-access-grid">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action.id}
              type="button"
              className="quick-access-card"
              onClick={() => onNavigate(action.id)}
            >
              <div className="qa-top">
                <span className="qa-label">{action.label}</span>
                <span className="qa-badge">{action.badge}</span>
              </div>
              <p className="qa-desc">{action.description}</p>
              <span className="qa-arrow" aria-hidden="true">
                Open &rarr;
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
