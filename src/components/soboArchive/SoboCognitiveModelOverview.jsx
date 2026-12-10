import { Brain, Info } from 'lucide-react';
import { soboCognitiveModelContent } from '../../data/sobo/archiveContent';
import { GlassCard, GlassPanel, SectionContainer, SectionHeader } from '../ui';

/**
 * Cognitive Measurement Model Overview (#sobo-cognitive-model).
 * Introduces the multi-skill open-book approach and transparently documents
 * the 10-skill landing carousel vs 9-axis PDF radar report discrepancy for Prompt 14.
 */
function SoboCognitiveModelOverview({
  id = 'sobo-cognitive-model',
  surface = 'alt',
}) {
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
        eyebrow={soboCognitiveModelContent.eyebrow}
        title={soboCognitiveModelContent.title}
        description={soboCognitiveModelContent.description}
        supporting={
          <div className="mt-2 inline-flex items-start sm:items-center gap-2 px-3 py-2 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
            <Info
              size={15}
              className="shrink-0 mt-0.5 sm:mt-0 text-[var(--sg-accent-blue)]"
              aria-hidden="true"
            />
            <span>{soboCognitiveModelContent.disclaimerNote}</span>
          </div>
        }
        className="mb-8"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Source A: 10 Skills in Landing/SkillsCarousal.jsx */}
        <div className="lg:col-span-7">
          <GlassPanel variant="standard" padding="lg">
            <div className="flex items-center gap-2.5 mb-4">
              <Brain
                size={20}
                className="text-[var(--sg-accent-blue)] shrink-0"
                aria-hidden="true"
              />
              <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                Showcase Skill Dimensions (10 Listed)
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {soboCognitiveModelContent.carouselSkillsTen.map((skill) => (
                <GlassCard key={skill.name} variant="subtle" padding="sm">
                  <p className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
                    {skill.name}
                  </p>
                  <p className="mt-0.5 text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
                    {skill.summary}
                  </p>
                </GlassCard>
              ))}
            </div>
          </GlassPanel>
        </div>

        {/* Source B: 9 Scored Radar Axes in resultUtils.js + Reconciliation Note */}
        <div className="lg:col-span-5 space-y-5">
          <GlassPanel variant="standard" padding="lg">
            <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
              Individual Radar Report Axes (9 Scored)
            </h3>
            <p className="mt-1.5 text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]">
              Dimensions plotted in the student PDF cognitive profile (`resultUtils.js`):
            </p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {soboCognitiveModelContent.reportDimensionsNine.map((dim) => (
                <li
                  key={dim}
                  className="px-3 py-1.5 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] font-medium text-[var(--sg-text-primary)]"
                >
                  {dim}
                </li>
              ))}
            </ul>
          </GlassPanel>

          <GlassCard variant="subtle" padding="md">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
              Source Alignment Note
            </p>
            <p className="mt-1.5 text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
              {soboCognitiveModelContent.discrepancyNote}
            </p>
          </GlassCard>
        </div>
      </div>
    </SectionContainer>
  );
}

export default SoboCognitiveModelOverview;
