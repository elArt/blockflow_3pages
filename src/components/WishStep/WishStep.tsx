
import type { OnboardingData } from '@/types/onboarding';
import styles from './WishStep.module.css';

const wishes = [
  { id: 'wish1', emoji: '🙂', label: 'wish1' },
  { id: 'wish2', emoji: '😊', label: 'wish2' },
  { id: 'wish3', emoji: '✨', label: 'wish3' },
  { id: 'wish4', emoji: '💚', label: 'wish4' },
  { id: 'wish5', emoji: '😌', label: 'wish5' },
];

type WishStepProps = {
  data: OnboardingData;
  onChange: (patch: Partial<OnboardingData>) => void;
  onNext: () => void;
};

export function WishStep({
  data,
  onChange,
  onNext,
}: WishStepProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.body}>
        <h1 className={styles.title}>What is your main wish?</h1>

        <div className={styles.list}>
          {wishes.map((wish) => (
            <button
              key={wish.id}
              className={`${styles.option} ${
                data.wish === wish.id ? styles.selectedOption : ''
              }`}
              type="button"
              onClick={() => onChange({ wish: wish.id })}
            >
              <span>{wish.emoji}</span>
              {wish.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.continueButton}
          type="button"
          disabled={!data.wish}
          onClick={onNext}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
