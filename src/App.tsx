export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            M
          </div>
          <h1 className="brand-title">Mailora</h1>
        </div>
      </header>

      <main className="app-main">
        <section className="welcome-card" aria-labelledby="welcome-heading">
          <span className="welcome-badge">Android-Friendly Web App</span>
          <h2 id="welcome-heading">Welcome to Mailora</h2>
          <p>
            Your fast, responsive email workspace built with React, Vite, and TypeScript.
          </p>
        </section>
      </main>
    </div>
  );
}
