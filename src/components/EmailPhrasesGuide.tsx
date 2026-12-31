import { useState } from 'react';

type PhraseTab = 'greetings' | 'openings' | 'closings' | 'signatures';

interface PhraseItem {
  phrase: string;
  whenToUse: string;
  avoid?: string;
}

const TAB_LABELS: { id: PhraseTab; label: string }[] = [
  { id: 'greetings', label: 'Greetings' },
  { id: 'openings', label: 'Openings' },
  { id: 'closings', label: 'Closings' },
  { id: 'signatures', label: 'Signatures' },
];

const PHRASE_DATA: Record<PhraseTab, { tip: string; items: PhraseItem[] }> = {
  greetings: {
    tip: 'Match your greeting to your relationship with the recipient. Always use a comma after the name.',
    items: [
      {
        phrase: 'Dear Ms. Patel,',
        whenToUse: 'Best for formal emails, job applications, or first-time outreach when you know the name.',
        avoid: 'Hey Patel',
      },
      {
        phrase: 'Dear Hiring Manager,',
        whenToUse: 'Use when applying to a role and no specific recruiter name is listed.',
        avoid: 'To Whom It May Concern (feels dated)',
      },
      {
        phrase: 'Hello Team,',
        whenToUse: 'Clear, polite greeting for group emails to colleagues or classmates.',
        avoid: 'Yo guys',
      },
    ],
  },
  openings: {
    tip: 'Start with a polite line, then state your reason for writing in the very next sentence.',
    items: [
      {
        phrase: 'I hope this email finds you well. I am writing to...',
        whenToUse: 'Classic, respectful opening for formal requests or external contacts.',
      },
      {
        phrase: 'Thank you for your prompt reply regarding...',
        whenToUse: 'Warm opening when continuing an active email thread.',
      },
      {
        phrase: 'Following up on our conversation on Tuesday...',
        whenToUse: 'Direct, professional opening after a meeting, call, or interview.',
      },
    ],
  },
  closings: {
    tip: 'Choose a closing that reflects the same formality as your opening greeting.',
    items: [
      {
        phrase: 'Sincerely,',
        whenToUse: 'Most formal closing for official letters, applications, and academic emails.',
      },
      {
        phrase: 'Best regards,',
        whenToUse: 'Reliable everyday professional closing for work and college emails.',
      },
      {
        phrase: 'Thank you for your time and assistance.',
        whenToUse: 'Pair right before your sign-off whenever you are making a request.',
      },
    ],
  },
  signatures: {
    tip: 'Keep signatures short (3–4 lines) with just the details someone needs to identify or call you.',
    items: [
      {
        phrase: 'Aarav Nair\nB.Sc. Computer Science | Roll No. 24CS018\n+91 98765 43210',
        whenToUse: 'Clean student signature for professors, mentors, and college offices.',
      },
      {
        phrase: 'Priya Menon\nFrontend Developer, Mailora\npriya@mailora.example | +91 98765 43210',
        whenToUse: 'Concise workplace signature for colleagues, managers, and clients.',
      },
      {
        phrase: 'Kamalesh M.\nFrontend Intern Applicant\nlinkedin.com/in/kamalesh | +91 98765 43210',
        whenToUse: 'Simple applicant signature for job and internship outreach.',
      },
    ],
  },
};

export default function EmailPhrasesGuide() {
  const [activeTab, setActiveTab] = useState<PhraseTab>('greetings');
  const current = PHRASE_DATA[activeTab];

  return (
    <section className="inbox-card" aria-labelledby="phrases-guide-heading">
      <div className="inbox-toolbar learn-toolbar">
        <h3 id="phrases-guide-heading" className="inbox-title">
          Greetings, Openings, Closings &amp; Signatures
        </h3>
        <div className="filter-tabs level-tabs" role="tablist" aria-label="Email phrase categories">
          {TAB_LABELS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="phrases-body">
        <p className="section-panel-text">{current.tip}</p>

        <div className="phrases-grid">
          {current.items.map((item) => (
            <article key={item.phrase} className="phrase-card">
              <pre className="phrase-text">{item.phrase}</pre>
              <p className="phrase-note">{item.whenToUse}</p>
              {item.avoid ? (
                <span className="phrase-avoid">
                  <strong>Avoid:</strong> {item.avoid}
                </span>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
