import { useEffect, useRef, useState } from 'react';
import type { Decision, DecisionStatus } from '../types';
import styles from './DecisionModal.module.css';

type FormData = Omit<Decision, 'id'>;

const BLANK: FormData = {
  title:        '',
  context:      '',
  decision:     '',
  rationale:    '',
  consequences: '',
  status:       'active',
  date:         new Date().toISOString().slice(0, 10),
  tags:         [],
  author:       '',
};

interface DecisionModalProps {
  initial?: Decision | null;
  onSave:  (data: FormData) => void;
  onClose: () => void;
}

export default function DecisionModal({ initial, onSave, onClose }: DecisionModalProps) {
  const [form, setForm] = useState<FormData>(initial ? { ...initial } : { ...BLANK });
  const [tagsRaw, setTagsRaw] = useState(initial ? initial.tags.join(', ') : '');
  const firstInputRef = useRef<HTMLInputElement>(null);

  // Focus first field on mount
  useEffect(() => {
    firstInputRef.current?.focus();
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const tags = tagsRaw.split(',').map(t => t.trim()).filter(Boolean);
    onSave({ ...form, tags });
  }

  const isEdit = Boolean(initial);

  return (
    <div
      className={styles.overlay}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      role="presentation"
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Header */}
        <div className={styles.dialog__header}>
          <h2 className={styles.dialog__title} id="modal-title">
            {isEdit ? 'Edit Decision' : 'New Decision'}
          </h2>
          <button
            className={styles.dialog__close}
            onClick={onClose}
            aria-label="Close dialog"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Form */}
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {/* Title */}
          <div className="form-group">
            <label className="form-label" htmlFor="field-title">Title *</label>
            <input
              ref={firstInputRef}
              id="field-title"
              className="form-input"
              type="text"
              required
              placeholder="What was decided?"
              value={form.title}
              onChange={e => set('title', e.target.value)}
            />
          </div>

          {/* Context */}
          <div className="form-group">
            <label className="form-label" htmlFor="field-context">Context</label>
            <textarea
              id="field-context"
              className="form-textarea"
              placeholder="Why was this decision needed? What problem were you solving?"
              value={form.context}
              onChange={e => set('context', e.target.value)}
              rows={3}
            />
          </div>

          {/* Decision */}
          <div className="form-group">
            <label className="form-label" htmlFor="field-decision">Decision</label>
            <textarea
              id="field-decision"
              className="form-textarea"
              placeholder="What exactly was decided?"
              value={form.decision}
              onChange={e => set('decision', e.target.value)}
              rows={3}
            />
          </div>

          {/* Rationale */}
          <div className="form-group">
            <label className="form-label" htmlFor="field-rationale">Rationale</label>
            <textarea
              id="field-rationale"
              className="form-textarea"
              placeholder="Why was this option chosen over alternatives?"
              value={form.rationale}
              onChange={e => set('rationale', e.target.value)}
              rows={3}
            />
          </div>

          {/* Consequences */}
          <div className="form-group">
            <label className="form-label" htmlFor="field-consequences">Consequences & Trade-offs</label>
            <textarea
              id="field-consequences"
              className="form-textarea"
              placeholder="What are the implications, trade-offs, or risks?"
              value={form.consequences}
              onChange={e => set('consequences', e.target.value)}
              rows={2}
            />
          </div>

          {/* Status / Date / Author row */}
          <div className={styles.form__row}>
            <div className="form-group">
              <label className="form-label" htmlFor="field-status">Status</label>
              <select
                id="field-status"
                className="form-select"
                value={form.status}
                onChange={e => set('status', e.target.value as DecisionStatus)}
              >
                <option value="active">Active</option>
                <option value="superseded">Superseded</option>
                <option value="deprecated">Deprecated</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="field-date">Date</label>
              <input
                id="field-date"
                className="form-input"
                type="date"
                value={form.date}
                onChange={e => set('date', e.target.value)}
              />
            </div>
          </div>

          <div className={styles.form__row}>
            <div className="form-group">
              <label className="form-label" htmlFor="field-author">Author</label>
              <input
                id="field-author"
                className="form-input"
                type="text"
                placeholder="e.g. Jane D."
                value={form.author}
                onChange={e => set('author', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="field-tags">Tags (comma-separated)</label>
              <input
                id="field-tags"
                className="form-input"
                type="text"
                placeholder="e.g. frontend, api, tooling"
                value={tagsRaw}
                onChange={e => setTagsRaw(e.target.value)}
              />
            </div>
          </div>

          {/* Footer */}
          <div className={styles.form__footer}>
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              id="modal-save-btn"
              className="btn btn--primary"
              disabled={!form.title.trim()}
            >
              {isEdit ? 'Save Changes' : 'Add Decision'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
