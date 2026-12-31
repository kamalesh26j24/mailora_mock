import { useState } from 'react';
import { EMAIL_EXAMPLES, type ExampleCategory } from '../data/examples';

type CategoryFilter = 'All' | ExampleCategory;

const CATEGORY_FILTERS: CategoryFilter[] = [
  'All',
  'Leave Request',
  'Apology',
  'Enquiry',
  'Thank-You',
];

export default function ExamplesSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleExamples =
    selectedCategory === 'All'
      ? EMAIL_EXAMPLES
      : EMAIL_EXAMPLES.filter((item) => item.category === selectedCategory);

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

      <div className="examples-grid">
        {visibleExamples.map((item) => (
          <article key={item.id} className="example-card">
            <div className="example-card-top">
              <span className="qa-badge">{item.category}</span>
              <button
                type="button"
                className={`copy-btn${copiedId === item.id ? ' copied' : ''}`}
                onClick={() => handleCopy(item.id, item.subject, item.body)}
              >
                {copiedId === item.id ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <h4 className="example-card-title">{item.title}</h4>
            <div className="example-subject">
              <strong>Subject:</strong> {item.subject}
            </div>
            <pre className="example-body">{item.body}</pre>
          </article>
        ))}
      </div>
    </section>
  );
}
