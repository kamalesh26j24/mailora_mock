import { EMAIL_ABBREVIATIONS } from '../data/abbreviations';

export default function AbbreviationsGuide() {
  return (
    <section className="inbox-card" aria-labelledby="abbr-heading">
      <div className="inbox-toolbar">
        <h3 id="abbr-heading" className="inbox-title">
          Common Email Abbreviations
        </h3>
        <span className="intro-pill">{EMAIL_ABBREVIATIONS.length} Terms</span>
      </div>

      <div className="library-body">
        <div className="library-grid">
          {EMAIL_ABBREVIATIONS.map((item) => (
            <article key={item.code} className="phrase-card">
              <div className="example-card-top">
                <span className="qa-badge">{item.code}</span>
                <span className="intro-muted">{item.meaning}</span>
              </div>
              <p className="phrase-note">{item.usage}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
