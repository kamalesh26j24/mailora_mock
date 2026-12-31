import { useEffect, useMemo, useState } from 'react';
import type { EmailDraft } from '../types/draft';
import { estimateReadTime } from '../utils/date';
import EmailQuiz from './EmailQuiz';

interface PracticeSectionProps {
  drafts: EmailDraft[];
  editingDraftId: string | null;
  onSaveDraft: (draft: Omit<EmailDraft, 'id' | 'updatedAt'>, existingId?: string | null) => void;
  onSelectDraftToEdit: (id: string | null) => void;
  onDeleteDraft: (id: string) => void;
}

interface PracticePrompt {
  id: string;
  title: string;
  scenario: string;
  suggestedTo: string;
  suggestedSubject: string;
  suggestedGreeting: string;
  suggestedClosing: string;
  starterBody: string;
}

const PRACTICE_PROMPTS: PracticePrompt[] = [
  {
    id: 'free',
    title: 'Free Practice',
    scenario: 'Write any formal email of your choice using the structured fields below.',
    suggestedTo: '',
    suggestedSubject: '',
    suggestedGreeting: '',
    suggestedClosing: '',
    starterBody:
      'I hope you are doing well. I am writing to share a quick update regarding our upcoming schedule. Could you please confirm whether everything looks good on your side?',
  },
  {
    id: 'leave',
    title: 'Leave Request',
    scenario: 'Ask your professor or manager for one day of medical leave tomorrow.',
    suggestedTo: 'manager@company.example',
    suggestedSubject: 'Leave Request: Medical Leave for Tomorrow',
    suggestedGreeting: 'Dear Ms. Sharma,',
    suggestedClosing: 'Best regards,\nYour Name',
    starterBody:
      'I hope you are doing well. I am writing to request one day of medical leave tomorrow as I am feeling unwell. I will ensure all pending tasks are updated before I return.',
  },
  {
    id: 'followup',
    title: 'Interview Follow-Up',
    scenario: 'Thank a recruiter after a frontend internship interview and ask about next steps.',
    suggestedTo: 'hr@mailora.example',
    suggestedSubject: 'Thank You – Frontend Intern Interview',
    suggestedGreeting: 'Dear Mr. Nair,',
    suggestedClosing: 'Sincerely,\nYour Name',
    starterBody:
      'Thank you very much for speaking with me yesterday about the Frontend Intern role. I truly enjoyed learning about your team and look forward to hearing about the next steps.',
  },
  {
    id: 'apology',
    title: 'Delay Apology',
    scenario: 'Apologize politely for a delayed report and share the updated delivery time.',
    suggestedTo: 'lead@company.example',
    suggestedSubject: 'Apology for Delay: Weekly Progress Report',
    suggestedGreeting: 'Dear Ms. Patel,',
    suggestedClosing: 'Kind regards,\nYour Name',
    starterBody:
      'I sincerely apologize for the delay in sharing the weekly progress report. I am completing the final review now and will send it by 11:00 AM tomorrow. Thank you for your patience.',
  },
];

