import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { GlassPanel } from '../ui';

/**
 * Closing navigation band connecting visitors from the SOBO historical archive
 * to Sangillence company context, NaiviSense, or the preserved SOBO portal.
 */
function SoboArchiveCTA() {
  return (
    <GlassPanel variant="strong" padding="lg" elevated className="mt-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-accent-blue)]">
            Continue Exploring Sangillence
          </p>
          <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
            Explore Current Sangillence Initiatives
          </h3>
          <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]">
            Visit the flagship NaiviSense showcase, browse the complete SOBO Champions
            list, or access existing student portals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link to={ROUTE_PATHS.NAIVISENSE} className="sg-btn sg-btn--primary sg-btn--medium">
            <span>Explore NaiviSense</span>
            <span className="sg-btn__icon" aria-hidden="true">
              <ArrowRight size={16} />
            </span>
          </Link>
          <Link to={ROUTE_PATHS.SOBO} className="sg-btn sg-btn--outline sg-btn--medium">
            <span>Original SOBO Portal</span>
          </Link>
        </div>
      </div>
    </GlassPanel>
  );
}

export default SoboArchiveCTA;
