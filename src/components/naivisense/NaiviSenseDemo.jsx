import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { GlassPanel } from '../ui';
import NaiviSenseSection from './shared/NaiviSenseSection';
import NaiviSenseSectionHeader from './shared/NaiviSenseSectionHeader';

/**
 * Book a Demo section frame (#book-demo).
 * Interactive demo booking workflow arrives in Prompt 12.
 */
function NaiviSenseDemo({ id = 'book-demo', surface = 'alt' }) {
  const headingId = `${id}-heading`;

  return (
    <NaiviSenseSection id={id} labelledBy={headingId} surface={surface}>
      <GlassPanel variant="strong" padding="xl" elevated>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <NaiviSenseSectionHeader
              headingId={headingId}
              eyebrow="Get Started"
              title="Book a Demo"
              description="Conversion container prepared for the dedicated NaiviSense demonstration workflow. Until then, inquiries route directly through Sangillence Contact."
              className="!mb-0"
            />
          </div>

          <div className="shrink-0">
            <Link
              to={ROUTE_PATHS.CONTACT}
              className="sg-btn sg-btn--primary sg-btn--large"
            >
              <span className="sg-btn__icon" aria-hidden="true">
                <Calendar size={18} />
              </span>
              <span>Contact Sangillence</span>
            </Link>
          </div>
        </div>
      </GlassPanel>
    </NaiviSenseSection>
  );
}

export default NaiviSenseDemo;
