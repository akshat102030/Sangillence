import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { careersWorkOverview } from '../../data/company/careersContent';
import { GlassCard, SectionContainer, SectionHeader } from '../ui';

/**
 * Concise supporting section introducing Sangillence's verified focus areas
 * without inventing workplace benefits, salaries, or open positions.
 */
function CareersWorkOverview({ id = 'sangillence-work', surface = 'default' }) {
  const headingId = `${id}-heading`;
  const surfaceClass = surface === 'alt' ? 'bg-[var(--sg-bg-secondary)]' : '';

  return (
    <SectionContainer
      as="section"
      id={id}
      aria-labelledby={headingId}
      className={`sg-naivisense-section ${surfaceClass}`.trim()}
    >
      <SectionHeader
        id={headingId}
        as="h2"
        eyebrow={careersWorkOverview.eyebrow}
        title={careersWorkOverview.title}
        description={careersWorkOverview.description}
        className="mb-8"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {careersWorkOverview.areas.map((area) => (
          <GlassCard
            key={area.id}
            variant="standard"
            padding="md"
            className="flex flex-col justify-between h-full"
          >
            <div className="space-y-2.5">
              <h3 className="font-[family-name:var(--sg-font-display)] font-semibold text-[length:var(--sg-text-h3-size)] leading-[var(--sg-leading-h3)] text-[var(--sg-text-primary)]">
                {area.title}
              </h3>
              <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                {area.description}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-[var(--sg-border-subtle)]">
              <Link
                to={area.path}
                className="inline-flex items-center gap-1.5 text-[length:var(--sg-text-caption-size)] font-semibold text-[var(--sg-text-link)] hover:text-[var(--sg-text-link-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sg-border-focus)] rounded-[var(--sg-radius-sm)]"
              >
                <span>{area.linkLabel}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionContainer>
  );
}

export default CareersWorkOverview;
