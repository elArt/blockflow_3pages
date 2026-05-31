import type { OnboardingData, WeightUnit } from '@/types/onboarding';
import styles from './WeightStep.module.css';

type WeightStepProps = {
  data: OnboardingData;
  onChange: (patch: Partial<OnboardingData>) => void;
  onNext: () => void;
};

const limitsByUnit = {
  lbs: { min: 22, max: 465, label: 'Choose a weight between 22 and 465 lbs.' },
  kg: { min: 10, max: 200, label: 'Choose a weight between 10 and 200 kg.' },
};

export function WeightStep({
  data,
  onChange,
  onNext,
}: WeightStepProps) {
  const { weight, unit } = data;

  const numericWeight = Number(weight);
  const limits = limitsByUnit[unit];
  const hasWeight = weight.trim().length > 0;
  const isWeightValid =
    hasWeight && numericWeight >= limits.min && numericWeight <= limits.max;

  const handleUnitChange = (nextUnit: WeightUnit) => {
    onChange({ unit: nextUnit, weight: '' });
  };

  return (
    <div className={styles.panel}>
      <div className={styles.body}>
        <h1 className={styles.title}>
          What is your <span className={styles.accentText}>goal</span> weight?
        </h1>

        <div className={styles.unitSwitch} aria-label="Weight unit">
          <button
            className={`${styles.unitButton} ${
              unit === 'lbs' ? styles.activeUnitButton : ''
            }`}
            type="button"
            onClick={() => handleUnitChange('lbs')}
          >
            lbs
          </button>
          <button
            className={`${styles.unitButton} ${
              unit === 'kg' ? styles.activeUnitButton : ''
            }`}
            type="button"
            onClick={() => handleUnitChange('kg')}
          >
            kg
          </button>
        </div>

        <label className={styles.weightField}>
          <span className={styles.srOnly}>Goal weight</span>
          <input
            value={weight}
            type="number"
            inputMode="decimal"
            placeholder="Weight"
            onChange={(event) => onChange({ weight: event.target.value })}
          />
          <span>{unit}</span>
        </label>

        <p
          className={`${styles.weightHint} ${
            hasWeight && !isWeightValid ? styles.weightHintError : ''
          }`}
        >
          {limits.label}
        </p>

        <div className={styles.goalCard}>
          <div className={styles.goalCardTitle}>
            <span className={styles.goalIcon} aria-hidden="true">
              ⚖
            </span>
            <strong>Goal: Lose 5% of your weight</strong>
          </div>

          <p>
            Even small, steady changes can make a meaningful difference.
            We&apos;ll support you with a balanced plan to help you feel lighter,
            healthier, and more confident over time.
          </p>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.continueButton}
          type="button"
          disabled={!isWeightValid}
          onClick={onNext}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
