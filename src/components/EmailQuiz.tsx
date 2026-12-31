import { useState } from 'react';
import { EMAIL_QUIZ } from '../data/quiz';

export default function EmailQuiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = EMAIL_QUIZ.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  const handleSelect = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <section className="inbox-card" aria-labelledby="quiz-heading">
      <div className="inbox-toolbar learn-toolbar">
        <h3 id="quiz-heading" className="inbox-title">
          Quick Etiquette Quiz
        </h3>
        <div className="example-card-mini-actions">
          <span className="intro-pill">
            Score: {correctCount}/{EMAIL_QUIZ.length}
          </span>
          {answeredCount > 0 ? (
            <button type="button" className="copy-btn" onClick={handleReset}>
              Reset
            </button>
          ) : null}
        </div>
      </div>

      <div className="quiz-body">
        {EMAIL_QUIZ.map((q, index) => {
          const selected = answers[q.id];
          const isAnswered = selected !== undefined;
          return (
            <article key={q.id} className="quiz-question-card">
              <h4 className="quiz-question-title">
                {index + 1}. {q.question}
              </h4>
              <div className="quiz-options">
                {q.options.map((opt, optIdx) => {
                  let stateClass = '';
                  if (isAnswered) {
                    if (optIdx === q.correctIndex) stateClass = ' correct';
                    else if (optIdx === selected) stateClass = ' wrong';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`quiz-option-btn${stateClass}`}
                      onClick={() => handleSelect(q.id, optIdx)}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {isAnswered ? (
                <p className="quiz-explanation">{q.explanation}</p>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
