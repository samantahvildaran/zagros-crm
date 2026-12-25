import type { WizardState } from "../../hooks/useWizard";

interface WizardStepsProps {
  wizard: WizardState;
  // One label per step, in order.
  labels: string[];
}

/** The add forms' step indicator: a numbered dot per step, ticked once you pass it. */
const WizardSteps = ({ wizard, labels }: WizardStepsProps) => (
  <div className="flex items-center">
    {labels.map((label, index) => {
      const step = index + 1;
      const done = step < wizard.step;
      const current = step === wizard.step;
      return (
        <div key={label} className="contents">
          {index > 0 && <div className="flex-1 h-px mx-3 u-background-border-default" />}
          <button
            type="button"
            className="flex items-center gap-2 wizard-step-nav"
            onClick={() => wizard.goToStep(step)}
            aria-current={current ? "step" : undefined}
          >
            <span
              className={`grid place-items-center size-7 rounded-full text-[12px] font-bold ${
                done || current
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
            >
              {done ? <i className="icon-check text-[11px]" /> : step}
            </span>
            <span
              className={`text-[12.5px] ${
                current ? "font-semibold" : done ? "" : "u-color-text-tertiary"
              }`}
            >
              {label}
            </span>
          </button>
        </div>
      );
    })}
  </div>
);

export default WizardSteps;
