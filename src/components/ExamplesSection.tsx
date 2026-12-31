import { useState } from 'react';
import { EMAIL_EXAMPLES, type EmailExample, type ExampleCategory } from '../data/examples';

type CategoryFilter = 'All' | ExampleCategory;

const CATEGORY_FILTERS: CategoryFilter[] = [
  'All',
  'Leave Request',
  'Apology',
  'Enquiry',
  'Thank-You',
  'Meeting Request',
  'Job Application',
];

interface ExamplesSectionProps {
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export default function ExamplesSection({ savedIds, onToggleSave }: ExamplesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeExample, setActiveExample] = useState<EmailExample | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleExamples = EMAIL_EXAMPLES.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesQuery =
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.subject.toLowerCase().includes(normalizedQuery) ||
      item.body.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const handleCopy = async (id: string, subject: string, body: string) => {
    const fullText = `Subject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Fallback: ignore if clipboard API is unavailable
    }
  };

  if (activeExample) {
    const isSaved = savedIds.includes(activeExample.id);
    const isCopied = copiedId === activeExample.id;

    return (
      <section className="inbox-card example-detail" aria-labelledby="example-detail-title">
        <div className="inbox-toolbar lesson-reader-bar">
          <button
            type="button"
            className="tab-btn active"
            onClick={() => setActiveExample(null)}
          >
            &larr; All Examples
          </button>
          <span className="qa-badge">{activeExample.category}</span>
        </div>

        <div className="example-detail-body">
          <h3 id="example-detail-title" className="lesson-reader-title">
            {activeExample.title}
          </h3>

          <div className="example-subject">
            <strong>Subject:</strong> {activeExample.subject}
          </div>

          <pre className="example-body example-detail-text">{activeExample.body}</pre>

          <div className="example-detail-actions">
            <button
              type="button"
              className={`action-btn primary${isCopied ? ' copied' : ''}`}
              onClick={() =>
                handleCopy(activeExample.id, activeExample.subject, activeExample.body)
              }
            >
              {isCopied ? 'Copied to Clipboard!' : 'Copy Email'}
            </button>
            <button
              type="button"
              className={`action-btn secondary${isSaved ? ' saved' : ''}`}
              onClick={() => onToggleSave(activeExample.id)}
            >
              {isSaved ? 'Saved' : 'Save Example'}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="inbox-card" aria-labelledby="examples-heading">
      <div className="inbox-toolbar learn-toolbar">
        <h3 id="examples-heading" className="inbox-title">
          Sample Formal Emails
        </h3>
        <div className="filter-tabs level-tabs" role="tablist" aria-label="Filter email examples">
          {CATEGORY_FILTERS.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`tab-btn${selectedCategory === category ? ' active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '14px 18px 0' }}>
        <input
          type="search"
          className="form-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search sample emails by keyword or subject..."
          aria-label="Search sample emails"
        />
      </div>

      <div className="examples-grid">
        {visibleExamples.map((item) => {
          const isSaved = savedIds.includes(item.id);
          return (
            <article key={item.id} className="example-card">
              <div className="example-card-top">
                <span className="qa-badge">{item.category}</span>
                <div className="example-card-mini-actions">
                  <button
                    type="button"
                    className={`copy-btn${isSaved ? ' copied' : ''}`}
                    onClick={() => onToggleSave(item.id)}
                  >
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                  <button
                    type="button"
                    className={`copy-btn${copiedId === item.id ? ' copied' : ''}`}
                    onClick={() => handleCopy(item.id, item.subject, item.body)}
                  >
                    {copiedId === item.id ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
              <h4 className="example-card-title">{item.title}</h4>
              <div className="example-subject">
                <strong>Subject:</strong> {item.subject}
              </div>
              <pre className="example-body">{item.body}</pre>
              <button
                type="button"
                className="lesson-open-btn"
                onClick={() => setActiveExample(item)}
              >
                Open Example Page &rarr;
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
