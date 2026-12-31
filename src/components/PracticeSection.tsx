import { useMemo, useState } from 'react';

interface PracticePrompt {
  id: string;
  title: string;
  scenario: string;
  suggestedTo: string;
  suggestedSubject: string;
}

const PRACTICE_PROMPTS: PracticePrompt[] = [
  {
    id: 'free',
    title: 'Free Practice',
    scenario: 'Write any formal email of your choice and check it against the checklist below.',
    suggestedTo: '',
    suggestedSubject: '',
  },
  {
    id: 'leave',
    title: 'Leave Request',
    scenario: 'Ask your professor or manager for one day of medical leave tomorrow.',
    suggestedTo: 'manager@company.example',
    suggestedSubject: 'Leave Request: Medical Leave for Tomorrow',
  },
  {
    id: 'followup',
    title: 'Interview Follow-Up',
    scenario: 'Thank a recruiter after a frontend internship interview and ask about next steps.',
    suggestedTo: 'hr@mailora.example',
    suggestedSubject: 'Thank You – Frontend Intern Interview',
  },
  {
    id: 'apology',
    title: 'Delay Apology',
    scenario: 'Apologize politely for a delayed report and share the updated delivery time.',
    suggestedTo: 'lead@company.example',
    suggestedSubject: 'Apology for Delay: Weekly Progress Report',
  },
];

export default function PracticeSection() {
  const [selectedPromptId, setSelectedPromptId] = useState<string>('leave');
  const [to, setTo] = useState('manager@company.example');
  const [subject, setSubject] = useState('Leave Request: Medical Leave for Tomorrow');
  const [body, setBody] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedPrompt =
    PRACTICE_PROMPTS.find((p) => p.id === selectedPromptId) ?? PRACTICE_PROMPTS[0];

  const handleSelectPrompt = (prompt: PracticePrompt) => {
    setSelectedPromptId(prompt.id);
    setTo(prompt.suggestedTo);
    setSubject(prompt.suggestedSubject);
  };

  const checks = useMemo(() => {
    const trimmedSubject = subject.trim();
    const trimmedBody = body.trim();
    const lowerBody = trimmedBody.toLowerCase();
    const words = trimmedBody ? trimmedBody.split(/\s+/).length : 0;

    return [
      {
        label: 'Clear subject line (at least 4 words)',
        done: trimmedSubject.split(/\s+/).filter(Boolean).length >= 4,
      },
      {
        label: 'Formal greeting (Dear, Hello, Good morning)',
        done: /^(dear|hello|good morning|good afternoon|good evening)\b/.test(lowerBody),
      },
      {
        label: 'Sufficient body length (20+ words)',
        done: words >= 20,
      },
      {
        label: 'Polite language (please, thank, appreciate, kindly)',
        done: /(please|thank|appreciate|kindly|regret|apologize)/.test(lowerBody),
      },
      {
        label: 'Formal closing (regards, sincerely, best, yours)',
        done: /(best regards|kind regards|warm regards|sincerely|yours faithfully|yours truly)/.test(
          lowerBody
        ),
      },
    ];
  }, [subject, body]);

  const completedCount = checks.filter((c) => c.done).length;
  const wordCount = body.trim() ? body.trim().split(/\s+/).length : 0;

  const handleCopyDraft = async () => {
    const text = `To: ${to}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore if clipboard API is unavailable
    }
  };

  const handleClear = () => {
    setBody('');
  };

  return (
    <div className="practice-section">
      <section className="inbox-card" aria-labelledby="practice-heading">
        <div className="inbox-toolbar learn-toolbar">
          <h3 id="practice-heading" className="inbox-title">
            Email Writing Practice
          </h3>
          <span className="intro-pill">
            Checklist: {completedCount}/{checks.length}
          </span>
        </div>

        <div className="practice-body">
          <div className="prompt-chips" role="tablist" aria-label="Practice scenarios">
            {PRACTICE_PROMPTS.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                role="tab"
                aria-selected={selectedPromptId === prompt.id}
                className={`tab-btn${selectedPromptId === prompt.id ? ' active' : ''}`}
                onClick={() => handleSelectPrompt(prompt)}
              >
                {prompt.title}
              </button>
            ))}
          </div>

          <div className="practice-scenario">
            <strong>Scenario:</strong> {selectedPrompt.scenario}
          </div>

          <div className="practice-form">
            <label className="form-field">
              <span className="form-label">To</span>
              <input
                type="email"
                className="form-input"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="recipient@example.com"
              />
            </label>

            <label className="form-field">
              <span className="form-label">Subject</span>
              <input
                type="text"
                className="form-input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Write a clear, specific subject line"
              />
            </label>

            <label className="form-field">
              <span className="form-label">
                Message <span className="form-hint">({wordCount} words)</span>
              </span>
              <textarea
                className="form-textarea"
                rows={8}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={'Dear Ms. Patel,\n\nI am writing to...\n\nThank you for your time.\n\nBest regards,\nYour Name'}
              />
            </label>
          </div>

          <div className="example-detail-actions">
            <button
              type="button"
              className={`action-btn primary${copied ? ' copied' : ''}`}
              onClick={handleCopyDraft}
              disabled={!body.trim() && !subject.trim()}
            >
              {copied ? 'Copied!' : 'Copy Draft'}
            </button>
            <button
              type="button"
              className="action-btn secondary"
              onClick={handleClear}
              disabled={!body}
            >
              Clear Message
            </button>
          </div>

          <div className="lesson-block">
            <h4 className="lesson-block-title">Live Formal Email Checklist</h4>
            <ul className="checklist">
              {checks.map((check) => (
                <li key={check.label} className={`checklist-item${check.done ? ' done' : ''}`}>
                  <span className="check-dot" aria-hidden="true">
                    {check.done ? '✓' : '○'}
                  </span>
                  <span>{check.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
