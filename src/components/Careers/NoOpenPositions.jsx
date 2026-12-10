import { ArrowRight, Briefcase, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { careerPageContent } from '../../data/company/careersContent';
import { GlassDivider, GlassPanel, SectionContainer } from '../ui';

/**
 * Primary hiring-status communication section for /careers.
 * Intentionally presents the verified "No Open Positions at the Moment" state
 * with calm neutral styling and a secondary Contact link for general enquiries.
 */
function NoOpenPositions({
  id = 'open-positions',
  surface = 'alt',
  content = careerPageContent,
}) {
  const headingId = `${id}-heading`;
  const surfaceClass = surface === 'alt' ? 'bg-[var(--sg-bg-secondary)]' : '';
  const hasPositions =
    content.hiringStatus === 'open' &&
    Array.isArray(content.positions) &&
    content.positions.length > 0;

  return (
    <SectionContainer
      as="section"
      id={id}
      aria-labelledby={headingId}
      className={`sg-naivisense-section ${surfaceClass}`.trim()}
    >
      <div className="max-w-3xl mx-auto">
        <GlassPanel variant="elevated" padding="xl" elevated className="text-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-accent-blue)]">
              <Clock size={13} aria-hidden="true" />
              <span>{content.statusBadge}</span>
            </div>

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[var(--sg-radius-lg)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[var(--sg-accent-blue)]">
              <Briefcase size={22} aria-hidden="true" />
            </div>

            <div className="space-y-3">
              <h2
                id={headingId}
                className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h2-size)] leading-[var(--sg-leading-h2)] tracking-[var(--sg-tracking-h2)] text-[var(--sg-text-primary)]"
              >
                {content.heading}
              </h2>

              <p className="text-[length:var(--sg-text-body-size)] leading-[var(--sg-leading-body)] text-[var(--sg-text-secondary)] max-w-xl mx-auto">
                {content.description}
              </p>
            </div>

            {hasPositions ? null : (
              <>
                <GlassDivider spacing="sm" className="max-w-xs mx-auto" />

                <div className="space-y-4">
                  <p className="text-[length:var(--sg-text-caption-size)] leading-[var(--sg-leading-caption)] text-[var(--sg-text-muted)] max-w-md mx-auto">
                    {content.enquiryClarification}
                  </p>

                  <div className="flex justify-center">
                    <Link
                      to={content.contactCta.path}
                      className="sg-btn sg-btn--secondary sg-btn--medium"
                    >
                      <span>{content.contactCta.label}</span>
                      <span className="sg-btn__icon" aria-hidden="true">
                        <ArrowRight size={16} />
                      </span>
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </GlassPanel>
      </div>
    </SectionContainer>
  );
}

export default NoOpenPositions;
