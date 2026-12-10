/**
 * Visual progress bar, step counter, and compact direct-step navigation controls
 * for the NaiviSense Interactive Product Tour.
 */
function TourProgress({ steps, activeIndex, onSelectStep }) {
  const totalSteps = steps.length;
  const currentStep = steps[activeIndex] || steps[0];
  const progressPercent = Math.round(((activeIndex + 1) / totalSteps) * 100);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[length:var(--sg-text-caption-size)]">
        <span className="font-mono font-semibold text-[var(--sg-accent-blue)]">
          Step {currentStep?.stepNumber || '01'} of {String(totalSteps).padStart(2, '0')}
        </span>
        <span className="text-[var(--sg-text-muted)]">
          {currentStep?.sectionLabel}
        </span>
      </div>

      {/* Linear Progress Track */}
      <div
        role="progressbar"
        aria-label="Product tour progress"
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-valuenow={activeIndex + 1}
        className="sg-tour-progress-track"
      >
        <div
          className="sg-tour-progress-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Compact Numbered Step Pills */}
      <nav aria-label="Tour steps">
        <ol className="sg-tour-step-list">
          {steps.map((step, index) => {
            const isCurrent = index === activeIndex;
            const isCompleted = index < activeIndex;
            return (
              <li key={step.id} className="shrink-0">
                <button
                  type="button"
                  aria-label={`Step ${index + 1}: ${step.title}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => onSelectStep(index)}
                  className={`sg-tour-step-pill ${
                    isCurrent
                      ? 'sg-tour-step-pill--active'
                      : isCompleted
                        ? 'sg-tour-step-pill--completed'
                        : ''
                  }`.trim()}
                >
                  {step.stepNumber}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}

export default TourProgress;
