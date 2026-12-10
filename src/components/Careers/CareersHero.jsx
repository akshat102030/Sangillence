import { careersHeroContent } from '../../data/company/careersContent';
import { GlassPanel, SectionContainer, SectionHeader } from '../ui';

/**
 * Minimalist Careers hero aligned with the unified Sangillence corporate system.
 * Communicates purpose cleanly without suggesting active recruitment or using
 * heavy decorative shapes/particles.
 */
function CareersHero({ id = 'careers-hero', surface = 'default' }) {
  const headingId = `${id}-heading`;
  const surfaceClass = surface === 'alt' ? 'bg-[var(--sg-bg-secondary)]' : '';

  return (
    <SectionContainer
      as="section"
      id={id}
      aria-labelledby={headingId}
      className={`sg-naivisense-section sg-hero-backdrop ${surfaceClass}`.trim()}
    >
      <div className="max-w-4xl">
        <GlassPanel variant="standard" padding="lg" elevated>
          <div className="space-y-4">
            <span className="inline-flex items-center px-3 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-accent-blue)]">
              {careersHeroContent.eyebrow}
            </span>

            <SectionHeader
              id={headingId}
              as="h1"
              title={careersHeroContent.headline}
              description={careersHeroContent.description}
              className="!mb-0"
            />
          </div>
        </GlassPanel>
      </div>
    </SectionContainer>
  );
}

export default CareersHero;
