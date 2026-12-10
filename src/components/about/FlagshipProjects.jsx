import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { flagshipProjectsContent } from '../../data/company/aboutContent';
import {
  GlassCard,
  GlassDivider,
  GlassPanel,
  SectionContainer,
  SectionHeader,
} from '../ui';

/**
 * Flagship Projects section highlighting SOBO (/sobo/archive) and
 * NaiviSense (/naivisense), while respectfully preserving SIS separately.
 */
function FlagshipProjects({ id = 'flagship-projects', surface = 'alt' }) {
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
        eyebrow={flagshipProjectsContent.eyebrow}
        title={flagshipProjectsContent.title}
        description={flagshipProjectsContent.description}
        className="mb-8"
      />

      {/* Primary Two Flagship Projects: SOBO & NaiviSense */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {flagshipProjectsContent.primaryProjects.map((project) => (
          <GlassPanel
            key={project.id}
            variant="elevated"
            padding="lg"
            elevated
            className="flex flex-col justify-between h-full"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center px-2.5 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[11px] font-semibold text-[var(--sg-accent-blue)]">
                  {project.badge}
                </span>
                <Sparkles
                  size={18}
                  className="text-[var(--sg-accent-blue)] shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h2-size)] leading-[var(--sg-leading-h2)] text-[var(--sg-text-primary)]">
                  {project.name}
                </h3>
                <p className="mt-1 text-[length:var(--sg-text-body-sm-size)] font-medium text-[var(--sg-text-muted)]">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                {project.description}
              </p>

              <ul className="space-y-2 pt-1">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--sg-accent-blue)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-[var(--sg-border-subtle)]">
              <Link
                to={project.ctaPath}
                className="sg-btn sg-btn--primary sg-btn--medium"
              >
                <span>{project.ctaLabel}</span>
                <span className="sg-btn__icon" aria-hidden="true">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </div>
          </GlassPanel>
        ))}
      </div>

      <GlassDivider spacing="lg" />

      {/* Supporting Historical Initiative (SIS preserved separately from NaiviSense) */}
      <GlassCard variant="subtle" padding="lg">
        <div className="flex items-start gap-4">
          <div
            className="shrink-0 p-2.5 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
            aria-hidden="true"
          >
            <Layers size={20} />
          </div>
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-text-muted)]">
              {flagshipProjectsContent.supportingInitiative.badge}
            </span>
            <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
              {flagshipProjectsContent.supportingInitiative.name}
            </h3>
            <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
              {flagshipProjectsContent.supportingInitiative.description}
            </p>
          </div>
        </div>
      </GlassCard>
    </SectionContainer>
  );
}

export default FlagshipProjects;
