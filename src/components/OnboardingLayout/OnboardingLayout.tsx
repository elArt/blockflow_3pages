import styles from './OnboardingLayout.module.css';

type OnboardingLayoutProps = {
  children: React.ReactNode;
  progress: number;
  canGoBack: boolean;
  onBack: () => void;
};

export function OnboardingLayout({
  children,
  progress,
  canGoBack,
  onBack,
}: OnboardingLayoutProps) {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <header className={styles.header}>
          <button
            className={styles.backButton}
            type="button"
            aria-label="Go back"
            onClick={onBack}
            disabled={!canGoBack}
          >
            ‹
          </button>

          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${progress}%` }}
            />
          </div>
        </header>

        <div className={styles.content}>{children}</div>
      </section>
    </main>
  );
}
