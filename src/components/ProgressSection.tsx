import { LESSONS } from '../data/lessons';
import type { NavSection } from '../data/navigation';

interface ProgressSectionProps {
  completedLessonIds: string[];
  savedExamplesCount: number;
  draftsCount: number;
  onToggleLesson: (id: string) => void;
  onNavigate: (section: NavSection) => void;
}

export default function ProgressSection({
  completedLessonIds,
  savedExamplesCount,
  draftsCount,
  onToggleLesson,
  onNavigate,
}: ProgressSectionProps) {
  const totalLessons = LESSONS.length;
  const completedCount = completedLessonIds.length;
  const completionPercent = totalLessons
    ? Math.round((completedCount / totalLessons) * 100)
    : 0;

  const badges = [
    { title: 'First Lesson', unlocked: completedCount >= 1 },
    { title: 'Halfway There', unlocked: completionPercent >= 50 },
    { title: 'All Lessons Done', unlocked: completedCount === totalLessons },
    { title: 'Draft Writer', unlocked: draftsCount >= 1 },
    { title: 'Collector', unlocked: savedExamplesCount >= 2 },
  ];

  const activities = [
    {
      label: 'Lessons Completed',
      value: `${completedCount}/${totalLessons}`,
      note: `${completionPercent}% of core lessons done`,
      target: 'learn' as NavSection,
    },
    {
      label: 'Drafts Written',
      value: String(draftsCount),
      note: 'Saved practice email drafts',
      target: 'practice' as NavSection,
    },
    {
      label: 'Favorite Examples',
      value: String(savedExamplesCount),
      note: 'Bookmarked email templates',
      target: 'saved' as NavSection,
    },
  ];

  return (
    <div className="progress-section">
      <section className="inbox-card" aria-labelledby="progress-overview-heading">
        <div className="inbox-toolbar">
          <h3 id="progress-overview-heading" className="inbox-title">
            Learning Overview
          </h3>
          <span className="intro-pill">{completionPercent}% Complete</span>
        </div>

        <div className="progress-body">
          <div className="progress-meter-wrap">
            <div className="review-header-row">
              <span className="review-group-title">Overall Lesson Progress</span>
              <span className="review-group-score">
                {completedCount} of {totalLessons} lessons
              </span>
            </div>
            <div
              className="review-progress-bar"
              role="progressbar"
              aria-valuenow={completionPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="review-progress-fill"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
          </div>

          <div className="progress-stats-grid">
            {activities.map((item) => (
              <button
                key={item.label}
                type="button"
                className="progress-stat-card"
                onClick={() => onNavigate(item.target)}
              >
                <span className="progress-stat-value">{item.value}</span>
                <span className="progress-stat-label">{item.label}</span>
                <span className="progress-stat-note">{item.note}</span>
              </button>
            ))}
          </div>

          <div className="lesson-block">
            <h4 className="lesson-block-title">Milestones &amp; Badges</h4>
            <div className="quick-links">
              {badges.map((badge) => (
                <span
                  key={badge.title}
                  className={`qa-badge${badge.unlocked ? '' : ' locked-badge'}`}
                >
                  {badge.unlocked ? `★ ${badge.title}` : badge.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="inbox-card" aria-labelledby="lesson-tracker-heading">
        <div className="inbox-toolbar">
          <h3 id="lesson-tracker-heading" className="inbox-title">
            Lesson Tracker
          </h3>
          <button
            type="button"
            className="tab-btn active"
            onClick={() => onNavigate('learn')}
          >
            Open Learn
          </button>
        </div>

        <div className="progress-body">
          <div className="tracker-list">
            {LESSONS.map((lesson, index) => {
              const isDone = completedLessonIds.includes(lesson.id);
              return (
                <div
                  key={lesson.id}
                  className={`tracker-item${isDone ? ' done' : ''}`}
                >
                  <div className="tracker-info">
                    <span className="tracker-title">
                      {index + 1}. {lesson.title}
                    </span>
                    <div className="tracker-meta">
                      <span className={`level-badge level-${lesson.level.toLowerCase()}`}>
                        {lesson.level}
                      </span>
                      <span className="lesson-duration">{lesson.duration}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`copy-btn${isDone ? ' copied' : ''}`}
                    onClick={() => onToggleLesson(lesson.id)}
                  >
                    {isDone ? 'Completed ✓' : 'Mark Done'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
