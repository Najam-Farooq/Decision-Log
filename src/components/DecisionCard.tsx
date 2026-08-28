import type { Decision } from '../types';
import styles from './DecisionCard.module.css';

interface DecisionCardProps {
  decision: Decision;
  onEdit: (d: Decision) => void;
  onDelete: (id: string) => void;
  onClick: (d: Decision) => void;
}

const STATUS_LABELS: Record<Decision['status'], string> = {
  active:     'Active',
  superseded: 'Superseded',
  deprecated: 'Deprecated',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

export default function DecisionCard({ decision, onEdit, onDelete, onClick }: DecisionCardProps) {
  const { title, context, rationale, status, date, tags, author } = decision;

  return (
    <article
      className={[styles.card, styles[`card--${status}`]].join(' ')}
      onClick={() => onClick(decision)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick(decision)}
      aria-label={`Decision: ${title}`}
    >
      {/* Header */}
      <div className={styles.card__header}>
        <div className={styles.card__meta}>
          <span className={`badge badge--${status}`}>
            {STATUS_LABELS[status]}
          </span>
        </div>
        <div className={styles.card__actions} onClick={e => e.stopPropagation()}>
          <button
            id={`edit-${decision.id}`}
            className="btn btn--ghost btn--icon"
            onClick={() => onEdit(decision)}
            title="Edit"
            aria-label="Edit decision"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button
            id={`delete-${decision.id}`}
            className="btn btn--danger btn--icon"
            onClick={() => onDelete(decision.id)}
            title="Delete"
            aria-label="Delete decision"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Title */}
      <h2 className={styles.card__title}>{title}</h2>

      {/* Body grid */}
      <div className={styles.card__body}>
        <div className={styles.card__section}>
          <span className={styles['card__section-label']}>Context</span>
          <p className={styles['card__section-text']}>{context}</p>
        </div>
        <div className={styles.card__section}>
          <span className={styles['card__section-label']}>Rationale</span>
          <p className={styles['card__section-text']}>{rationale}</p>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.card__footer}>
        <div className={styles.card__tags}>
          {tags.map(t => (
            <span key={t} className={styles.card__tag}>#{t}</span>
          ))}
        </div>
        <span className={styles.card__byline}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          {formatDate(date)} / {author}
        </span>
      </div>
    </article>
  );
}
