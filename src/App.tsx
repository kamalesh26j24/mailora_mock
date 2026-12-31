import { useEffect, useState } from 'react';
import ExamplesSection from './components/ExamplesSection';
import HomePage from './components/HomePage';
import LearnSection from './components/LearnSection';
import { MobileBottomNav, SidebarNav } from './components/Navigation';
import PracticeSection from './components/PracticeSection';
import { EMAIL_EXAMPLES } from './data/examples';
import { NAV_ITEMS, type NavSection } from './data/navigation';
import type { EmailDraft } from './types/draft';

const SAVED_STORAGE_KEY = 'mailora_saved_examples';
const DRAFTS_STORAGE_KEY = 'mailora_email_drafts';

function loadSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function loadDrafts(): EmailDraft[] {
  try {
    const raw = window.localStorage.getItem(DRAFTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [savedIds, setSavedIds] = useState<string[]>(loadSavedIds);
  const [drafts, setDrafts] = useState<EmailDraft[]>(loadDrafts);
  const [editingDraftId, setEditingDraftId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(drafts));
    } catch {
      // Ignore storage quota errors
    }
  }, [drafts]);

  const toggleSaveExample = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveDraft = (
    data: Omit<EmailDraft, 'id' | 'updatedAt'>,
    existingId?: string | null
  ) => {
    const updatedAt = new Date().toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    if (existingId) {
      setDrafts((prev) =>
        prev.map((d) => (d.id === existingId ? { ...d, ...data, updatedAt } : d))
      );
      return;
    }

    const newDraft: EmailDraft = {
      id: `draft-${Date.now()}`,
      ...data,
      updatedAt,
    };
    setDrafts((prev) => [newDraft, ...prev]);
    setEditingDraftId(newDraft.id);
  };

  const handleDeleteDraft = (id: string) => {
    setDrafts((prev) => prev.filter((d) => d.id !== id));
    if (editingDraftId === id) {
      setEditingDraftId(null);
    }
  };

  const handleEditDraftFromSaved = (id: string) => {
    setEditingDraftId(id);
    setActiveSection('practice');
  };

  const currentItem = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];
  const savedExamples = EMAIL_EXAMPLES.filter((item) => savedIds.includes(item.id));

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            M
          </div>
          <div className="brand-text">
            <h1 className="brand-title">Mailora</h1>
            <span className="brand-subtitle">{currentItem.label}</span>
          </div>
        </div>

        <label className="search-bar" aria-label="Search Mailora">
          <span className="search-icon" aria-hidden="true">
            &#128269;
          </span>
          <input
            className="search-input"
            type="search"
            placeholder="Search lessons, examples, or saved items"
          />
        </label>

        <div className="header-actions">
          <button className="avatar-btn" type="button" aria-label="Account profile">
            KM
          </button>
        </div>
      </header>

      <div className="workspace">
        <SidebarNav
          items={NAV_ITEMS}
          activeSection={activeSection}
          onSelect={setActiveSection}
        />

        <main className="content-grid">
          {activeSection === 'home' ? (
            <HomePage onNavigate={setActiveSection} />
          ) : (
            <>
              <section className="hero-card" aria-labelledby="section-heading">
                <span className="hero-eyebrow">{currentItem.label}</span>
                <h2 id="section-heading" className="hero-title">
                  {currentItem.title}
                </h2>
                <p className="hero-desc">{currentItem.description}</p>
              </section>

              {activeSection === 'learn' ? (
                <LearnSection />
              ) : activeSection === 'examples' ? (
                <ExamplesSection savedIds={savedIds} onToggleSave={toggleSaveExample} />
              ) : activeSection === 'practice' ? (
                <PracticeSection
                  drafts={drafts}
                  editingDraftId={editingDraftId}
                  onSaveDraft={handleSaveDraft}
                  onSelectDraftToEdit={setEditingDraftId}
                  onDeleteDraft={handleDeleteDraft}
                />
              ) : activeSection === 'saved' ? (
                <div className="saved-stack">
                  <section className="inbox-card" aria-labelledby="saved-drafts-heading">
                    <div className="inbox-toolbar">
                      <h3 id="saved-drafts-heading" className="inbox-title">
                        Saved Drafts ({drafts.length})
                      </h3>
                      <button
                        type="button"
                        className="tab-btn active"
                        onClick={() => setActiveSection('practice')}
                      >
                        Write New Draft
                      </button>
                    </div>
                    {drafts.length === 0 ? (
                      <div className="section-panel-body">
                        <p className="section-panel-text">
                          No email drafts saved yet. Head to <strong>Practice</strong> to compose
                          and save your first draft.
                        </p>
                      </div>
                    ) : (
                      <div className="drafts-panel-body">
                        <div className="drafts-list">
                          {drafts.map((draft) => (
                            <article key={draft.id} className="draft-item">
                              <div className="draft-item-info">
                                <div className="draft-item-subject">
                                  {draft.subject.trim() || '(Untitled draft)'}
                                </div>
                                <div className="draft-item-meta">
                                  {draft.to.trim() || 'No recipient'} &middot; Updated{' '}
                                  {draft.updatedAt}
                                </div>
                              </div>
                              <div className="example-card-mini-actions">
                                <button
                                  type="button"
                                  className="copy-btn"
                                  onClick={() => handleEditDraftFromSaved(draft.id)}
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  className="copy-btn danger"
                                  onClick={() => handleDeleteDraft(draft.id)}
                                >
                                  Delete
                                </button>
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>

                  <section className="inbox-card" aria-labelledby="saved-heading">
                    <div className="inbox-toolbar">
                      <h3 id="saved-heading" className="inbox-title">
                        Saved Examples ({savedExamples.length})
                      </h3>
                      <button
                        type="button"
                        className="tab-btn active"
                        onClick={() => setActiveSection('examples')}
                      >
                        Browse Examples
                      </button>
                    </div>
                    {savedExamples.length === 0 ? (
                      <div className="section-panel-body">
                        <p className="section-panel-text">
                          You have not saved any examples yet. Open the Examples section and tap
                          <strong> Save</strong> on any email template to keep it here.
                        </p>
                      </div>
                    ) : (
                      <div className="examples-grid">
                        {savedExamples.map((item) => (
                          <article key={item.id} className="example-card">
                            <div className="example-card-top">
                              <span className="qa-badge">{item.category}</span>
                              <button
                                type="button"
                                className="copy-btn copied"
                                onClick={() => toggleSaveExample(item.id)}
                              >
                                Remove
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
                    )}
                  </section>
                </div>
              ) : (
                <section className="inbox-card section-panel" aria-labelledby="panel-heading">
                  <div className="inbox-toolbar">
                    <h3 id="panel-heading" className="inbox-title">
                      {currentItem.label} Workspace
                    </h3>
                    <button
                      type="button"
                      className="tab-btn active"
                      onClick={() => setActiveSection('home')}
                    >
                      Back to Home
                    </button>
                  </div>
                  <div className="section-panel-body">
                    <p className="section-panel-text">{currentItem.description}</p>
                    <div className="quick-links">
                      {NAV_ITEMS.filter((item) => item.id !== activeSection).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className="quick-link-chip"
                          onClick={() => setActiveSection(item.id)}
                        >
                          Go to {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>
              )}
            </>
          )}
        </main>
      </div>

      <MobileBottomNav
        items={NAV_ITEMS}
        activeSection={activeSection}
        onSelect={setActiveSection}
      />
    </div>
  );
}
