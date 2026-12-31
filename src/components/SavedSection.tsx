import { useEffect, useState } from 'react';
import type { EmailExample } from '../data/examples';
import type { NavSection } from '../data/navigation';
import type { EmailDraft } from '../types/draft';
import type { PersonalNote } from '../types/note';

const NOTES_STORAGE_KEY = 'mailora_personal_notes';

function loadNotes(): PersonalNote[] {
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface SavedSectionProps {
  drafts: EmailDraft[];
  savedExamples: EmailExample[];
  onEditDraft: (id: string) => void;
  onDeleteDraft: (id: string) => void;
  onRemoveExample: (id: string) => void;
  onNavigate: (section: NavSection) => void;
}

export default function SavedSection({
  drafts,
  savedExamples,
  onEditDraft,
  onDeleteDraft,
  onRemoveExample,
  onNavigate,
}: SavedSectionProps) {
  const [notes, setNotes] = useState<PersonalNote[]>(loadNotes);
  const [noteQuery, setNoteQuery] = useState('');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  const handleSaveNote = () => {
    if (!noteTitle.trim() && !noteContent.trim()) return;
    const updatedAt = new Date().toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    if (editingNoteId) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === editingNoteId
            ? { ...n, title: noteTitle.trim() || 'Untitled Note', content: noteContent.trim(), updatedAt }
            : n
        )
      );
      setEditingNoteId(null);
    } else {
      const newNote: PersonalNote = {
        id: `note-${Date.now()}`,
        title: noteTitle.trim() || 'Untitled Note',
        content: noteContent.trim(),
        updatedAt,
      };
      setNotes((prev) => [newNote, ...prev]);
    }
    setNoteTitle('');
    setNoteContent('');
  };

  const handleEditNote = (note: PersonalNote) => {
    setEditingNoteId(note.id);
    setNoteTitle(note.title);
    setNoteContent(note.content);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (editingNoteId === id) {
      setEditingNoteId(null);
      setNoteTitle('');
      setNoteContent('');
    }
  };

  const handleCopyExample = async (example: EmailExample) => {
    const text = `Subject: ${example.subject}\n\n${example.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(example.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === example.id ? null : prev)), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const filteredNotes = notes.filter((n) => {
    const q = noteQuery.trim().toLowerCase();
    return (
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q)
    );
  });

  return (
    <div className="saved-stack">
      <section className="inbox-card" aria-labelledby="personal-notes-heading">
        <div className="inbox-toolbar">
          <h3 id="personal-notes-heading" className="inbox-title">
            Personal Notes ({notes.length})
          </h3>
          <span className="intro-pill">Stored Locally</span>
        </div>

        <div className="notes-body">
          <div className="practice-form">
            <label className="form-field">
              <span className="form-label">Note Title</span>
              <input
                type="text"
                className="form-input"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder="e.g. Favorite sign-offs for professors"
              />
            </label>
            <label className="form-field">
              <span className="form-label">Note</span>
              <textarea
                className="form-textarea form-textarea-sm"
                rows={3}
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Save phrases, reminders, or email tips for quick reference..."
              />
            </label>
            <div className="example-detail-actions">
              <button
                type="button"
                className="action-btn primary"
                onClick={handleSaveNote}
                disabled={!noteTitle.trim() && !noteContent.trim()}
              >
                {editingNoteId ? 'Update Note' : 'Add Note'}
              </button>
              {editingNoteId ? (
                <button
                  type="button"
                  className="action-btn secondary"
                  onClick={() => {
                    setEditingNoteId(null);
                    setNoteTitle('');
                    setNoteContent('');
                  }}
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </div>

          {notes.length > 0 ? (
            <input
              type="search"
              className="form-input"
              value={noteQuery}
              onChange={(e) => setNoteQuery(e.target.value)}
              placeholder="Search your personal notes..."
              aria-label="Search personal notes"
            />
          ) : null}

          {filteredNotes.length === 0 ? (
            <p className="intro-muted" style={{ margin: 0 }}>
              {notes.length === 0
                ? 'No personal notes yet. Add a quick reminder or favorite email phrase above.'
                : 'No notes match your search.'}
            </p>
          ) : (
            <div className="notes-grid">
              {filteredNotes.map((note) => (
                <article key={note.id} className="note-card">
                  <div className="example-card-top">
                    <h4 className="note-card-title">{note.title}</h4>
                    <div className="example-card-mini-actions">
                      <button
                        type="button"
                        className="copy-btn"
                        onClick={() => handleEditNote(note)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="copy-btn danger"
                        onClick={() => handleDeleteNote(note.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <p className="note-card-text">{note.content}</p>
                  <span className="draft-item-meta">Updated {note.updatedAt}</span>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="inbox-card" aria-labelledby="saved-drafts-heading">
        <div className="inbox-toolbar">
          <h3 id="saved-drafts-heading" className="inbox-title">
            Saved Drafts ({drafts.length})
          </h3>
          <button
            type="button"
            className="tab-btn active"
            onClick={() => onNavigate('practice')}
          >
            Write New Draft
          </button>
        </div>
        {drafts.length === 0 ? (
          <div className="section-panel-body">
            <p className="section-panel-text">
              No email drafts saved yet. Head to <strong>Practice</strong> to compose and save your
              first draft.
            </p>
          </div>
        ) : (
          <div className="drafts-panel-body">
            <div className="drafts-list">
              {drafts.map((draft) => (
                <article key={draft.id} className="draft-item">
                  <div className="draft-item-info">
                    <div className="draft-item-subject">
                      {draft.subject.trim() || '(Untitled draft)'}
                    </div>
                    <div className="draft-item-meta">
                      {draft.to.trim() || 'No recipient'} &middot; Updated {draft.updatedAt}
                    </div>
                  </div>
                  <div className="example-card-mini-actions">
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => onEditDraft(draft.id)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="copy-btn danger"
                      onClick={() => onDeleteDraft(draft.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="inbox-card" aria-labelledby="saved-heading">
        <div className="inbox-toolbar">
          <h3 id="saved-heading" className="inbox-title">
            Favorite Emails ({savedExamples.length})
          </h3>
          <button
            type="button"
            className="tab-btn active"
            onClick={() => onNavigate('examples')}
          >
            Browse Examples
          </button>
        </div>
        {savedExamples.length === 0 ? (
          <div className="section-panel-body">
            <p className="section-panel-text">
              You have not favorited any examples yet. Open the <strong>Examples</strong> section
              and tap <strong>Save</strong> on any email template to keep it here.
            </p>
          </div>
        ) : (
          <div className="examples-grid">
            {savedExamples.map((item) => (
              <article key={item.id} className="example-card">
                <div className="example-card-top">
                  <span className="qa-badge">{item.category}</span>
                  <div className="example-card-mini-actions">
                    <button
                      type="button"
                      className={`copy-btn${copiedId === item.id ? ' copied' : ''}`}
                      onClick={() => handleCopyExample(item)}
                    >
                      {copiedId === item.id ? 'Copied!' : 'Copy'}
                    </button>
                    <button
                      type="button"
                      className="copy-btn danger"
                      onClick={() => onRemoveExample(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <h4 className="example-card-title">{item.title}</h4>
                <div className="example-subject">
                  <strong>Subject:</strong> {item.subject}
                </div>
                <pre className="example-body">{item.body}</pre>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
