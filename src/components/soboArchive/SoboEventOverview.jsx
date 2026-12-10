import {
  BadgeCheck,
  BookOpenText,
  BrainCircuit,
  Handshake,
  Rocket,
} from 'lucide-react';
import {
  soboEventOverviewContent,
  soboHighlightsContent,
} from '../../data/sobo/archiveContent';
import { GlassCard, GlassDivider, SectionContainer, SectionHeader } from '../ui';

const CONCEPT_ICONS = {
  brainCircuit: BrainCircuit,
  bookOpenText: BookOpenText,
  badgeCheck: BadgeCheck,
  rocket: Rocket,
  handshake: Handshake,
};

/**
 * Migrates About.jsx event summary and the five foundational SOBO concepts
 * alongside structured Event Highlights (#sobo-highlights).
 */
function SoboEventOverview({ id = 'sobo-highlights', surface = 'alt' }) {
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
        eyebrow={soboEventOverviewContent.eyebrow}
        title={soboEventOverviewContent.title}
        description={soboEventOverviewContent.description}
        className="mb-8"
      />

      {/* Five Migrated Core Concepts from Landing/About.jsx */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {soboEventOverviewContent.coreConcepts.map((concept) => {
          const Icon = CONCEPT_ICONS[concept.iconKey] || BrainCircuit;
          return (
            <GlassCard key={concept.id} variant="standard" padding="md">
              <div className="space-y-3">
                <div
                  className="inline-flex p-2.5 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </div>
                <h3 className="text-[length:var(--sg-text-body-size)] font-semibold text-[var(--sg-text-primary)]">
                  {concept.title}
                </h3>
                <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                  {concept.description}
                </p>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <GlassDivider spacing="lg" />

      {/* Event Highlights */}
      <div className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-accent-blue)]">
            {soboHighlightsContent.eyebrow}
          </p>
          <h3 className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h2-size)] leading-[var(--sg-leading-h2)] text-[var(--sg-text-primary)]">
            {soboHighlightsContent.title}
          </h3>
          <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]">
            {soboHighlightsContent.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {soboHighlightsContent.items.map((item) => (
            <GlassCard key={item.id} variant="subtle" padding="lg">
              <h4 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                {item.title}
              </h4>
              <p className="mt-2 text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                {item.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}

export default SoboEventOverview;
