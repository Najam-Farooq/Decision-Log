import { useEffect } from 'react';
import type { Decision } from '../types';
import styles from './DetailDrawer.module.css';

interface DetailDrawerProps {
  decision: Decision;
  onClose:  () => void;
  onEdit:   (d: Decision) => void;
  onDelete: (id: string)  => void;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

const STATUS_LABELS: Record<Decision['status'], string> = {
  active:     'Active',
  superseded: 'Superseded',
  deprecated: 'Deprecated',
};

function Section({ label, icon, text }: { label: string; icon: React.ReactNode; text: string }) {
  if (!text) return null;
  return (
    <div className={styles.section}>
      <div className={styles.section__label}>{icon}{label}</div>
      <p className={styles.section__text}>{text}</p>
    </div>
  );
}

export default function DetailDrawer({ decision, onClose, onEdit, onDelete }: DetailDrawerProps) {
  const { title, context, decision: decided, rationale, consequences, status, date, tags, author } = decision;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      className={styles.overlay}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      role="presentation"
    >
      <aside
        className={styles.drawer}
        role="complementary"
        aria-label="Decision detail"
      >
        {/* Header */}
        <div className={styles.drawer__header}>
          <div className={styles['drawer__header-left']}>
            <span className={`badge badge--${status}`}>{STATUS_LABELS[status]}</span>
            <h2 className={styles.drawer__title}>{title}</h2>
          </div>
          <button className={styles.drawer__close} onClick={onClose} aria-label="Close detail panel">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className={styles.drawer__body}>
          {/* Meta grid */}
          <div className={styles['meta-grid']}>
            <div className={styles['meta-item']}>
              <span className={styles['meta-item__label']}>Date</span>
              <span className={styles['meta-item__value']}>{formatDate(date)}</span>
            </div>
            <div className={styles['meta-item']}>
              <span className={styles['meta-item__label']}>Author</span>
              <span className={styles['meta-item__value']}>{author || '-'}</span>
            </div>
            <div className={styles['meta-item']}>
              <span className={styles['meta-item__label']}>Status</span>
              <span className={styles['meta-item__value']}>{STATUS_LABELS[status]}</span>
            </div>
          </div>

          <div className={styles.divider} />

          <Section
            label="Context"
            icon={<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>}
            text={context}
          />
          <Section
            label="Decision"
            icon={<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>}
            text={decided}
          />
          <Section
            label="Rationale"
            icon={<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>}
            text={rationale}
          />
          <Section
            label="Consequences & Trade-offs"
            icon={<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>}
            text={consequences}
          />

          {tags.length > 0 && (
            <>
              <div className={styles.divider} />
              <div className={styles.section}>
                <div className={styles.section__label}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                    <line x1="7" y1="7" x2="7.01" y2="7"/>
                  </svg>
                  Tags
                </div>
                <div className={styles.tags}>
                  {tags.map(t => <span key={t} className={styles.tag}>#{t}</span>)}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Actions */}
        <div className={styles.drawer__actions}>
          <button
            id="drawer-edit-btn"
            className="btn btn--ghost"
            onClick={() => onEdit(decision)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Edit
          </button>
          <button
            id="drawer-delete-btn"
            className="btn btn--danger"
            onClick={() => { onDelete(decision.id); onClose(); }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            </svg>
            Delete
          </button>
        </div>
      </aside>
    </div>
  );
}
