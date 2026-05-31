'use client';

import { useState, useEffect, use } from 'react';
import { OnboardingLayout } from '@/components/OnboardingLayout/OnboardingLayout';
import { ProgressStep } from '@/components/ProgressStep/ProgressStep';
import { WeightStep } from '@/components/WeightStep/WeightStep';
import { WishStep } from '@/components/WishStep/WishStep';
import type { OnboardingData } from '@/types/onboarding';

const totalSteps = 3;

const initialData: OnboardingData = {
  wish: '',
  weight: '',
  unit: 'lbs',
};

const storageKey = 'onboarding-state';

type StoredOnboardingState = {
  step: number;
  data: OnboardingData;
};


export default function Home() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [step, setStep] = useState(1);
  const [data, setData] = useState<OnboardingData>(initialData);

  useEffect(() => {
    const savedState = window.localStorage.getItem(storageKey);
    if (savedState) {
      try{
        const parsedState = JSON.parse(savedState) as StoredOnboardingState;
        if (parsedState.step >= 1 && parsedState.step <= totalSteps) {
          setStep(parsedState.step);
        }
        setData({...initialData,...parsedState.data});

      }catch{
        window.localStorage.removeItem(storageKey);
      }
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    window.localStorage.setItem(
      storageKey,
      JSON.stringify({
        step,
        data,
      } as StoredOnboardingState)
    );
  }, [step, data, isHydrated]);


  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep((currentStep) => currentStep + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((currentStep) => currentStep - 1);
    }
  };

  const updateData = (patch: Partial<OnboardingData>) => {
    setData((currentData) => ({ ...currentData, ...patch }));
  };

  const handleRestart = () => {
    setStep(1);
    setData(initialData);
    window.localStorage.removeItem(storageKey);
  };

  return (
    <OnboardingLayout
      progress={progress}
      canGoBack={step > 1}
      onBack={handleBack}
    >
      {step === 1 && (
        <WishStep
          data={data}
          onChange={updateData}
          onNext={handleNext}
        />
      )}

      {step === 2 && (
        <WeightStep data={data} onChange={updateData} onNext={handleNext} />
      )}

      {step === 3 && <ProgressStep onRestart={handleRestart} />}
    </OnboardingLayout>
  );
}
