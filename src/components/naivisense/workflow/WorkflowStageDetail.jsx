import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { GlassButton, GlassCard, GlassDivider, GlassPanel } from '../../ui';
import { getWorkflowStageIcon } from './workflowIcons';

/**
 * Displays the detailed plain-language explanation, participants, next-stage bridge,
 * and conceptual structure preview for the currently selected workflow stage.
 */
function WorkflowStageDetail({
  stage,
  totalStages,
  stageIndex,
  onSelectStage,
  compact = false,
}) {
  if (!stage) return null;

  const Icon = getWorkflowStageIcon(stage.iconKey);
  const prevIndex = stageIndex > 0 ? stageIndex - 1 : null;
  const nextIndex = stageIndex < totalStages - 1 ? stageIndex + 1 : null;

  return (
    <GlassPanel
      variant={compact ? 'standard' : 'elevated'}
      padding={compact ? 'md' : 'lg'}
      elevated={!compact}
      aria-live="polite"
    >
      <div className="flex flex-col gap-5">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="shrink-0 p-2.5 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
              aria-hidden="true"
            >
              <Icon size={20} />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-accent-blue)]">
                Stage {stage.number} of {String(totalStages).padStart(2, '0')}
              </span>
              <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                {stage.title}
              </h3>
            </div>
          </div>

          <span className="inline-flex items-center px-2.5 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] font-medium text-[var(--sg-text-secondary)]">
            {stage.statusLabel}
          </span>
        </div>

        <p className="text-[length:var(--sg-text-body-size)] leading-[var(--sg-leading-body)] text-[var(--sg-text-secondary)]">
          {stage.explanation}
        </p>

        {/* Grounded Metadata + Conceptual Stage Representation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <GlassCard variant="subtle" padding="sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-text-muted)]">
                  Who Interacts Here
                </p>
                <p className="mt-1 text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-primary)]">
                  {stage.participants}
                </p>
              </GlassCard>

              <GlassCard variant="subtle" padding="sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-text-muted)]">
                  Information Involved
                </p>
                <p className="mt-1 text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-primary)]">
                  {stage.informationInvolved}
                </p>
              </GlassCard>
            </div>

            <div className="flex items-start gap-2.5 px-3.5 py-3 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)]">
              <ArrowRight
                size={16}
                className="shrink-0 mt-0.5 text-[var(--sg-accent-blue)]"
                aria-hidden="true"
              />
              <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]">
                <span className="font-semibold text-[var(--sg-text-primary)]">
                  How it connects:{' '}
                </span>
                {stage.nextConnection}
              </p>
            </div>
          </div>

          {/* Conceptual UI Frame (non-clinical, illustrative only) */}
          <div className="lg:col-span-5">
            <GlassCard variant="subtle" padding="md">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
                {stage.previewTitle}
              </p>
              <ul className="mt-3 space-y-2">
                {stage.previewFields.map((field) => (
                  <li
                    key={field}
                    className="flex items-center gap-2 text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--sg-accent-blue)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{field}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 pt-2.5 border-t border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)]">
                Illustrative stage concept — not live patient data.
              </p>
            </GlassCard>
          </div>
        </div>

        {/* Sequential Stage Controls */}
        {!compact && (
          <>
            <GlassDivider spacing="none" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <GlassButton
                variant="outline"
                size="small"
                disabled={prevIndex === null}
                leftIcon={<ChevronLeft size={15} />}
                onClick={() => prevIndex !== null && onSelectStage(prevIndex)}
              >
                Previous Stage
              </GlassButton>

              <GlassButton
                variant="secondary"
                size="small"
                disabled={nextIndex === null}
                rightIcon={<ChevronRight size={15} />}
                onClick={() => nextIndex !== null && onSelectStage(nextIndex)}
              >
                Next Stage
              </GlassButton>
            </div>
          </>
        )}
      </div>
    </GlassPanel>
  );
}

export default WorkflowStageDetail;
