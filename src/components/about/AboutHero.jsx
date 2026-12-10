import { ArrowRight } from 'lucide-react';
import { aboutHeroContent } from '../../data/company/aboutContent';
import { GlassPanel, SectionContainer } from '../ui';

/**
 * Minimalist Sangillence corporate hero introducing company identity
 * and purpose using global design tokens without decorative clutter.
 */
function AboutHero({ id = 'about-hero', surface = 'default' }) {
  const headingId = `${id}-heading`;
  const surfaceClass = surface === 'alt' ? 'bg-[var(--sg-bg-secondary)]' : '';

  return (
    <SectionContainer
      as="section"
      id={id}
      aria-labelledby={headingId}
      padding="lg"
      className={`sg-naivisense-section ${surfaceClass}`.trim()}
    >
      <GlassPanel variant="elevated" padding="xl" elevated>
        <div className="max-w-3xl space-y-5">
          <span className="inline-flex items-center px-3 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-accent-blue)]">
            {aboutHeroContent.eyebrow}
          </span>

          <h1
            id={headingId}
            className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h1-size)] leading-[var(--sg-leading-h1)] tracking-[var(--sg-tracking-h1)] text-[var(--sg-text-primary)]"
          >
            {aboutHeroContent.headline}
          </h1>

          <p className="text-[length:var(--sg-text-body-size)] leading-[var(--sg-leading-body)] text-[var(--sg-text-secondary)]">
            {aboutHeroContent.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={aboutHeroContent.primaryCta.href}
              className="sg-btn sg-btn--primary sg-btn--medium"
            >
              <span>{aboutHeroContent.primaryCta.label}</span>
              <span className="sg-btn__icon" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </a>

            <a
              href={aboutHeroContent.secondaryCta.href}
              className="sg-btn sg-btn--outline sg-btn--medium"
            >
              <span>{aboutHeroContent.secondaryCta.label}</span>
            </a>
          </div>
        </div>
      </GlassPanel>
    </SectionContainer>
  );
}

export default AboutHero;
