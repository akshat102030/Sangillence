import { motion, useReducedMotion } from 'framer-motion';
import { ClipboardList, Home, Users } from 'lucide-react';
import { GlassCard, GlassDivider, GlassPanel } from '../ui';

const ROW_ICONS = {
  profile: Users,
  observations: ClipboardList,
  'home-continuity': Home,
};

const MotionDiv = motion.div;

/**
 * Controlled architectural preview representing core NaiviSense care workflows.
 * Framed explicitly as a conceptual demonstration layout with zero invented telemetry.
 */
function NaiviSenseHeroPreview({ preview }) {
  const shouldReduceMotion = useReducedMotion();

  if (!preview) return null;

  return (
    <MotionDiv
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <GlassPanel
        variant="elevated"
        padding="lg"
        elevated
        aria-label={preview.badge}
      >
        <div className="flex flex-col gap-4">
          {/* Static Preview Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] font-medium text-[var(--sg-accent-blue)]">
              {preview.badge}
            </span>
          </div>

          <div>
            <h2 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
              {preview.title}
            </h2>
            <p className="mt-1 text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]">
              {preview.subtitle}
            </p>
          </div>

          <GlassDivider spacing="none" />

          {/* Conceptual Workflow Structure Rows */}
          <div className="flex flex-col gap-3">
            {preview.rows.map((row) => {
              const Icon = ROW_ICONS[row.id] || Users;
              return (
                <GlassCard key={row.id} variant="subtle" padding="sm">
                  <div className="flex items-start gap-3">
                    <div
                      className="shrink-0 p-2 rounded-[var(--sg-radius-sm)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
                      aria-hidden="true"
                    >
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
                        {row.title}
                      </p>
                      <p className="mt-0.5 text-[length:var(--sg-text-caption-size)] leading-[var(--sg-leading-caption)] text-[var(--sg-text-secondary)]">
                        {row.detail}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>

          <p className="text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)]">
            {preview.footnote}
          </p>
        </div>
      </GlassPanel>
    </MotionDiv>
  );
}

export default NaiviSenseHeroPreview;
