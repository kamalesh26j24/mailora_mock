interface ToneRewrite {
  situation: string;
  blunt: string;
  polite: string;
}

const TONE_REWRITES: ToneRewrite[] = [
  {
    situation: 'Requesting information',
    blunt: 'Send me the project files today.',
    polite: 'Could you please share the project files by the end of the day?',
  },
  {
    situation: 'Correcting a mistake',
    blunt: 'You put the wrong date in the report.',
    polite: 'I noticed the date in section two may need a quick update—could we confirm whether it should be Jan 12?',
  },
  {
    situation: 'Setting boundaries',
    blunt: 'I cannot do this right now.',
    polite: 'I am focused on the client launch today, so I can start on this first thing tomorrow morning.',
  },
  {
    situation: 'Following up',
    blunt: 'Why haven’t you replied yet?',
    polite: 'Just checking in on my previous note—please let me know if you need any additional details from my side.',
  },
];

const COMMUNICATION_PRINCIPLES = [
  {
    title: 'Respect the reader’s time',
    text: 'Keep sentences concise, state the purpose early, and avoid unnecessary filler.',
  },
  {
    title: 'Stay calm and solution-focused',
    text: 'Even when reporting an issue, focus on what can be done next instead of assigning blame.',
  },
  {
    title: 'Be courteous, not passive',
    text: 'Words like "please", "thank you", and "could you" show respect while keeping requests clear.',
  },
];

export default function PoliteToneGuide() {
  return (
    <section className="inbox-card" aria-labelledby="polite-tone-heading">
      <div className="inbox-toolbar">
        <h3 id="polite-tone-heading" className="inbox-title">
          Polite Language &amp; Professional Communication
        </h3>
        <span className="intro-pill">Tone Guide</span>
      </div>

      <div className="tone-guide-body">
        <p className="section-panel-text">
          Professional communication balances clarity with kindness. A polite tone helps your
          emails feel respectful, builds trust, and makes people more willing to respond promptly.
        </p>

        <div className="tone-principles">
          {COMMUNICATION_PRINCIPLES.map((item) => (
            <article key={item.title} className="intro-item">
              <h4 className="intro-item-title">{item.title}</h4>
              <p className="intro-item-text">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="rewrite-list">
          {TONE_REWRITES.map((item) => (
            <article key={item.situation} className="rewrite-card">
              <div className="rewrite-situation">{item.situation}</div>
              <div className="comparison-grid">
                <div className="comparison-card avoid">
                  <span className="comparison-label">Too Blunt</span>
                  <p>{item.blunt}</p>
                </div>
                <div className="comparison-card better">
                  <span className="comparison-label">Polite &amp; Professional</span>
                  <p>{item.polite}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
