import { useEffect, useState } from 'react';
import ExamplesSection from './components/ExamplesSection';
import HomePage from './components/HomePage';
import LearnSection from './components/LearnSection';
import PracticeSection from './components/PracticeSection';
import { MobileBottomNav, SidebarNav } from './components/Navigation';
import { EMAIL_EXAMPLES } from './data/examples';
import { NAV_ITEMS, type NavSection } from './data/navigation';

const SAVED_STORAGE_KEY = 'mailora_saved_examples';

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

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [savedIds, setSavedIds] = useState<string[]>(loadSavedIds);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  const toggleSaveExample = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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
                <PracticeSection />
              ) : activeSection === 'saved' ? (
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
