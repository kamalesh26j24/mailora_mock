import { useState } from 'react';
import { LESSONS, type Lesson, type LessonLevel } from '../data/lessons';
import EmailStructureGuide from './EmailStructureGuide';
import AbbreviationsGuide from './AbbreviationsGuide';
import EmailPhrasesGuide from './EmailPhrasesGuide';
import EtiquetteGuide from './EtiquetteGuide';
import PhraseLibrary from './PhraseLibrary';
import PoliteToneGuide from './PoliteToneGuide';
import SubjectLineGuide from './SubjectLineGuide';

type LevelFilter = 'All' | LessonLevel;

const LEVEL_FILTERS: LevelFilter[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

interface LearnSectionProps {
  completedLessonIds: string[];
  onToggleLesson: (id: string) => void;
}

export default function LearnSection({
  completedLessonIds,
  onToggleLesson,
}: LearnSectionProps) {
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>('All');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  const filteredLessons =
    selectedLevel === 'All'
      ? LESSONS
      : LESSONS.filter((lesson) => lesson.level === selectedLevel);

  if (activeLesson) {
    return (
      <section className="inbox-card lesson-reader" aria-labelledby="lesson-reader-title">
        <div className="inbox-toolbar lesson-reader-bar">
          <button
            type="button"
            className="tab-btn active"
            onClick={() => setActiveLesson(null)}
          >
            &larr; All Lessons
          </button>
          <span className={`level-badge level-${activeLesson.level.toLowerCase()}`}>
            {activeLesson.level}
          </span>
        </div>

        <div className="lesson-reader-body">
          <div className="lesson-meta-row">
            <span className="intro-muted">Estimated reading: {activeLesson.duration}</span>
          </div>
          <h3 id="lesson-reader-title" className="lesson-reader-title">
            {activeLesson.title}
          </h3>
          <p className="section-panel-text">{activeLesson.summary}</p>

          <div className="lesson-block">
            <h4 className="lesson-block-title">Key Takeaways</h4>
            <ul className="lesson-points">
              {activeLesson.keyPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="comparison-grid">
            <div className="comparison-card avoid">
              <span className="comparison-label">Avoid</span>
              <p>{activeLesson.avoidExample}</p>
            </div>
            <div className="comparison-card better">
              <span className="comparison-label">Better</span>
              <p>{activeLesson.betterExample}</p>
            </div>
          </div>

          <div className="example-detail-actions">
            <button
              type="button"
              className={`action-btn primary${
                completedLessonIds.includes(activeLesson.id) ? ' copied' : ''
              }`}
              onClick={() => onToggleLesson(activeLesson.id)}
            >
              {completedLessonIds.includes(activeLesson.id)
                ? 'Lesson Completed ✓'
                : 'Mark Lesson Complete'}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="learn-section">
      <section className="inbox-card" aria-labelledby="learn-heading">
        <div className="inbox-toolbar learn-toolbar">
          <h3 id="learn-heading" className="inbox-title">
            Formal Email Lessons
          </h3>
          <div className="filter-tabs level-tabs" role="tablist" aria-label="Filter lessons by level">
            {LEVEL_FILTERS.map((level) => (
              <button
                key={level}
                type="button"
                role="tab"
                aria-selected={selectedLevel === level}
                className={`tab-btn${selectedLevel === level ? ' active' : ''}`}
                onClick={() => setSelectedLevel(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="lesson-grid">
          {filteredLessons.map((lesson, index) => (
            <article key={lesson.id} className="lesson-card">
              <div className="lesson-card-top">
                <span className={`level-badge level-${lesson.level.toLowerCase()}`}>
                  {lesson.level}
                </span>
                <span className="lesson-duration">{lesson.duration}</span>
              </div>
              <h4 className="lesson-card-title">
                {index + 1}. {lesson.title}
              </h4>
              <p className="lesson-card-summary">{lesson.summary}</p>
              <button
                type="button"
                className="lesson-open-btn"
                onClick={() => setActiveLesson(lesson)}
              >
                Read Lesson &rarr;
              </button>
            </article>
          ))}
        </div>
      </section>

      <EmailStructureGuide />
      <SubjectLineGuide />
      <EmailPhrasesGuide />
      <PoliteToneGuide />
      <PhraseLibrary />
      <EtiquetteGuide />
      <AbbreviationsGuide />
    </div>
  );
}
