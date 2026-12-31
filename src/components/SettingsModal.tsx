import { useState } from 'react';

export type AppTheme = 'classic-blue' | 'soft-sky' | 'midnight-blue';

const THEME_OPTIONS: { id: AppTheme; label: string; desc: string }[] = [
  {
    id: 'classic-blue',
    label: 'Classic Blue',
    desc: 'Crisp blue and white default theme',
  },
  {
    id: 'soft-sky',
    label: 'Soft Sky',
    desc: 'Gentle sky-tinted light workspace',
  },
  {
    id: 'midnight-blue',
    label: 'Midnight Blue',
    desc: 'Low-glare dark blue mode',
  },
];

interface SettingsModalProps {
  isOpen: boolean;
  theme: AppTheme;
  onChangeTheme: (theme: AppTheme) => void;
  stats: {
    savedExamples: number;
    drafts: number;
    completedLessons: number;
  };
  onExportData: () => void;
  onClearAllData: () => void;
  onClose: () => void;
}

export default function SettingsModal({
  isOpen,
  theme,
  onChangeTheme,
  stats,
  onExportData,
  onClearAllData,
  onClose,
}: SettingsModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="inbox-toolbar">
          <h3 id="settings-modal-title" className="inbox-title">
            Settings
          </h3>
          <button type="button" className="copy-btn" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="modal-body">
          <div className="lesson-block">
            <h4 className="lesson-block-title">Theme</h4>
            <div className="theme-options">
              {THEME_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`theme-option-btn${theme === option.id ? ' active' : ''}`}
                  onClick={() => onChangeTheme(option.id)}
                >
                  <span className={`theme-swatch swatch-${option.id}`} aria-hidden="true" />
                  <span className="theme-option-text">
                    <strong>{option.label}</strong>
                    <span>{option.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="lesson-block">
            <h4 className="lesson-block-title">Local Data Management</h4>
            <p className="intro-muted" style={{ margin: '0 0 12px' }}>
              Currently stored on this device: <strong>{stats.completedLessons}</strong> completed
              lessons, <strong>{stats.drafts}</strong> drafts, and{' '}
              <strong>{stats.savedExamples}</strong> favorite examples.
            </p>
            <div className="example-detail-actions">
              <button
                type="button"
                className="action-btn secondary"
                onClick={onExportData}
              >
                Export Data (JSON)
              </button>
              {!confirmReset ? (
                <button
                  type="button"
                  className="copy-btn danger"
                  style={{ minHeight: 44, padding: '0 16px' }}
                  onClick={() => setConfirmReset(true)}
                >
                  Reset Local Data
                </button>
              ) : (
                <div className="example-card-mini-actions">
                  <button
                    type="button"
                    className="copy-btn danger"
                    style={{ minHeight: 44, padding: '0 14px' }}
                    onClick={() => {
                      onClearAllData();
                      setConfirmReset(false);
                    }}
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    className="copy-btn"
                    style={{ minHeight: 44, padding: '0 14px' }}
                    onClick={() => setConfirmReset(false)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
