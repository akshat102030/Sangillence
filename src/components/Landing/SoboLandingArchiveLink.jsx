import { ArrowRight, History } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { GlassPanel, SectionContainer } from '../ui';

/**
 * Dedicated historical archive callout integrated into the legacy /sobo page,
 * connecting visitors cleanly to /sobo/archive without interfering with SOBO portal entry.
 */
function SoboLandingArchiveLink() {
  return (
    <SectionContainer
      as="section"
      aria-label="SOBO Historical Archive"
      padding="sm"
      className="bg-[var(--sg-bg-primary)]"
    >
      <GlassPanel variant="elevated" padding="lg" elevated>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-accent-blue)]">
              <History size={14} aria-hidden="true" />
              <span>Historical Archive</span>
            </div>
            <h2 className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h3-size)] text-[var(--sg-text-primary)]">
              SOBO'25 Open Book Olympiad Historical Record
            </h2>
            <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]">
              Visit the permanent archive to review SOBO'25 milestones from October 26,
              2025, awards, cognitive measurement dimensions, and public winner entries.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to={ROUTE_PATHS.SOBO_ARCHIVE}
              className="sg-btn sg-btn--primary sg-btn--medium"
            >
              <span>Explore SOBO'25 Archive</span>
              <span className="sg-btn__icon" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </Link>
          </div>
        </div>
      </GlassPanel>
    </SectionContainer>
  );
}

export default SoboLandingArchiveLink;
