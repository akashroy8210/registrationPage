import './Stepper.css';

const STEPS = [
  { id: 1, label: 'Student 1' },
  { id: 2, label: 'Student 2' },
  { id: 3, label: 'Team' },
  { id: 4, label: 'Review' },
  { id: 5, label: 'Payment' },
];


function StepIndicator({ stepNumber, isCompleted, isActive }) {
  const stateClass = isCompleted
    ? 'is-completed'
    : isActive
      ? 'is-active'
      : 'is-upcoming';

  return (
    <span className={`step-circle ${stateClass}`} aria-hidden="true">
      {isCompleted ? '✓' : stepNumber}
    </span>
  );
}

export function DesktopSidebar({ currentStep, isSuccess, onOpenInstructions }) {
  return (
    <aside className="reg-sidebar">
      <div>
        <div className="sidebar-header">
          <h2 className="sidebar-title">Student Registration Form</h2>
          <button
            type="button"
            className="instructions-link-btn"
            onClick={onOpenInstructions}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="info-icon"
            >
              <circle cx="12" cy="12" r="11" fill="currentColor" />
              <path
                d="M12 11v5"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="12" cy="7.5" r="1" fill="white" />
            </svg>
            <span>Instructions</span>
          </button>
        </div>

        <ol className="sidebar-steps">
          {STEPS.map((step) => {
            const isCompleted = isSuccess || step.id < currentStep;
            const isActive = !isSuccess && step.id === currentStep;

            return (
              <li
                key={step.id}
                className={`sidebar-step-item ${isActive ? 'is-active' : ''} ${isCompleted ? 'is-completed' : ''}`}
              >
                <StepIndicator
                  stepNumber={step.id}
                  isCompleted={isCompleted}
                  isActive={isActive}
                />
                <span className="sidebar-step-label">{step.label}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="sidebar-footer">
        <p className="sidebar-fee-caption">Registration fee</p>
        <p className="sidebar-fee-amount">
          <strong>₹200</strong> <span>per team of 2</span>
        </p>
      </div>
    </aside>
  );
}

export function MobileStepper({ currentStep, isSuccess, onOpenInstructions }) {
  const activeStep = STEPS.find((s) => s.id === currentStep) || STEPS[0];

  return (
    <div className="mobile-stepper">
      <div className="mobile-stepper-track">
        {STEPS.map((step, index) => {
          const isCompleted = isSuccess || step.id < currentStep;
          const isActive = !isSuccess && step.id === currentStep;

          return (
            <div key={step.id} className="mobile-step-node">
              <StepIndicator
                stepNumber={step.id}
                isCompleted={isCompleted}
                isActive={isActive}
              />
              {index < STEPS.length - 1 && (
                <span
                  className={`mobile-step-line ${isCompleted ? 'is-completed' : ''}`}
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mobile-stepper-meta">
        <span className="mobile-step-caption">
          Step {currentStep} of {STEPS.length} · {activeStep.label}
        </span>
        <button
          type="button"
          className="instructions-link-btn"
          onClick={onOpenInstructions}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            className="info-icon"
          >
            <circle cx="12" cy="12" r="11" fill="currentColor" />
            <path
              d="M12 11v5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="12" cy="7.5" r="1" fill="white" />
          </svg>
          <span>Instructions</span>
        </button>
      </div>
    </div>
  );
}
