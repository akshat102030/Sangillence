import { CalendarCheck2, Compass, Layers } from 'lucide-react';
import { naiviSenseIntroContent } from '../../data/naivisense/sections';
import { GlassCard, GlassDivider, GlassPanel } from '../ui';
import NaiviSenseSection from './shared/NaiviSenseSection';
import NaiviSenseSectionHeader from './shared/NaiviSenseSectionHeader';

const HIGHLIGHT_ICONS = {
  layers: Layers,
  compass: Compass,
  calendar: CalendarCheck2,
};

/**
 * Dedicated Product Introduction & Core Value Highlights (#product-overview).
 * Explains what NaiviSense is, who uses it, and what coordination gap it closes.
 */
function NaiviSenseOverview({ id = 'product-overview', surface = 'alt' }) {
  const headingId = `${id}-heading`;

  return (
    <NaiviSenseSection id={id} labelledBy={headingId} surface={surface}>
      <NaiviSenseSectionHeader
        headingId={headingId}
        eyebrow={naiviSenseIntroContent.eyebrow}
        title={naiviSenseIntroContent.title}
        description={naiviSenseIntroContent.lead}
      />

      {/* Core Context: What / Who / Problem Addressed */}
      <GlassPanel variant="standard" padding="lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {naiviSenseIntroContent.pillars.map((pillar) => (
            <div key={pillar.id} className="space-y-2">
              <h3 className="text-[length:var(--sg-text-label-size)] font-semibold uppercase tracking-[var(--sg-tracking-label)] text-[var(--sg-accent-blue)]">
                {pillar.label}
              </h3>
              <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>

        <GlassDivider spacing="md" />

        <p className="text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)]">
          {naiviSenseIntroContent.scopeNote}
        </p>
      </GlassPanel>

      {/* Concise Value Highlights */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {naiviSenseIntroContent.highlights.map((item) => {
          const Icon = HIGHLIGHT_ICONS[item.iconKey] || Layers;
          return (
            <GlassCard key={item.id} variant="subtle" padding="lg" hoverable>
              <div className="space-y-3">
                <div
                  className="inline-flex p-2.5 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </div>
                <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                  {item.title}
                </h3>
                <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                  {item.description}
                </p>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </NaiviSenseSection>
  );
}

export default NaiviSenseOverview;
