import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Calendar, Compass, Layers } from 'lucide-react';
import { GlassButton, GlassCard, GlassPanel } from '../../ui';
import { getWorkflowStageIcon } from '../workflow/workflowIcons';

const EXTRA_ICONS = {
  compass: Compass,
  layers: Layers,
  calendar: Calendar,
};

const MotionDiv = motion.div;

function getTourIcon(iconKey) {
  return EXTRA_ICONS[iconKey] || getWorkflowStageIcon(iconKey);
}

/**
 * Renders the active tour step explanation alongside its grounded
 * illustrative preview frame. Supports final-step conversion options cleanly.
 */
function TourStepContent({
  step,
  isFinalStep,
  onBookDemo,
  onFinish,
}) {
  const shouldReduceMotion = useReducedMotion();

  if (!step) return null;

  const Icon = getTourIcon(step.iconKey);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <MotionDiv
        key={step.id}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Step Copy Column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="p-2 rounded-[var(--sg-radius-sm)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
              aria-hidden="true"
            >
              <Icon size={20} />
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] font-medium text-[var(--sg-text-secondary)]">
              {step.statusNote}
            </span>
          </div>

          <h3 className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h2-size)] leading-[var(--sg-leading-h2)] text-[var(--sg-text-primary)]">
            {step.title}
          </h3>

          <p className="text-[length:var(--sg-text-body-size)] font-medium leading-[var(--sg-leading-body)] text-[var(--sg-text-primary)]">
            {step.shortDescription}
          </p>

          <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
            {step.explanation}
          </p>

          {isFinalStep && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <GlassButton
                variant="primary"
                size="medium"
                leftIcon={<Calendar size={16} />}
                onClick={onBookDemo}
              >
                Book a Demo
              </GlassButton>
              <GlassButton variant="outline" size="medium" onClick={onFinish}>
                Explore Page Further
              </GlassButton>
            </div>
          )}
        </div>

        {/* Illustrative Product Concept Preview */}
        <div className="lg:col-span-6">
          <GlassPanel variant="standard" padding="md">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
                  {step.preview.label}
                </span>
                <span className="font-mono text-[11px] text-[var(--sg-text-muted)]">
                  {step.stepNumber}
                </span>
              </div>

              <h4 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                {step.preview.heading}
              </h4>

              <div className="space-y-2.5">
                {step.preview.blocks.map((block) => (
                  <GlassCard key={block.title} variant="subtle" padding="sm">
                    <p className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
                      {block.title}
                    </p>
                    <p className="mt-0.5 text-[length:var(--sg-text-caption-size)] leading-[var(--sg-leading-caption)] text-[var(--sg-text-secondary)]">
                      {block.detail}
                    </p>
                  </GlassCard>
                ))}
              </div>

              <p className="pt-2 border-t border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)]">
                {step.preview.caption}
              </p>
            </div>
          </GlassPanel>
        </div>
      </MotionDiv>
    </AnimatePresence>
  );
}

export default TourStepContent;
