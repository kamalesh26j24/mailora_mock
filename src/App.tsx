import { useState } from 'react';
import ExamplesSection from './components/ExamplesSection';
import HomePage from './components/HomePage';
import LearnSection from './components/LearnSection';
import { MobileBottomNav, SidebarNav } from './components/Navigation';
import { NAV_ITEMS, type NavSection } from './data/navigation';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const currentItem = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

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
                <ExamplesSection />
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
