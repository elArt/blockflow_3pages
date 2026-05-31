import { useEffect, useState, type CSSProperties } from 'react';
import styles from './ProgressStep.module.css';

type ProgressStepProps = {
  onRestart: () => void;
};

export function ProgressStep({ onRestart }: ProgressStepProps) {
  const [progress, setProgress] = useState(0);
  const isComplete = progress === 100;

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setProgress((currentProgress) => {
        if (currentProgress >= 100) {
          window.clearInterval(intervalId);
          return 100;
        }

        return currentProgress + 2;
      });
    }, 40);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className={styles.panel}>
      <div className={styles.body}>
        <div
          className={styles.circleProgress}
          style={{ '--progress-value': `${progress}%` } as CSSProperties}
          aria-label={`Progress ${progress}%`}
        >
          <span>{progress}%</span>
        </div>

        <div className={styles.copy}>
          <strong>
            {isComplete
              ? 'Your plan is ready!'
              : 'Creating something good for you...'}
          </strong>
          <p>
            {isComplete
              ? 'You can start again whenever you want.'
              : 'This will only take a moment - your timer is almost ready.'}
          </p>
        </div>

        <div className={styles.reviewCard}>
          <div className={styles.reviewStars}>★★★★★</div>
          <span>John</span>
          <p>Now it is wonderful! It keeps working on easy and relaxing!</p>
        </div>
      </div>

      <div className={styles.actions}>
        {isComplete && (
          <button
            className={styles.continueButton}
            type="button"
            onClick={onRestart}
          >
            Reset Data
          </button>
        )}
      </div>
    </div>
  );
}
