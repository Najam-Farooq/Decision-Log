import type { Decision } from '../types';
import DecisionCard from './DecisionCard';
import styles from './DecisionList.module.css';

interface DecisionListProps {
  decisions: Decision[];
  onEdit:    (d: Decision) => void;
  onDelete:  (id: string) => void;
  onClick:   (d: Decision) => void;
}

export default function DecisionList({ decisions, onEdit, onDelete, onClick }: DecisionListProps) {
  if (decisions.length === 0) {
    return (
      <div className={styles.empty} role="status">
        <span className={styles.empty__icon} aria-hidden="true">--</span>
        <h3 className={styles.empty__title}>No decisions found</h3>
        <p className={styles.empty__subtitle}>
          Try a different search term or filter, or add your first decision using the button above.
        </p>
      </div>
    );
  }

  return (
    <main className={styles.grid} id="decisions-grid" aria-label="Decision list">
      {decisions.map(d => (
        <DecisionCard
          key={d.id}
          decision={d}
          onEdit={onEdit}
          onDelete={onDelete}
          onClick={onClick}
        />
      ))}
    </main>
  );
}
