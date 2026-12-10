import WorkflowConnector from './WorkflowConnector';
import WorkflowStageDetail from './WorkflowStageDetail';
import { getWorkflowStageIcon } from './workflowIcons';

/**
 * Individual stage node rendered inside the connected WorkflowJourney list.
 * Supports both desktop grid selection and mobile accordion/vertical timeline expansion.
 */
function WorkflowStage({
  stage,
  index,
  totalStages,
  isActive,
  isPastOrActive,
  onSelect,
  variant = 'desktop',
}) {
  const Icon = getWorkflowStageIcon(stage.iconKey);
  const showRowConnector = variant === 'desktop' && index % 3 !== 2 && index < totalStages - 1;
  const showVerticalConnector = variant === 'mobile' && index < totalStages - 1;

  if (variant === 'mobile') {
    return (
      <li className="sg-wf-mobile-item">
        <div className="sg-wf-mobile-rail">
          <span
            className={`sg-wf-node-dot ${isActive ? 'sg-wf-node-dot--active' : ''}`.trim()}
            aria-hidden="true"
          >
            {stage.number}
          </span>
          {showVerticalConnector && <WorkflowConnector direction="vertical" active={isPastOrActive} />}
        </div>

        <div className="min-w-0 flex-1 pb-5">
          <button
            type="button"
            aria-expanded={isActive}
            onClick={() => onSelect(index)}
            className={`sg-wf-stage-btn w-full text-left ${
              isActive ? 'sg-wf-stage-btn--active' : ''
            }`.trim()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="shrink-0 p-2 rounded-[var(--sg-radius-sm)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
                  aria-hidden="true"
                >
                  <Icon size={17} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-text-muted)]">
                    Stage {stage.number}
                  </p>
                  <p className="text-[length:var(--sg-text-body-size)] font-semibold text-[var(--sg-text-primary)]">
                    {stage.title}
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-medium text-[var(--sg-accent-blue)]">
                {isActive ? 'Selected' : 'View'}
              </span>
            </div>

            <p className="mt-2.5 text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
              {stage.summary}
            </p>
          </button>

          {isActive && (
            <div className="mt-3">
              <WorkflowStageDetail
                stage={stage}
                stageIndex={index}
                totalStages={totalStages}
                onSelectStage={onSelect}
                compact
              />
            </div>
          )}
        </div>
      </li>
    );
  }

  return (
    <li className="sg-wf-desktop-item">
      <button
        type="button"
        aria-pressed={isActive}
        onClick={() => onSelect(index)}
        className={`sg-wf-stage-btn h-full w-full text-left ${
          isActive ? 'sg-wf-stage-btn--active' : ''
        }`.trim()}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`sg-wf-stage-num ${isActive ? 'sg-wf-stage-num--active' : ''}`.trim()}
          >
            {stage.number}
          </span>
          <span
            className="p-2 rounded-[var(--sg-radius-sm)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
            aria-hidden="true"
          >
            <Icon size={18} />
          </span>
        </div>

        <h3 className="mt-3 text-[length:var(--sg-text-body-size)] font-semibold text-[var(--sg-text-primary)]">
          {stage.title}
        </h3>
        <p className="mt-1.5 text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
          {stage.summary}
        </p>
      </button>

      {showRowConnector && (
        <WorkflowConnector
          direction="horizontal"
          active={isPastOrActive}
          className="hidden md:inline-flex"
        />
      )}
    </li>
  );
}

export default WorkflowStage;
