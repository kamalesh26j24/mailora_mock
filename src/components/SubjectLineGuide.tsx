interface SubjectLineTip {
  category: string;
  rule: string;
  weak: string;
  strong: string;
}

const SUBJECT_LINE_TIPS: SubjectLineTip[] = [
  {
    category: 'Job Application',
    rule: 'Include the exact job title and your full name so recruiters can find you fast.',
    weak: 'Applying for job',
    strong: 'Application: Frontend Developer Intern – Kamalesh M.',
  },
  {
    category: 'Meeting Request',
    rule: 'State the topic and proposed day or timeframe right in the subject.',
    weak: 'Meeting?',
    strong: 'Meeting Request: Project Roadmap Review – Thursday 11 AM',
  },
  {
    category: 'College / Academic',
    rule: 'Add the course or department and your roll number for quick identification.',
    weak: 'Leave request',
    strong: 'Leave Request: Medical Leave (Jan 5–6) – Roll No. 24CS018',
  },
  {
    category: 'Follow-Up',
    rule: 'Reference the previous conversation or document instead of writing "Checking in".',
    weak: 'Just following up',
    strong: 'Follow-Up: Feedback on Revised Marketing Deck',
  },
  {
    category: 'Deadline / Action Needed',
    rule: 'Put the required action first and include the exact due date.',
    weak: 'URGENT PLEASE READ',
    strong: 'Action Needed: Sign Vendor Agreement by Friday, 5 PM',
  },
  {
    category: 'Thank-You Note',
    rule: 'Mention the event or interview clearly so the sender immediately remembers you.',
    weak: 'Thanks!',
    strong: 'Thank You – Software Engineer Interview (Dec 30)',
  },
];

const QUICK_RULES = [
  'Keep it short: aim for 5–9 words so it fits cleanly on Android notifications.',
  'Be specific: mention the topic, date, or required action.',
  'Skip ALL CAPS and excessive exclamation marks (!!!).',
  'Match the tone: clear, calm, and respectful.',
];

export default function SubjectLineGuide() {
  return (
    <section className="inbox-card" aria-labelledby="subject-guide-heading">
      <div className="inbox-toolbar">
        <h3 id="subject-guide-heading" className="inbox-title">
          Professional Subject Lines
        </h3>
        <span className="intro-pill">6 Examples</span>
      </div>

      <div className="subject-guide-body">
        <div className="lesson-block">
          <h4 className="lesson-block-title">Quick Formula: [Action/Topic] + [Key Detail/Date]</h4>
          <ul className="lesson-points">
            {QUICK_RULES.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>

        <div className="subject-tip-grid">
          {SUBJECT_LINE_TIPS.map((tip) => (
            <article key={tip.category} className="subject-tip-card">
              <div className="subject-tip-category">{tip.category}</div>
              <p className="subject-tip-rule">{tip.rule}</p>
              <div className="subject-compare weak">
                <span className="comparison-label">Weak</span>
                <span>{tip.weak}</span>
              </div>
              <div className="subject-compare strong">
                <span className="comparison-label">Strong</span>
                <span>{tip.strong}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
