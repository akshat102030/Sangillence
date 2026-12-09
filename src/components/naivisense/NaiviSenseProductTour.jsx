import { Compass } from 'lucide-react';
import { GlassPanel } from '../ui';
import NaiviSenseSection from './shared/NaiviSenseSection';
import NaiviSenseSectionHeader from './shared/NaiviSenseSectionHeader';

/**
 * Interactive Product Tour presentation frame (#product-tour).
 * Interactive tour states and media arrive in Prompt 11.
 */
function NaiviSenseProductTour({ id = 'product-tour', surface = 'default' }) {
  const headingId = `${id}-heading`;

  return (
    <NaiviSenseSection id={id} labelledBy={headingId} surface={surface}>
      <NaiviSenseSectionHeader
        headingId={headingId}
        eyebrow="Walkthrough"
        title="Interactive Product Tour"
        description="Dedicated viewport container prepared for the guided NaiviSense product tour."
      />

      <GlassPanel variant="elevated" padding="xl" elevated>
        <div className="flex flex-col items-start gap-4">
          <div
            className="p-3 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
            aria-hidden="true"
          >
            <Compass size={24} />
          </div>
          <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
            Guided Product Tour Stage
          </h3>
          <p className="max-w-2xl text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
            Reserved layout boundary with sticky-navbar scroll offset (`#product-tour`)
            for interactive tour navigation and verified product media.
          </p>
        </div>
      </GlassPanel>
    </NaiviSenseSection>
  );
}

export default NaiviSenseProductTour;
