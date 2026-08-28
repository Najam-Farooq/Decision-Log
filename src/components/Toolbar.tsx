import type { DecisionStatus } from '../types';
import styles from './Toolbar.module.css';

type FilterValue = 'all' | DecisionStatus;

interface ToolbarProps {
  search: string;
  onSearchChange: (v: string) => void;
  filter: FilterValue;
  onFilterChange: (v: FilterValue) => void;
  resultCount: number;
  totalCount: number;
}

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: 'All',         value: 'all' },
  { label: 'Active',      value: 'active' },
  { label: 'Superseded',  value: 'superseded' },
  { label: 'Deprecated',  value: 'deprecated' },
];

export default function Toolbar({
  search,
  onSearchChange,
  filter,
  onFilterChange,
  resultCount,
  totalCount,
}: ToolbarProps) {
  return (
    <div className={styles.toolbar}>
      {/* Search */}
      <div className={styles['toolbar__search-wrap']}>
        <span className={styles['toolbar__search-icon']}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35" strokeLinecap="round"/>
          </svg>
        </span>
        <input
          id="search-input"
          type="search"
          className={`form-input ${styles['toolbar__search']}`}
          placeholder="Search decisions..."
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          aria-label="Search decisions"
        />
      </div>

      {/* Status filters */}
      <div className={styles.toolbar__filters} role="group" aria-label="Filter by status">
        {FILTERS.map(f => (
          <button
            key={f.value}
            id={`filter-${f.value}`}
            className={[
              styles['filter-btn'],
              styles[`filter-btn--${f.value}`],
              filter === f.value ? styles.active : '',
            ].join(' ')}
            onClick={() => onFilterChange(f.value)}
            aria-pressed={filter === f.value}
          >
            {f.label}
          </button>
        ))}
      </div>

      <span className={styles.toolbar__count}>
        {resultCount} of {totalCount}
      </span>
    </div>
  );
}