export default function PracticeSection({
  drafts,
  editingDraftId,
  onSaveDraft,
  onSelectDraftToEdit,
  onDeleteDraft,
}: PracticeSectionProps) {
  const editingDraft = drafts.find((d) => d.id === editingDraftId) ?? null;

  const [selectedPromptId, setSelectedPromptId] = useState<string>('leave');
  const [to, setTo] = useState(editingDraft?.to ?? 'manager@company.example');
  const [subject, setSubject] = useState(
    editingDraft?.subject ?? 'Leave Request: Medical Leave for Tomorrow'
  );
  const [greeting, setGreeting] = useState(editingDraft?.greeting ?? 'Dear Ms. Sharma,');
  const [body, setBody] = useState(editingDraft?.body ?? '');
  const [closing, setClosing] = useState(editingDraft?.closing ?? 'Best regards,\nYour Name');
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const loadDraftIntoForm = (draft: EmailDraft) => {
    onSelectDraftToEdit(draft.id);
    setTo(draft.to);
    setSubject(draft.subject);
    setGreeting(draft.greeting);
    setBody(draft.body);
    setClosing(draft.closing);
    setReviewSubmitted(false);
  };

  useEffect(() => {
    if (!editingDraftId) return;
    const match = drafts.find((d) => d.id === editingDraftId);
    if (match) {
      setTo(match.to);
      setSubject(match.subject);
      setGreeting(match.greeting);
      setBody(match.body);
      setClosing(match.closing);
    }
  }, [editingDraftId, drafts]);

  const handleCancelEdit = () => {
    onSelectDraftToEdit(null);
    setTo('');
    setSubject('');
    setGreeting('');
    setBody('');
    setClosing('');
  };

  const handleSave = () => {
    onSaveDraft({ to, subject, greeting, body, closing }, editingDraftId);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const selectedPrompt =
    PRACTICE_PROMPTS.find((p) => p.id === selectedPromptId) ?? PRACTICE_PROMPTS[0];

  const handleSelectPrompt = (prompt: PracticePrompt) => {
    setSelectedPromptId(prompt.id);
    setTo(prompt.suggestedTo);
    setSubject(prompt.suggestedSubject);
    setGreeting(prompt.suggestedGreeting);
    setClosing(prompt.suggestedClosing);
  };

  const fullEmailBody = useMemo(() => {
    return [greeting.trim(), body.trim(), closing.trim()].filter(Boolean).join('\n\n');
  }, [greeting, body, closing]);

  const reviewGroups = useMemo(() => {
    const trimmedSubject = subject.trim();
    const trimmedGreeting = greeting.trim().toLowerCase();
    const trimmedBody = body.trim();
    const lowerBody = trimmedBody.toLowerCase();
    const trimmedClosing = closing.trim().toLowerCase();
    const bodyWords = trimmedBody ? trimmedBody.split(/\s+/).length : 0;
    const subjectWords = trimmedSubject ? trimmedSubject.split(/\s+/).length : 0;
    const hasShouting = /\b[A-Z]{4,}\b/.test(`${trimmedSubject} ${trimmedBody}`);

    return [
      {
        title: 'Structure',
        items: [
          {
            label: 'Includes a subject line',
            done: trimmedSubject.length > 0,
          },
          {
            label: 'Includes a formal greeting (Dear, Hello, Good morning)',
            done: /^(dear|hello|good morning|good afternoon|good evening)\b/.test(trimmedGreeting),
          },
          {
            label: 'Includes a closing & sign-off (Best regards, Sincerely)',
            done: /(best regards|kind regards|warm regards|sincerely|yours faithfully|yours truly)/.test(
              trimmedClosing
            ),
          },
        ],
      },
      {
        title: 'Clarity',
        items: [
          {
            label: 'Specific subject line (4–10 words)',
            done: subjectWords >= 4 && subjectWords <= 10,
          },
          {
            label: 'Well-developed body (20+ words)',
            done: bodyWords >= 20,
          },
          {
            label: 'Clear purpose or call to action',
            done: /(writing to|request|could you|would you|please let me know|by\s+\w+)/.test(
              lowerBody
            ),
          },
        ],
      },
      {
        title: 'Politeness',
        items: [
          {
            label: 'Uses courteous language (please, thank, appreciate, kindly)',
            done: /(please|thank|appreciate|kindly|regret|apologize)/.test(lowerBody),
          },
          {
            label: 'Avoids ALL-CAPS words',
            done: (trimmedSubject.length > 0 || trimmedBody.length > 0) && !hasShouting,
          },
          {
            label: 'Avoids excessive exclamation marks (!!)',
            done: (trimmedSubject.length > 0 || trimmedBody.length > 0) && !/!{2,}/.test(`${trimmedSubject} ${trimmedBody}`),
          },
        ],
      },
    ];
  }, [subject, greeting, body, closing]);

  const totalChecks = reviewGroups.reduce((sum, g) => sum + g.items.length, 0);
  const completedCount = reviewGroups.reduce(
    (sum, g) => sum + g.items.filter((i) => i.done).length,
    0
  );
  const reviewPercent = totalChecks ? Math.round((completedCount / totalChecks) * 100) : 0;
  const wordCount = body.trim() ? body.trim().split(/\s+/).length : 0;
  const charCount = body.length;
  const readTime = estimateReadTime(fullEmailBody);

  const suggestions = useMemo(() => {
    const tips: { type: 'improve' | 'tone' | 'good'; text: string }[] = [];
    const trimmedSubject = subject.trim();
    const lowerGreeting = greeting.trim().toLowerCase();
    const trimmedBody = body.trim();
    const lowerBody = trimmedBody.toLowerCase();
    const lowerClosing = closing.trim().toLowerCase();

    if (!trimmedSubject) {
      tips.push({
        type: 'improve',
        text: 'Add a clear subject line so the recipient immediately understands the topic.',
      });
    } else if (trimmedSubject.split(/\s+/).length > 10) {
      tips.push({
        type: 'improve',
        text: 'Try shortening your subject line to under 10 words so it fits neatly on mobile screens.',
      });
    }

    if (/^(hey|yo|hi guys)\b/.test(lowerGreeting)) {
      tips.push({
        type: 'tone',
        text: 'Replace casual greetings like "Hey" with "Dear [Name]," or "Hello [Name]," for a formal tone.',
      });
    } else if (!lowerGreeting) {
      tips.push({
        type: 'improve',
        text: 'Start with a polite greeting such as "Dear Ms. Sharma,".',
      });
    }

    if (/\b(u|ur|thx|pls|asap|btw)\b/.test(lowerBody)) {
      tips.push({
        type: 'tone',
        text: 'Swap text abbreviations (u, thx, pls, asap) for full formal words like "you", "thank you", and "please".',
      });
    }

    if (trimmedBody && !/(please|thank|appreciate|kindly|regret|apologize)/.test(lowerBody)) {
      tips.push({
        type: 'tone',
        text: 'Add a courteous phrase such as "Could you please..." or "Thank you for your time."',
      });
    }

    if (trimmedBody && trimmedBody.split(/\s+/).length < 20) {
      tips.push({
        type: 'improve',
        text: 'Expand the body slightly to explain your reason, key details, and desired next step.',
      });
    }

    if (!lowerClosing) {
      tips.push({
        type: 'improve',
        text: 'Finish with a formal sign-off like "Best regards," followed by your name.',
      });
    }

    if (tips.length === 0) {
      tips.push({
        type: 'good',
        text: 'Great work! Your email has a clear structure, polite tone, and strong readability—it looks ready to send.',
      });
    }

    return tips;
  }, [subject, greeting, body, closing]);

  const handleCopyDraft = async () => {
    const text = `To: ${to}\nSubject: ${subject}\n\n${fullEmailBody}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore if clipboard API is unavailable
    }
  };

  const handleClear = () => {
    setGreeting('');
    setBody('');
    setClosing('');
  };

  return (
    <div className="practice-section">
      <section className="inbox-card" aria-labelledby="practice-heading">
        <div className="inbox-toolbar learn-toolbar">
          <h3 id="practice-heading" className="inbox-title">
            Email Writing Practice
          </h3>
          <span className="intro-pill">
            Review: {completedCount}/{totalChecks}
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
            <div className="review-header-row" style={{ marginBottom: 0 }}>
              <span>
                <strong>Scenario:</strong> {selectedPrompt.scenario}
              </span>
              <button
                type="button"
                className="copy-btn"
                onClick={() => setBody(selectedPrompt.starterBody)}
              >
                Insert Starter
              </button>
            </div>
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
              <span className="form-label">Greeting</span>
              <input
                type="text"
                className="form-input"
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                placeholder="e.g. Dear Ms. Sharma,"
              />
            </label>

            <label className="form-field">
              <span className="form-label">
                Body{' '}
                <span className="form-hint">
                  ({wordCount} words &middot; {charCount} chars &middot; ~{readTime} read)
                </span>
              </span>
              <textarea
                className="form-textarea"
                rows={6}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="I hope you are doing well. I am writing to..."
              />
            </label>

            <label className="form-field">
              <span className="form-label">Closing</span>
              <textarea
                className="form-textarea form-textarea-sm"
                rows={2}
                value={closing}
                onChange={(e) => setClosing(e.target.value)}
                placeholder={'Best regards,\nYour Name'}
              />
            </label>
          </div>

          <div className="example-detail-actions">
            <button
              type="button"
              className="action-btn primary"
              onClick={() => setReviewSubmitted(true)}
            >
              Review Email
            </button>
            <button
              type="button"
              className={`action-btn secondary${savedNotice ? ' saved' : ''}`}
              onClick={handleSave}
              disabled={!subject.trim() && !fullEmailBody}
            >
              {savedNotice
                ? 'Draft Saved!'
                : editingDraftId
                ? 'Update Draft'
                : 'Save Draft'}
            </button>
            <button
              type="button"
              className={`action-btn secondary${copied ? ' copied' : ''}`}
              onClick={handleCopyDraft}
              disabled={!fullEmailBody && !subject.trim()}
            >
              {copied ? 'Copied!' : 'Copy Full Email'}
            </button>
            <button
              type="button"
              className="action-btn secondary"
              onClick={handleClear}
              disabled={!greeting && !body && !closing}
            >
              Clear Fields
            </button>
            {editingDraftId ? (
              <button
                type="button"
                className="action-btn secondary"
                onClick={handleCancelEdit}
              >
                Cancel Edit
              </button>
            ) : null}
          </div>

          {reviewSubmitted ? (
            <div className="lesson-block suggestions-card" aria-live="polite">
              <div className="review-header-row">
                <h4 className="lesson-block-title" style={{ margin: 0 }}>
                  Writing Suggestions
                </h4>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => setReviewSubmitted(false)}
                >
                  Dismiss
                </button>
              </div>
              <ul className="suggestion-list">
                {suggestions.map((tip) => (
                  <li key={tip.text} className={`suggestion-item ${tip.type}`}>
                    <span className="suggestion-tag">
                      {tip.type === 'good'
                        ? 'Ready'
                        : tip.type === 'tone'
                        ? 'Tone'
                        : 'Structure'}
                    </span>
                    <span>{tip.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="sample-email-box" aria-label="Live email preview">
            <div className="sample-email-header">
              <span className="sample-email-badge">Live Preview</span>
              <span className="sample-email-subject">
                <strong>Subject:</strong> {subject || 'Your subject line will appear here'}
              </span>
            </div>
            <pre className="sample-email-body practice-preview-text">
              {fullEmailBody || 'Start typing in the Greeting, Body, and Closing fields to preview your email.'}
            </pre>
          </div>

          <div className="lesson-block">
            <div className="review-header-row">
              <h4 className="lesson-block-title" style={{ margin: 0 }}>
                Email Review Checklist
              </h4>
              <span className="review-group-score">{reviewPercent}% Ready</span>
            </div>
            <div className="review-progress-bar" aria-label={`Checklist progress ${reviewPercent}%`}>
              <div
                className="review-progress-fill"
                style={{ width: `${reviewPercent}%` }}
              />
            </div>
            <div className="review-groups-grid">
              {reviewGroups.map((group) => {
                const groupDone = group.items.filter((i) => i.done).length;
                return (
                  <div key={group.title} className="review-group">
                    <div className="review-group-header">
                      <span className="review-group-title">{group.title}</span>
                      <span className="review-group-score">
                        {groupDone}/{group.items.length}
                      </span>
                    </div>
                    <ul className="checklist">
                      {group.items.map((check) => (
                        <li
                          key={check.label}
                          className={`checklist-item${check.done ? ' done' : ''}`}
                        >
                          <span className="check-dot" aria-hidden="true">
                            {check.done ? '✓' : '○'}
                          </span>
                          <span>{check.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="lesson-block">
            <div className="review-header-row">
              <h4 className="lesson-block-title" style={{ margin: 0 }}>
                Saved Drafts ({drafts.length})
              </h4>
            </div>
            {drafts.length === 0 ? (
              <p className="intro-muted" style={{ margin: 0 }}>
                No drafts saved yet. Click <strong>Save Draft</strong> above to store your email.
              </p>
            ) : (
              <div className="drafts-list">
                {drafts.map((draft) => (
                  <article
                    key={draft.id}
                    className={`draft-item${draft.id === editingDraftId ? ' active' : ''}`}
                  >
                    <div className="draft-item-info">
                      <div className="draft-item-subject">
                        {draft.subject.trim() || '(Untitled draft)'}
                      </div>
                      <div className="draft-item-meta">
                        {draft.to.trim() || 'No recipient'} &middot; Updated {draft.updatedAt}
                      </div>
                    </div>
                    <div className="example-card-mini-actions">
                      <button
                        type="button"
                        className="copy-btn"
                        onClick={() => loadDraftIntoForm(draft)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="copy-btn danger"
                        onClick={() => onDeleteDraft(draft.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <EmailQuiz />
    </div>
  );
}
