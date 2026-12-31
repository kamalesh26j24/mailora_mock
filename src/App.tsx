import { useEffect, useState } from 'react';
import ExamplesSection from './components/ExamplesSection';
import HomePage from './components/HomePage';
import LearnSection from './components/LearnSection';
import { MobileBottomNav, SidebarNav } from './components/Navigation';
import PracticeSection from './components/PracticeSection';
import ProgressSection from './components/ProgressSection';
import SavedSection from './components/SavedSection';
import SettingsModal, { type AppTheme } from './components/SettingsModal';
import { EMAIL_EXAMPLES } from './data/examples';
import { NAV_ITEMS, type NavSection } from './data/navigation';
import type { EmailDraft } from './types/draft';

const SAVED_STORAGE_KEY = 'mailora_saved_examples';
const DRAFTS_STORAGE_KEY = 'mailora_email_drafts';
const LESSONS_STORAGE_KEY = 'mailora_completed_lessons';
const THEME_STORAGE_KEY = 'mailora_theme';

function loadTheme(): AppTheme {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'soft-sky' || raw === 'midnight-blue') return raw;
  } catch {
    // Ignore storage errors
  }
  return 'classic-blue';
}

function loadCompletedLessons(): string[] {
  try {
    const raw = window.localStorage.getItem(LESSONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function loadSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function loadDrafts(): EmailDraft[] {
  try {
    const raw = window.localStorage.getItem(DRAFTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [savedIds, setSavedIds] = useState<string[]>(loadSavedIds);
  const [drafts, setDrafts] = useState<EmailDraft[]>(loadDrafts);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(loadCompletedLessons);
  const [editingDraftId, setEditingDraftId] = useState<string | null>(null);
  const [theme, setTheme] = useState<AppTheme>(loadTheme);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [dataResetVersion, setDataResetVersion] = useState(0);
  const [headerSearch, setHeaderSearch] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(drafts));
    } catch {
      // Ignore storage quota errors
    }
  }, [drafts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LESSONS_STORAGE_KEY, JSON.stringify(completedLessonIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedLessonIds]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  const handleExportData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      theme,
      savedExampleIds: savedIds,
      completedLessonIds,
      drafts,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mailora-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearAllData = () => {
    setSavedIds([]);
    setDrafts([]);
    setCompletedLessonIds([]);
    setEditingDraftId(null);
    setDataResetVersion((v) => v + 1);
    try {
      window.localStorage.removeItem(SAVED_STORAGE_KEY);
      window.localStorage.removeItem(DRAFTS_STORAGE_KEY);
      window.localStorage.removeItem(LESSONS_STORAGE_KEY);
      window.localStorage.removeItem('mailora_personal_notes');
    } catch {
      // Ignore storage errors
    }
  };

  const handleHeaderSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = headerSearch.trim().toLowerCase();
    if (!q) return;
    if (q.includes('leave') || q.includes('apolog') || q.includes('enquir') || q.includes('thank')) {
      setActiveSection('examples');
    } else if (q.includes('draft') || q.includes('note') || q.includes('save')) {
      setActiveSection('saved');
    } else if (q.includes('practice') || q.includes('write')) {
      setActiveSection('practice');
    } else if (q.includes('progress') || q.includes('track')) {
      setActiveSection('progress');
    } else {
      setActiveSection('learn');
    }
  };

  const toggleLessonComplete = (id: string) => {
    setCompletedLessonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSaveExample = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveDraft = (
    data: Omit<EmailDraft, 'id' | 'updatedAt'>,
    existingId?: string | null
  ) => {
    const updatedAt = new Date().toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    if (existingId) {
      setDrafts((prev) =>
        prev.map((d) => (d.id === existingId ? { ...d, ...data, updatedAt } : d))
      );
      return;
    }

    const newDraft: EmailDraft = {
      id: `draft-${Date.now()}`,
      ...data,
      updatedAt,
    };
    setDrafts((prev) => [newDraft, ...prev]);
    setEditingDraftId(newDraft.id);
  };

  const handleDeleteDraft = (id: string) => {
    setDrafts((prev) => prev.filter((d) => d.id !== id));
    if (editingDraftId === id) {
      setEditingDraftId(null);
    }
  };

  const handleEditDraftFromSaved = (id: string) => {
    setEditingDraftId(id);
    setActiveSection('practice');
  };

  const currentItem = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];
  const savedExamples = EMAIL_EXAMPLES.filter((item) => savedIds.includes(item.id));

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            M
          </div>
          <div className="brand-text">
            <h1 className="brand-title">Mailora</h1>
            <span className="brand-subtitle">{currentItem.label}</span>
          </div>
        </div>

        <form className="search-bar" role="search" onSubmit={handleHeaderSearchSubmit}>
          <span className="search-icon" aria-hidden="true">
            &#128269;
          </span>
          <input
            className="search-input"
            type="search"
            value={headerSearch}
            onChange={(e) => setHeaderSearch(e.target.value)}
            placeholder="Search lessons, examples, or saved items"
            aria-label="Search Mailora"
          />
        </form>

        <div className="header-actions">
          <button
            className="settings-btn"
            type="button"
            aria-label="Open settings"
            onClick={() => setSettingsOpen(true)}
          >
            Settings
          </button>
          <button
            className="avatar-btn"
            type="button"
            aria-label="Account profile and settings"
            onClick={() => setSettingsOpen(true)}
          >
            KM
          </button>
        </div>
      </header>

      <div className="workspace">
        <SidebarNav
          items={NAV_ITEMS}
          activeSection={activeSection}
          onSelect={setActiveSection}
        />

        <main className="content-grid">
          {activeSection === 'home' ? (
            <HomePage onNavigate={setActiveSection} />
          ) : (
            <>
              <section className="hero-card" aria-labelledby="section-heading">
                <span className="hero-eyebrow">{currentItem.label}</span>
                <h2 id="section-heading" className="hero-title">
                  {currentItem.title}
                </h2>
                <p className="hero-desc">{currentItem.description}</p>
              </section>

              {activeSection === 'learn' ? (
                <LearnSection
                  completedLessonIds={completedLessonIds}
                  onToggleLesson={toggleLessonComplete}
                />
              ) : activeSection === 'examples' ? (
                <ExamplesSection savedIds={savedIds} onToggleSave={toggleSaveExample} />
              ) : activeSection === 'practice' ? (
                <PracticeSection
                  drafts={drafts}
                  editingDraftId={editingDraftId}
                  onSaveDraft={handleSaveDraft}
                  onSelectDraftToEdit={setEditingDraftId}
                  onDeleteDraft={handleDeleteDraft}
                />
              ) : activeSection === 'saved' ? (
                <SavedSection
                  key={dataResetVersion}
                  drafts={drafts}
                  savedExamples={savedExamples}
                  onEditDraft={handleEditDraftFromSaved}
                  onDeleteDraft={handleDeleteDraft}
                  onRemoveExample={toggleSaveExample}
                  onNavigate={setActiveSection}
                />
              ) : activeSection === 'progress' ? (
                <ProgressSection
                  completedLessonIds={completedLessonIds}
                  savedExamplesCount={savedExamples.length}
                  draftsCount={drafts.length}
                  onToggleLesson={toggleLessonComplete}
                  onNavigate={setActiveSection}
                />
              ) : (
                <section className="inbox-card section-panel" aria-labelledby="panel-heading">
                  <div className="inbox-toolbar">
                    <h3 id="panel-heading" className="inbox-title">
                      {currentItem.label} Workspace
                    </h3>
                    <button
                      type="button"
                      className="tab-btn active"
                      onClick={() => setActiveSection('home')}
                    >
                      Back to Home
                    </button>
                  </div>
                  <div className="section-panel-body">
                    <p className="section-panel-text">{currentItem.description}</p>
                    <div className="quick-links">
                      {NAV_ITEMS.filter((item) => item.id !== activeSection).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className="quick-link-chip"
                          onClick={() => setActiveSection(item.id)}
                        >
                          Go to {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>
              )}
            </>
          )}
        </main>
      </div>

      <MobileBottomNav
        items={NAV_ITEMS}
        activeSection={activeSection}
        onSelect={setActiveSection}
      />

      <SettingsModal
        isOpen={settingsOpen}
        theme={theme}
        onChangeTheme={setTheme}
        stats={{
          savedExamples: savedIds.length,
          drafts: drafts.length,
          completedLessons: completedLessonIds.length,
        }}
        onExportData={handleExportData}
        onClearAllData={handleClearAllData}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
