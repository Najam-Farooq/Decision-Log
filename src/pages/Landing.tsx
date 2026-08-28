import styles from './Landing.module.css';

interface LandingProps {
  onTryDemo: () => void;
}

export default function Landing({ onTryDemo }: LandingProps) {
  return (
    <div className={styles.page}>
      <nav className={styles.nav}>
        <span className={styles.nav__logo}>Decision Log</span>
        <button className={styles.nav__cta} onClick={onTryDemo}>
          Try the demo
        </button>
      </nav>

      <section className={styles.hero}>
        <p className={styles.hero__label}>Built for teams moving fast</p>
        <h1 className={styles.hero__headline}>
          Remember why<br />you decided.
        </h1>
        <p className={styles.hero__description}>
          Decision Log keeps the reasoning behind important product and
          engineering choices visible, searchable, and honest. See what was
          decided, when it happened, who made the call, and whether it still
          stands.
        </p>
        <button className={styles.hero__cta} onClick={onTryDemo} id="hero-cta">
          Try the demo
        </button>
      </section>

      <div className={styles.divider} />

      <section className={styles.preview} aria-label="Product preview">
        <div className={styles.preview__frame}>
          <div className={styles.preview__toolbar}>
            <span className={styles.preview__brand}>Decision Log</span>
            <span className={styles.preview__count}>6 decisions / 4 active</span>
          </div>
          <div className={styles.preview__body}>
            <div className={styles.preview__rail}>
              <span className={styles.preview__railLabel}>Recent decisions</span>
              <button className={`${styles.preview__row} ${styles['preview__row--selected']}`}>
                <span className={styles.preview__rowTitle}>Adopt Vite for the dashboard</span>
                <span className={styles.preview__rowMeta}>Jan 15 / active</span>
              </button>
              <button className={styles.preview__row}>
                <span className={styles.preview__rowTitle}>Keep pricing in Stripe</span>
                <span className={styles.preview__rowMeta}>Jan 11 / active</span>
              </button>
              <button className={styles.preview__row}>
                <span className={styles.preview__rowTitle}>Pause GraphQL migration</span>
                <span className={styles.preview__rowMeta}>Dec 10 / superseded</span>
              </button>
            </div>
            <div className={styles.preview__record}>
              <div className={styles.record__header}>
                <span className={styles.record__code}>ADR-024</span>
                <span className={styles.record__status}>Active</span>
              </div>
              <h2 className={styles.record__title}>Adopt Vite for the dashboard</h2>
              <dl className={styles.record__meta}>
                <div>
                  <dt>Decided</dt>
                  <dd>Jan 15, 2026</dd>
                </div>
                <div>
                  <dt>Owner</dt>
                  <dd>Sarah K.</dd>
                </div>
              </dl>
              <div className={styles.record__section}>
                <span>What changed</span>
                <p>New frontend work ships on React with Vite instead of the older webpack setup.</p>
              </div>
              <div className={styles.record__section}>
                <span>Why it stuck</span>
                <p>Faster local feedback matters more than server rendering for this internal surface.</p>
              </div>
              <div className={styles.record__foot}>
                <span>frontend</span>
                <span>tooling</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.values}>
        <h2 className={styles.values__heading}>The part of the meeting that should survive the meeting</h2>
        <div className={styles.values__grid}>
          <div className={styles.values__item}>
            <h3 className={styles.values__itemTitle}>What was decided</h3>
            <p className={styles.values__itemText}>
              Capture the call in plain language before it dissolves into
              half-remembered threads and calendar lore.
            </p>
          </div>
          <div className={styles.values__item}>
            <h3 className={styles.values__itemTitle}>Why it was decided</h3>
            <p className={styles.values__itemText}>
              Preserve the constraint, trade-off, and timing that made the
              choice sensible then, so it can be judged fairly later.
            </p>
          </div>
          <div className={styles.values__item}>
            <h3 className={styles.values__itemTitle}>Whether it still stands</h3>
            <p className={styles.values__itemText}>
              Mark decisions active, superseded, or deprecated so the team can
              move with the current record, not inherited guesswork.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.bottomCta}>
        <h2 className={styles.bottomCta__heading}>
          Give future teammates the reason, not just the result.
        </h2>
        <p className={styles.bottomCta__sub}>
          Try Decision Log with sample data. No account needed.
        </p>
        <button className={styles.hero__cta} onClick={onTryDemo}>
          Try the demo
        </button>
      </section>

      <footer className={styles.footer}>
        <span>2026 Decision Log</span>
        <span className={styles.footer__sep}>/</span>
        <span>Built for teams that ship.</span>
      </footer>
    </div>
  );
}
