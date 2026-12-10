import { ArrowRight, Calendar, History } from 'lucide-react';
import { Link } from 'react-router-dom';
import { soboArchiveHeroContent } from '../../data/sobo/archiveContent';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { GlassCard, GlassDivider, GlassPanel, SectionContainer } from '../ui';

/**
 * Historical Hero section (#sobo-archive-overview) establishing SOBO'25
 * as a completed Sangillence milestone held on October 26, 2025.
 */
function SoboArchiveHero({ id = 'sobo-archive-overview', surface = 'default' }) {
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex flex-wrap items-center gap-2 sg-naivisense-badge">
            <History size={14} className="text-[var(--sg-accent-blue)]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-text-secondary)]">
              {soboArchiveHeroContent.eyebrow}
            </span>
          </div>

          <h1
            id={headingId}
            className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h1-size)] leading-[var(--sg-leading-h1)] tracking-[var(--sg-tracking-h1)] text-[var(--sg-text-primary)]"
          >
            {soboArchiveHeroContent.title}
          </h1>

          <p className="inline-flex items-center gap-2 text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-accent-blue)]">
            <Calendar size={16} aria-hidden="true" />
            <span>{soboArchiveHeroContent.statusBadge}</span>
          </p>

          <p className="max-w-2xl text-[length:var(--sg-text-body-size)] leading-[var(--sg-leading-body)] text-[var(--sg-text-secondary)]">
            {soboArchiveHeroContent.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a href="#sobo-results" className="sg-btn sg-btn--primary sg-btn--medium">
              <span>Explore Historical Results</span>
              <span className="sg-btn__icon" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </a>

            <Link
              to={ROUTE_PATHS.OLYMPIAD}
              className="sg-btn sg-btn--outline sg-btn--medium"
            >
              <span>View Full Champions Directory</span>
            </Link>
          </div>
        </div>

        {/* Preserved Chronological Milestones */}
        <div className="lg:col-span-5">
          <GlassPanel variant="elevated" padding="lg" elevated>
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                  Event Record Timeline
                </h2>
                <span className="text-[11px] font-mono font-semibold text-[var(--sg-text-muted)]">
                  2025–2026
                </span>
              </div>

              <GlassDivider spacing="none" />

              <ol className="space-y-2.5">
                {soboArchiveHeroContent.historicalMilestones.map((item) => (
                  <li key={item.label}>
                    <GlassCard variant="subtle" padding="sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
                          {item.label}
                        </span>
                        <span className="text-[length:var(--sg-text-caption-size)] font-mono text-[var(--sg-accent-blue)]">
                          {item.date}
                        </span>
                      </div>
                    </GlassCard>
                  </li>
                ))}
              </ol>

              <p className="text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)]">
                Preserved directly from historical SOBO timeline records.
              </p>
            </div>
          </GlassPanel>
        </div>
      </div>
    </SectionContainer>
  );
}

export default SoboArchiveHero;
