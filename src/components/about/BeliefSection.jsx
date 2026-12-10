import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { beliefContent } from '../../data/company/aboutContent';
import { GlassDivider, GlassPanel, SectionContainer } from '../ui';

/**
 * Simplified "Our Belief" closing statement preserving the core Sangillence
 * identity cleanly without decorative gradient clutter or particle effects.
 */
function BeliefSection({ id = 'our-belief', surface = 'default' }) {
  const headingId = `${id}-heading`;
  const surfaceClass = surface === 'alt' ? 'bg-[var(--sg-bg-secondary)]' : '';

  return (
    <SectionContainer
      as="section"
      id={id}
      aria-labelledby={headingId}
      className={`sg-naivisense-section ${surfaceClass}`.trim()}
    >
      <GlassPanel variant="strong" padding="xl" elevated className="text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <span className="inline-flex items-center px-3 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-accent-blue)]">
            {beliefContent.eyebrow}
          </span>

          <h2
            id={headingId}
            className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h1-size)] leading-[var(--sg-leading-h1)] tracking-[var(--sg-tracking-h1)] text-[var(--sg-text-primary)]"
          >
            {beliefContent.statement}
          </h2>

          <p className="text-[length:var(--sg-text-body-size)] font-medium text-[var(--sg-text-secondary)]">
            {beliefContent.brandLine}
          </p>

          <GlassDivider spacing="sm" className="max-w-xs mx-auto" />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to={beliefContent.primaryCta.path}
              className="sg-btn sg-btn--primary sg-btn--medium"
            >
              <span>{beliefContent.primaryCta.label}</span>
              <span className="sg-btn__icon" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </Link>

            <Link
              to={beliefContent.secondaryCta.path}
              className="sg-btn sg-btn--outline sg-btn--medium"
            >
              <span>{beliefContent.secondaryCta.label}</span>
            </Link>
          </div>
        </div>
      </GlassPanel>
    </SectionContainer>
  );
}

export default BeliefSection;
