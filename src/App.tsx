import { useState } from 'react';
import { MobileBottomNav, SidebarNav } from './components/Navigation';
import { NAV_ITEMS, type NavSection } from './data/navigation';

interface PreviewMessage {
  id: string;
  initials: string;
  sender: string;
  subject: string;
  snippet: string;
  time: string;
  unread: boolean;
}

const PREVIEW_MESSAGES: PreviewMessage[] = [
  {
    id: '1',
    initials: 'MT',
    sender: 'Mailora Team',
    subject: 'Welcome to your new blue & white workspace',
    snippet: 'Designed for crisp readability, modern typography, and effortless mobile use on Android.',
    time: '10:42 AM',
    unread: true,
  },
  {
    id: '2',
    initials: 'PD',
    sender: 'Product Design',
    subject: 'Typography & spacing guidelines updated',
    snippet: 'Inter and Plus Jakarta Sans bring clean hierarchy across inbox rows, headers, and cards.',
    time: '9:18 AM',
    unread: true,
  },
  {
    id: '3',
    initials: 'CS',
    sender: 'Cloud Sync',
    subject: 'Your responsive layout is ready',
    snippet: 'Mailora adapts smoothly from compact Android screens to full desktop displays.',
    time: 'Yesterday',
    unread: false,
  },
];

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
          <section className="hero-card" aria-labelledby="section-heading">
            <span className="hero-eyebrow">{currentItem.label}</span>
            <h2 id="section-heading" className="hero-title">
              {currentItem.title}
            </h2>
            <p className="hero-desc">{currentItem.description}</p>
            <div className="hero-stats">
              <div className="stat-pill">
                <span className="stat-value">6</span>
                <span className="stat-label">Sections</span>
              </div>
              <div className="stat-pill">
                <span className="stat-value">{currentItem.label}</span>
                <span className="stat-label">Active Tab</span>
              </div>
              <div className="stat-pill">
                <span className="stat-value">100%</span>
                <span className="stat-label">Responsive</span>
              </div>
            </div>
          </section>

          {activeSection === 'home' ? (
            <section className="inbox-card" aria-labelledby="highlights-heading">
              <div className="inbox-toolbar">
                <h3 id="highlights-heading" className="inbox-title">
                  Recent Highlights
                </h3>
                <div className="filter-tabs" role="tablist" aria-label="Message filters">
                  <button className="tab-btn active" type="button" role="tab" aria-selected="true">
                    All
                  </button>
                  <button className="tab-btn" type="button" role="tab" aria-selected="false">
                    Unread
                  </button>
                </div>
              </div>

              <div className="mail-list">
                {PREVIEW_MESSAGES.map((mail) => (
                  <article
                    key={mail.id}
                    className={`mail-row${mail.unread ? ' unread' : ''}`}
                  >
                    <div className="mail-avatar" aria-hidden="true">
                      {mail.initials}
                    </div>
                    <div className="mail-body">
                      <div className="mail-sender">
                        {mail.unread ? <span className="unread-dot" aria-label="Unread" /> : null}
                        <span>{mail.sender}</span>
                      </div>
                      <div className="mail-subject">{mail.subject}</div>
                      <div className="mail-snippet">{mail.snippet}</div>
                    </div>
                    <time className="mail-meta">{mail.time}</time>
                  </article>
                ))}
              </div>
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
