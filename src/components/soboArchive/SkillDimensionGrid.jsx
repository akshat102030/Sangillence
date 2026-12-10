import {
  ORIGINAL_SHOWCASE_SKILLS,
  REPORT_SCORED_DIMENSIONS,
  SEPARATE_REPORT_METRICS,
} from '../../data/sobo/cognitiveModel';
import { GlassCard, GlassPanel } from '../ui';

/**
 * Structured comparison rendering:
 * A. Nine Report-Scored Dimensions (exact score fields)
 * B. Original Ten Carousel Concepts (SkillsCarousal.jsx)
 * C. Six Separate Report Metrics kept outside the 9-axis radar
 */
function SkillDimensionGrid() {
  return (
    <div className="space-y-6">
      {/* A. Nine Report-Scored Dimensions */}
      <GlassPanel variant="standard" padding="lg">
        <div className="space-y-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
              Report Schema (resultUtils.js)
            </p>
            <h3 className="mt-1 text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
              Nine Scored Skill Dimensions
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {REPORT_SCORED_DIMENSIONS.map((dim) => (
              <GlassCard key={dim.id} variant="subtle" padding="sm">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
                    {dim.name}
                  </h4>
                  <code className="px-2 py-0.5 rounded-[var(--sg-radius-xs)] bg-[var(--sg-brand-tint)] text-[11px] font-mono text-[var(--sg-accent-blue)]">
                    {dim.scoreField}
                  </code>
                </div>
                <p className="mt-1.5 text-[length:var(--sg-text-caption-size)] leading-[var(--sg-leading-caption)] text-[var(--sg-text-secondary)]">
                  {dim.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </GlassPanel>

      {/* B. Original 10 Skills Carousel Terminology */}
      <GlassPanel variant="standard" padding="lg">
        <div className="space-y-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
              Original Landing Carousel (SkillsCarousal.jsx)
            </p>
            <h3 className="mt-1 text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
              Ten Publicly Presented Skill Concepts
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {ORIGINAL_SHOWCASE_SKILLS.map((skill, idx) => (
              <GlassCard key={skill.id} variant="subtle" padding="sm">
                <span className="font-mono text-[11px] text-[var(--sg-text-muted)]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h4 className="mt-0.5 text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
                  {skill.name}
                </h4>
                <p className="mt-1 text-[length:var(--sg-text-caption-size)] leading-[var(--sg-leading-caption)] text-[var(--sg-text-secondary)]">
                  {skill.description}
                </p>
                {skill.note && (
                  <p className="mt-1.5 text-[11px] text-[var(--sg-accent-blue)]">
                    {skill.note}
                  </p>
                )}
              </GlassCard>
            ))}
          </div>
        </div>
      </GlassPanel>

      {/* C. Separate Standalone Report Metrics */}
      <GlassPanel variant="subtle" padding="lg">
        <div className="space-y-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
              Separate Report Metrics
            </p>
            <h3 className="mt-1 text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
              Additional Summary Fields Kept Outside the 9-Axis Radar
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {SEPARATE_REPORT_METRICS.map((metric) => (
              <GlassCard key={metric.field} variant="standard" padding="md">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
                    {metric.displayLabel}
                  </h4>
                  <code className="px-2 py-0.5 rounded-[var(--sg-radius-xs)] bg-[var(--sg-brand-tint)] text-[11px] font-mono text-[var(--sg-accent-blue)] shrink-0">
                    {metric.field}
                  </code>
                </div>
                <p className="mt-2 text-[length:var(--sg-text-caption-size)] leading-[var(--sg-leading-caption)] text-[var(--sg-text-secondary)]">
                  {metric.confirmedBehavior}
                </p>
                <p className="mt-2 pt-2 border-t border-[var(--sg-border-subtle)] text-[11px] text-[var(--sg-text-muted)]">
                  {metric.clarificationStatus}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}

export default SkillDimensionGrid;
