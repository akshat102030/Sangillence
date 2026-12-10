import { Compass, Target, Zap } from 'lucide-react';
import { visionMissionContent } from '../../data/company/aboutContent';
import {
  GlassCard,
  GlassDivider,
  GlassPanel,
  SectionContainer,
  SectionHeader,
} from '../ui';

/**
 * Vision & Mission presentation preserving Sangillence's holistic vision
 * and its three mission directions (including ages 6-14 focus), alongside
 * consolidated non-duplicative principles from the former carousel.
 */
function VisionMission({ id = 'vision-mission', surface = 'default' }) {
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
        eyebrow={visionMissionContent.eyebrow}
        title={visionMissionContent.title}
        description={visionMissionContent.description}
        className="mb-8"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Our Vision */}
        <div className="lg:col-span-5">
          <GlassPanel variant="elevated" padding="lg" elevated className="h-full">
            <div className="space-y-4">
              <div
                className="inline-flex p-2.5 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
                aria-hidden="true"
              >
                <Compass size={22} />
              </div>

              <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                {visionMissionContent.vision.title}
              </h3>

              <p className="text-[length:var(--sg-text-body-size)] leading-[var(--sg-leading-body)] text-[var(--sg-text-secondary)]">
                {visionMissionContent.vision.text}
              </p>
            </div>
          </GlassPanel>
        </div>

        {/* Our Mission (All 3 directions intact) */}
        <div className="lg:col-span-7">
          <GlassPanel variant="standard" padding="lg" className="h-full">
            <div className="space-y-4">
              <div
                className="inline-flex p-2.5 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-green)]"
                aria-hidden="true"
              >
                <Target size={22} />
              </div>

              <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                {visionMissionContent.mission.title}
              </h3>

              <ul className="space-y-3">
                {visionMissionContent.mission.directions.map((dir) => (
                  <li key={dir.id} className="flex items-start gap-3">
                    <span
                      className="shrink-0 mt-1 p-1 rounded-full bg-[var(--sg-brand-tint)] text-[var(--sg-accent-green)]"
                      aria-hidden="true"
                    >
                      <Zap size={13} />
                    </span>
                    <span className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                      {dir.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </GlassPanel>
        </div>
      </div>

      {/* Consolidated Guiding Principles (replaces redundant 8-card carousel) */}
      <GlassDivider spacing="lg" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {visionMissionContent.pillarsSummary.map((pillar) => (
          <GlassCard key={pillar.title} variant="subtle" padding="md">
            <h4 className="text-[length:var(--sg-text-body-size)] font-semibold text-[var(--sg-text-primary)]">
              {pillar.title}
            </h4>
            <p className="mt-1.5 text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
              {pillar.detail}
            </p>
          </GlassCard>
        ))}
      </div>
    </SectionContainer>
  );
}

export default VisionMission;
