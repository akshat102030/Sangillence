import { Award, ExternalLink, Info, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  soboFeaturedWinners,
  soboResultsOverviewContent,
} from '../../data/sobo/archiveContent';
import { ROUTE_PATHS } from '../../routes/routePaths';
import {
  GlassCard,
  GlassDivider,
  GlassPanel,
  SectionContainer,
  SectionHeader,
} from '../ui';

/**
 * Historical Results & Public Recognition overview (#sobo-results).
 * Preserves IIIT Gwalior pilot metrics (marked pending audit), faculty quotes,
 * and approved public winner entries from winners.js without exposing PII.
 */
function SoboResultsOverview({ id = 'sobo-results', surface = 'default' }) {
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
        eyebrow={soboResultsOverviewContent.eyebrow}
        title={soboResultsOverviewContent.title}
        description={soboResultsOverviewContent.description}
        supporting={
          <div className="mt-2 inline-flex items-start sm:items-center gap-2 px-3 py-2 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
            <Info
              size={15}
              className="shrink-0 mt-0.5 sm:mt-0 text-[var(--sg-accent-blue)]"
              aria-hidden="true"
            />
            <span>{soboResultsOverviewContent.pilotReviewBadge}</span>
          </div>
        }
        className="mb-8"
      />

      {/* IIIT Gwalior Pilot Metrics & Faculty Remarks */}
      <GlassPanel variant="elevated" padding="lg" elevated className="mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
              IIIT Gwalior Pilot Summary
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {soboResultsOverviewContent.pilotMetrics.map((metric) => (
                <GlassCard key={metric.label} variant="subtle" padding="sm">
                  <p className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h2-size)] text-[var(--sg-accent-blue)]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
                    {metric.label}
                  </p>
                </GlassCard>
              ))}
            </div>
            <blockquote className="text-[length:var(--sg-text-body-sm-size)] italic text-[var(--sg-text-secondary)] border-l-2 border-[var(--sg-accent-blue)] pl-3">
              “{soboResultsOverviewContent.pilotQuote.quote}”
              <footer className="mt-1 not-italic text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)]">
                — {soboResultsOverviewContent.pilotQuote.attribution}
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            {soboResultsOverviewContent.facultyEndorsements.map((item) => (
              <GlassCard key={item.name} variant="standard" padding="md">
                <p className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
                  {item.name}
                </p>
                <p className="mt-0.5 text-[length:var(--sg-text-caption-size)] text-[var(--sg-accent-blue)]">
                  {item.role}
                </p>
                <blockquote className="mt-3 text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                  “{item.quote}”
                </blockquote>
              </GlassCard>
            ))}
          </div>
        </div>
      </GlassPanel>

      {/* Public Featured Winners Preview */}
      <GlassPanel variant="standard" padding="lg">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2.5">
            <Award size={20} className="text-[var(--sg-accent-blue)] shrink-0" aria-hidden="true" />
            <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
              Featured Public Recognition (Archive Sample)
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link to={ROUTE_PATHS.OLYMPIAD} className="sg-btn sg-btn--secondary sg-btn--small">
              <span>All Champions</span>
              <span className="sg-btn__icon" aria-hidden="true">
                <ExternalLink size={14} />
              </span>
            </Link>
            <Link to={ROUTE_PATHS.STUDENT_LOGIN} className="sg-btn sg-btn--outline sg-btn--small">
              <span>Student Report Portal</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {soboFeaturedWinners.map((item) => (
            <GlassCard key={`${item.awardGroup}-${item.entry.name}`} variant="subtle" padding="md">
              <div className="flex items-center gap-3.5">
                <img
                  src={item.entry.image}
                  alt={`${item.entry.name} — ${item.awardGroup}`}
                  width={56}
                  height={56}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = '/winners/default.png';
                  }}
                  className="h-14 w-14 rounded-full object-cover border border-[var(--sg-border-standard)] shrink-0 bg-[var(--sg-bg-elevated)]"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[var(--sg-accent-blue)] truncate">
                    {item.awardGroup}
                  </p>
                  <p className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)] truncate">
                    {item.entry.name}
                  </p>
                  <p className="text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)] truncate">
                    Class {item.entry.class} · {item.entry.school}
                  </p>
                  <p className="text-[length:var(--sg-text-caption-size)] font-mono text-[var(--sg-text-muted)]">
                    Published Score: {item.entry.score}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <GlassDivider spacing="md" />

        <div className="flex items-start gap-2 text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)]">
          <ShieldCheck size={15} className="shrink-0 mt-0.5 text-[var(--sg-accent-green)]" aria-hidden="true" />
          <p>{soboResultsOverviewContent.privacyNotice}</p>
        </div>
      </GlassPanel>
    </SectionContainer>
  );
}

export default SoboResultsOverview;
