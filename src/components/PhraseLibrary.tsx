import { useMemo, useState } from 'react';

type PhraseCategory = 'Opening' | 'Request' | 'Follow-Up' | 'Apology' | 'Closing';

interface LibraryPhrase {
  id: string;
  category: PhraseCategory;
  phrase: string;
  context: string;
}

const PHRASE_LIBRARY: LibraryPhrase[] = [
  {
    id: 'pl-1',
    category: 'Opening',
    phrase: 'I hope this email finds you well.',
    context: 'Warm, respectful start for formal emails.',
  },
  {
    id: 'pl-2',
    category: 'Opening',
    phrase: 'I am writing to enquire about...',
    context: 'Direct opening for asking questions or details.',
  },
  {
    id: 'pl-3',
    category: 'Opening',
    phrase: 'Thank you for your prompt response regarding...',
    context: 'Polite start when replying to a fast answer.',
  },
  {
    id: 'pl-4',
    category: 'Request',
    phrase: 'Could you please share the updated document by Friday?',
    context: 'Courteous way to request files with a deadline.',
  },
  {
    id: 'pl-5',
    category: 'Request',
    phrase: 'I would greatly appreciate your feedback on the attached draft.',
    context: 'Polite request for review or advice.',
  },
  {
    id: 'pl-6',
    category: 'Request',
    phrase: 'Would it be possible to reschedule our meeting to 3:00 PM?',
    context: 'Respectful way to propose a time change.',
  },
  {
    id: 'pl-7',
    category: 'Follow-Up',
    phrase: 'Following up on my previous email regarding...',
    context: 'Professional reminder on an open thread.',
  },
  {
    id: 'pl-8',
    category: 'Follow-Up',
    phrase: 'Please let me know if you need any additional information.',
    context: 'Helpful nudge that keeps the conversation moving.',
  },
  {
    id: 'pl-9',
    category: 'Apology',
    phrase: 'I sincerely apologize for the delay in getting back to you.',
    context: 'Taking ownership of a late reply.',
  },
  {
    id: 'pl-10',
    category: 'Apology',
    phrase: 'Thank you for your patience and understanding.',
    context: 'Graceful closing after explaining an issue or delay.',
  },
  {
    id: 'pl-11',
    category: 'Closing',
    phrase: 'I look forward to hearing from you soon.',
    context: 'Standard positive sign-off before your name.',
  },
  {
    id: 'pl-12',
    category: 'Closing',
    phrase: 'Best regards, / Sincerely, / Kind regards,',
    context: 'Safe formal closing options for any professional email.',
  },
];

const CATEGORIES: ('All' | PhraseCategory)[] = [
  'All',
  'Opening',
  'Request',
  'Follow-Up',
  'Apology',
  'Closing',
];

export default function PhraseLibrary() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PhraseCategory>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPhrases = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PHRASE_LIBRARY.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.phrase.toLowerCase().includes(q) ||
        item.context.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

  const handleCopy = async (item: LibraryPhrase) => {
    try {
      await navigator.clipboard.writeText(item.phrase);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1600);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <section className="inbox-card" aria-labelledby="phrase-library-heading">
      <div className="inbox-toolbar learn-toolbar">
        <h3 id="phrase-library-heading" className="inbox-title">
          Searchable Phrase Library
        </h3>
        <span className="intro-pill">{filteredPhrases.length} Phrases</span>
      </div>

      <div className="library-body">
        <div className="library-controls">
          <input
            type="search"
            className="form-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search phrases (e.g. apology, deadline, feedback)..."
            aria-label="Search formal email phrases"
          />
          <div className="filter-tabs level-tabs" role="tablist" aria-label="Phrase categories">
            {CATEGORIES.map((category) => (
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

        {filteredPhrases.length === 0 ? (
          <p className="intro-muted" style={{ margin: 0 }}>
            No matching phrases found. Try a different keyword or category.
          </p>
        ) : (
          <div className="library-grid">
            {filteredPhrases.map((item) => (
              <article key={item.id} className="phrase-card">
                <div className="example-card-top">
                  <span className="qa-badge">{item.category}</span>
                  <button
                    type="button"
                    className={`copy-btn${copiedId === item.id ? ' copied' : ''}`}
                    onClick={() => handleCopy(item)}
                  >
                    {copiedId === item.id ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <p className="phrase-text" style={{ fontWeight: 600 }}>
                  {item.phrase}
                </p>
                <p className="phrase-note">{item.context}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
