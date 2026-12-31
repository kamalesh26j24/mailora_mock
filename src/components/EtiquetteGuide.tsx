import { ETIQUETTE_RULES } from '../data/etiquette';

export default function EtiquetteGuide() {
  return (
    <section className="inbox-card" aria-labelledby="etiquette-heading">
      <div className="inbox-toolbar">
        <h3 id="etiquette-heading" className="inbox-title">
          Email Etiquette: Do&apos;s &amp; Don&apos;ts
        </h3>
        <span className="intro-pill">Quick Guide</span>
      </div>

      <div className="tone-guide-body">
        <div className="rewrite-list">
          {ETIQUETTE_RULES.map((rule) => (
            <div key={rule.doText} className="comparison-grid">
              <div className="comparison-card better">
                <span className="comparison-label">Do</span>
                <p>{rule.doText}</p>
              </div>
              <div className="comparison-card avoid">
                <span className="comparison-label">Don&apos;t</span>
                <p>{rule.dontText}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
