import { useState } from "react";

/**
 * The template's multi-step "add" forms (script.js `initWizard`): one panel per step, a step
 * indicator you can click back through, and Back / Continue in the sticky footer. The last
 * step's Continue runs `onComplete`.
 */
export function useWizard(steps: number, onComplete: () => void) {
  const [step, setStep] = useState(1);

  const goToStep = (next: number) => {
    if (next < 1 || next > steps) return;
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    step,
    steps,
    isFirst: step === 1,
    isLast: step === steps,
    goToStep,
    back: () => goToStep(step - 1),
    next: () => (step === steps ? onComplete() : goToStep(step + 1)),
  };
}

export type WizardState = ReturnType<typeof useWizard>;
