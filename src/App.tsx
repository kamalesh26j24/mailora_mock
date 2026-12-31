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

const NAV_ITEMS = [
  { id: 'inbox', label: 'Inbox', badge: '2', active: true },
  { id: 'starred', label: 'Starred', active: false },
  { id: 'sent', label: 'Sent', active: false },
  { id: 'drafts', label: 'Drafts', active: false },
  { id: 'archive', label: 'Archive', active: false },
];

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            M
          </div>
          <div className="brand-text">
            <h1 className="brand-title">Mailora</h1>
            <span className="brand-subtitle">Clean Email Workspace</span>
          </div>
        </div>

        <label className="search-bar" aria-label="Search mail">
          <span className="search-icon" aria-hidden="true">
            &#128269;
          </span>
          <input
            className="search-input"
            type="search"
            placeholder="Search messages, senders, or labels"
          />
        </label>

        <div className="header-actions">
          <button className="avatar-btn" type="button" aria-label="Account profile">
            KM
          </button>
        </div>
      </header>

      <div className="workspace">
        <aside className="sidebar" aria-label="Mail folders">
          <button className="compose-btn" type="button">
            <span aria-hidden="true">+</span>
            <span>Compose</span>
          </button>

          <nav className="nav-list">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-item${item.active ? ' active' : ''}`}
              >
                <span className="nav-label">{item.label}</span>
                {item.badge ? <span className="nav-badge">{item.badge}</span> : null}
              </button>
            ))}
          </nav>
        </aside>

        <main className="content-grid">
          <section className="hero-card" aria-labelledby="hero-heading">
            <span className="hero-eyebrow">Professional Blue &amp; White UI</span>
            <h2 id="hero-heading" className="hero-title">
              Clear, focused email built for speed
            </h2>
            <p className="hero-desc">
              A calm blue-and-white interface with modern fonts, generous spacing, and responsive
              layouts crafted for Android phones, tablets, and desktops.
            </p>
            <div className="hero-stats">
              <div className="stat-pill">
                <span className="stat-value">2</span>
                <span className="stat-label">Unread</span>
              </div>
              <div className="stat-pill">
                <span className="stat-value">3</span>
                <span className="stat-label">Messages</span>
              </div>
              <div className="stat-pill">
                <span className="stat-value">100%</span>
                <span className="stat-label">Responsive</span>
              </div>
            </div>
          </section>

          <section className="inbox-card" aria-labelledby="inbox-heading">
            <div className="inbox-toolbar">
              <h3 id="inbox-heading" className="inbox-title">
                Inbox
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
        </main>
      </div>

      <button className="mobile-fab" type="button" aria-label="Compose email">
        +
      </button>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <button className="mobile-nav-btn active" type="button">
          <span>Inbox</span>
        </button>
        <button className="mobile-nav-btn" type="button">
          <span>Starred</span>
        </button>
        <button className="mobile-nav-btn" type="button">
          <span>Sent</span>
        </button>
        <button className="mobile-nav-btn" type="button">
          <span>Drafts</span>
        </button>
      </nav>
    </div>
  );
}
