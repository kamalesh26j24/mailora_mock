interface StructurePart {
  step: number;
  name: string;
  description: string;
  example: string;
}

const STRUCTURE_PARTS: StructurePart[] = [
  {
    step: 1,
    name: 'Subject Line',
    description: 'A short, clear headline that tells the reader what your email is about.',
    example: 'Request for Internship Certificate – Aarav Nair',
  },
  {
    step: 2,
    name: 'Salutation (Greeting)',
    description: 'A polite opening that addresses the recipient respectfully by name or title.',
    example: 'Dear Ms. Sharma,',
  },
  {
    step: 3,
    name: 'Opening Line',
    description: 'One brief sentence that sets a friendly, professional tone and states your purpose.',
    example: 'I hope you are doing well. I am writing to request my internship completion certificate.',
  },
  {
    step: 4,
    name: 'Body Paragraph',
    description: 'Share the key details concisely using short sentences or bullet points.',
    example: 'I completed my 6-week frontend internship with the Web Team from May 1 to June 12, 2026.',
  },
  {
    step: 5,
    name: 'Call to Action',
    description: 'Clearly state what you need the reader to do next and any helpful deadline.',
    example: 'Could you please email a signed PDF copy by Friday so I can submit it to my college?',
  },
  {
    step: 6,
    name: 'Sign-Off (Closing)',
    description: 'A respectful closing phrase that matches the formal tone of your message.',
    example: 'Thank you for your time and support. Best regards,',
  },
  {
    step: 7,
    name: 'Signature',
    description: 'Your full name, role or student ID, and phone number or email for easy reply.',
    example: 'Aarav Nair | B.Sc. Computer Science | +91 98765 43210',
  },
];

export default function EmailStructureGuide() {
  return (
    <section className="inbox-card structure-card" aria-labelledby="structure-heading">
      <div className="inbox-toolbar">
        <h3 id="structure-heading" className="inbox-title">
          Formal Email Structure
        </h3>
        <span className="intro-pill">7 Essential Parts</span>
      </div>

      <div className="structure-body">
        <p className="section-panel-text">
          Every strong formal email follows a simple, predictable flow. Use these seven parts to
          keep your messages clear, polite, and easy to read on any screen.
        </p>

        <ol className="structure-list">
          {STRUCTURE_PARTS.map((part) => (
            <li key={part.step} className="structure-item">
              <div className="structure-step" aria-hidden="true">
                {part.step}
              </div>
              <div className="structure-content">
                <h4 className="structure-name">{part.name}</h4>
                <p className="structure-desc">{part.description}</p>
                <div className="structure-example">
                  <span className="structure-example-label">Example:</span>{' '}
                  <span>{part.example}</span>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="sample-email-box" aria-label="Complete formal email example">
          <div className="sample-email-header">
            <span className="sample-email-badge">Complete Example</span>
            <span className="sample-email-subject">
              <strong>Subject:</strong> Request for Internship Certificate – Aarav Nair
            </span>
          </div>
          <div className="sample-email-body">
            <p>Dear Ms. Sharma,</p>
            <p>
              I hope you are doing well. I am writing to request my internship completion
              certificate.
            </p>
            <p>
              I completed my 6-week frontend internship with the Web Team from May 1 to June 12,
              2026. Could you please email a signed PDF copy by Friday so I can submit it to my
              college?
            </p>
            <p>
              Thank you for your time and support.
              <br />
              Best regards,
              <br />
              <strong>Aarav Nair</strong>
              <br />
              B.Sc. Computer Science | +91 98765 43210
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
