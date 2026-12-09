import { Layers } from 'lucide-react';
import { GlassCard } from '../ui';
import NaiviSenseSection from './shared/NaiviSenseSection';
import NaiviSenseSectionHeader from './shared/NaiviSenseSectionHeader';

/**
 * Product Overview scaffold (#product-overview).
 * Prepared to host verified NaiviSense product introduction and overview modules.
 */
function NaiviSenseOverview({ id = 'product-overview', surface = 'alt' }) {
  const headingId = `${id}-heading`;

  return (
    <NaiviSenseSection id={id} labelledBy={headingId} surface={surface}>
      <NaiviSenseSectionHeader
        headingId={headingId}
        eyebrow="Product"
        title="Product Overview"
        description="Modular product overview container structured under the Sangillence design system for verified NaiviSense architecture and introduction details."
      />

      <GlassCard variant="standard" padding="lg">
        <div className="flex items-start gap-4">
          <div
            className="shrink-0 p-3 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
            aria-hidden="true"
          >
            <Layers size={22} />
          </div>
          <div className="space-y-2">
            <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
              Unified Platform Architecture
            </h3>
            <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
              Section frame initialized with theme-aware glass surfaces and responsive
              spacing. Verified product photography, diagrams, and specification modules
              connect directly into this container.
            </p>
          </div>
        </div>
      </GlassCard>
    </NaiviSenseSection>
  );
}

export default NaiviSenseOverview;
