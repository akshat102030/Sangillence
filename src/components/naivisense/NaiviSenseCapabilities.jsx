import { Cpu } from 'lucide-react';
import { GlassCard } from '../ui';
import NaiviSenseSection from './shared/NaiviSenseSection';
import NaiviSenseSectionHeader from './shared/NaiviSenseSectionHeader';

const CAPABILITY_SLOTS = [
  {
    id: 'architecture',
    title: 'Modular Architecture',
    summary: 'Structured slot for verified platform capability documentation.',
  },
  {
    id: 'integration',
    title: 'Workflow Integration',
    summary: 'Structured slot for verified operational workflow capabilities.',
  },
  {
    id: 'reliability',
    title: 'System Design',
    summary: 'Structured slot for verified system and interface capabilities.',
  },
];

/**
 * Product Capabilities section scaffold (#capabilities).
 * Grounded placeholder structure prepared for verified product specifications.
 */
function NaiviSenseCapabilities({ id = 'capabilities', surface = 'alt' }) {
  const headingId = `${id}-heading`;

  return (
    <NaiviSenseSection id={id} labelledBy={headingId} surface={surface}>
      <NaiviSenseSectionHeader
        headingId={headingId}
        eyebrow="Capabilities"
        title="Core Capabilities"
        description="Responsive three-column capability grid aligned with Sangillence card and surface tokens."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CAPABILITY_SLOTS.map((slot) => (
          <GlassCard key={slot.id} variant="subtle" padding="lg">
            <div className="space-y-3">
              <div
                className="inline-flex p-2.5 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
                aria-hidden="true"
              >
                <Cpu size={20} />
              </div>
              <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                {slot.title}
              </h3>
              <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                {slot.summary}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </NaiviSenseSection>
  );
}

export default NaiviSenseCapabilities;
