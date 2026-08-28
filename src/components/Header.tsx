import styles from './Header.module.css';
import type { Decision } from '../types';

interface HeaderProps {
  decisions: Decision[];
  onAdd: () => void;
  onBack: () => void;
}

export default function Header({ decisions, onAdd, onBack }: HeaderProps) {
  const active = decisions.filter(d => d.status === 'active').length;

  return (
    <header className={styles.header}>
      <div className={styles.header__left}>
        <button className={styles.header__back} onClick={onBack} aria-label="Back to site">
          Back
        </button>
        <span className={styles.header__sep} />
        <span className={styles.header__brand}>Decision Log</span>
        <span className={styles.header__count}>
          {decisions.length} decisions / {active} active
        </span>
      </div>
      <button className="btn btn--primary" onClick={onAdd} id="add-decision-btn">
        + New decision
      </button>
    </header>
  );
}
