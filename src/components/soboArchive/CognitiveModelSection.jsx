import { Info } from 'lucide-react';
import { COGNITIVE_MODEL_META } from '../../data/sobo/cognitiveModel';
import { GlassCard, SectionContainer, SectionHeader } from '../ui';
import SkillDimensionGrid from './SkillDimensionGrid';
import SkillRadarVisualization from './SkillRadarVisualization';

/**
 * Completed Cognitive Model Section (#sobo-cognitive-model).
 * Combines explanation, the 9-axis SkillDNA radar illustration,
 * the 10-concept carousel preservation, and standalone report metric notes.
 */
function CognitiveModelSection({ id = 'sobo-cognitive-model', surface = 'alt' }) {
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
        eyebrow={COGNITIVE_MODEL_META.eyebrow}
        title={COGNITIVE_MODEL_META.title}
        description={COGNITIVE_MODEL_META.description}
        supporting={
          <div className="mt-2 inline-flex items-start sm:items-center gap-2 px-3 py-2 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
            <Info
              size={15}
              className="shrink-0 mt-0.5 sm:mt-0 text-[var(--sg-accent-blue)]"
              aria-hidden="true"
            />
            <span>{COGNITIVE_MODEL_META.nonDiagnosticNotice}</span>
          </div>
        }
        className="mb-8"
      />

      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <SkillRadarVisualization />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <GlassCard variant="standard" padding="lg">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
                Why Multi-Dimensional Assessment
              </p>
              <h3 className="mt-1.5 text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                Looking Beyond One Aggregate Number
              </h3>
              <p className="mt-2 text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                Open-book questions ask students to interpret sources, weigh evidence,
                and think creatively. Presenting distinct dimensions alongside summary
                notes helped students and mentors see where reasoning habits were
                strongest versus where support could help.
              </p>
            </GlassCard>

            <GlassCard variant="subtle" padding="md">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
                Preserved Source Distinction
              </p>
              <p className="mt-1.5 text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                {COGNITIVE_MODEL_META.terminologyClarification}
              </p>
            </GlassCard>
          </div>
        </div>

        <SkillDimensionGrid />
      </div>
    </SectionContainer>
  );
}

export default CognitiveModelSection;
