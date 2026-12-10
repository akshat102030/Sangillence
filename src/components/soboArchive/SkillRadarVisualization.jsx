import { REPORT_SCORED_DIMENSIONS } from '../../data/sobo/cognitiveModel';
import { GlassCard, GlassPanel } from '../ui';

const CENTER_X = 210;
const CENTER_Y = 190;
const MAX_RADIUS = 118;
const RINGS = [2, 4, 6, 8, 10];

function getPoint(angleRad, radius) {
  return {
    x: Number((CENTER_X + radius * Math.cos(angleRad)).toFixed(2)),
    y: Number((CENTER_Y + radius * Math.sin(angleRad)).toFixed(2)),
  };
}

/**
 * Pure SVG 9-axis radar illustration representing the exact nine scored
 * dimensions in resultUtils.js (L_Score through CV_Score).
 * Uses illustrative conceptual pattern values only; pairs with a compact list on mobile.
 */
function SkillRadarVisualization() {
  const count = REPORT_SCORED_DIMENSIONS.length;
  const angleStep = (Math.PI * 2) / count;
  const startAngle = -Math.PI / 2;

  const axisData = REPORT_SCORED_DIMENSIONS.map((dim, index) => {
    const angle = startAngle + index * angleStep;
    const outer = getPoint(angle, MAX_RADIUS);
    const labelPoint = getPoint(angle, MAX_RADIUS + 26);
    const valueRadius = (dim.illustrativeExampleValue / 10) * MAX_RADIUS;
    const valuePoint = getPoint(angle, valueRadius);

    let textAnchor = 'middle';
    if (Math.cos(angle) > 0.25) textAnchor = 'start';
    else if (Math.cos(angle) < -0.25) textAnchor = 'end';

    return {
      ...dim,
      outer,
      labelPoint,
      valuePoint,
      textAnchor,
    };
  });

  const valuePolygonPoints = axisData
    .map((d) => `${d.valuePoint.x},${d.valuePoint.y}`)
    .join(' ');

  return (
    <GlassPanel variant="elevated" padding="lg" elevated>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[11px] font-semibold text-[var(--sg-accent-blue)]">
            Illustrative Example Pattern · 9 Report Axes
          </span>
          <span className="font-mono text-[11px] text-[var(--sg-text-muted)]">
            Scale 0–10 (Example Only)
          </span>
        </div>

        <div>
          <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
            Nine-Axis SkillDNA Profile Shape
          </h3>
          <p className="mt-1 text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]">
            Visualizes strictly the 9 numeric dimensions plotted in individual PDF
            reports (`L_Score` through `CV_Score`). No private student records or
            national averages are represented.
          </p>
        </div>

        {/* Desktop & Tablet Clean Vector Radar */}
        <div className="hidden sm:block w-full">
          <svg
            viewBox="0 0 420 380"
            role="img"
            aria-labelledby="sg-sobo-radar-title"
            aria-describedby="sg-sobo-radar-desc"
            className="w-full max-w-[440px] mx-auto h-auto overflow-visible"
          >
            <title id="sg-sobo-radar-title">
              Nine-Axis SOBO Cognitive Report Radar Structure
            </title>
            <desc id="sg-sobo-radar-desc">
              Illustrative nine-point radar spanning Logical, Analytical, Memory,
              Critical Thinking, Observational, Research, Out-of-Box Thinking,
              Meta-cognition, and Creativity.
            </desc>

            {/* Concentric Grid Rings */}
            {RINGS.map((ring) => {
              const r = (ring / 10) * MAX_RADIUS;
              const ringPoints = REPORT_SCORED_DIMENSIONS.map((_, idx) => {
                const pt = getPoint(startAngle + idx * angleStep, r);
                return `${pt.x},${pt.y}`;
              }).join(' ');
              return (
                <polygon
                  key={ring}
                  points={ringPoints}
                  fill="none"
                  stroke="var(--sg-border-standard)"
                  strokeWidth="1"
                  strokeDasharray={ring === 10 ? undefined : '3 3'}
                />
              );
            })}

            {/* Axis Spokes & Labels */}
            {axisData.map((axis) => (
              <g key={axis.id}>
                <line
                  x1={CENTER_X}
                  y1={CENTER_Y}
                  x2={axis.outer.x}
                  y2={axis.outer.y}
                  stroke="var(--sg-border-subtle)"
                  strokeWidth="1"
                />
                <text
                  x={axis.labelPoint.x}
                  y={axis.labelPoint.y}
                  textAnchor={axis.textAnchor}
                  dominantBaseline="middle"
                  fill="var(--sg-text-primary)"
                  fontSize="11"
                  fontWeight="600"
                >
                  {axis.shortLabel}
                </text>
              </g>
            ))}

            {/* Illustrative Example Polygon */}
            <polygon
              points={valuePolygonPoints}
              fill="var(--sg-brand-tint)"
              stroke="var(--sg-accent-blue)"
              strokeWidth="2"
            />

            {axisData.map((axis) => (
              <circle
                key={`${axis.id}-dot`}
                cx={axis.valuePoint.x}
                cy={axis.valuePoint.y}
                r="3.5"
                fill="var(--sg-accent-blue)"
                stroke="var(--sg-bg-elevated)"
                strokeWidth="1.5"
              />
            ))}
          </svg>
        </div>

        {/* Accessible Text Summary (Compact on Mobile, Screen-Reader Friendly Always) */}
        <ul
          aria-label="Nine scored report axes"
          className="grid grid-cols-1 sm:hidden gap-2"
        >
          {REPORT_SCORED_DIMENSIONS.map((dim) => (
            <li key={dim.id}>
              <GlassCard variant="subtle" padding="sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
                    {dim.name}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--sg-accent-blue)]">
                    {dim.scoreField} (Ex: {dim.illustrativeExampleValue}/10)
                  </span>
                </div>
              </GlassCard>
            </li>
          ))}
        </ul>

        <p className="text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)]">
          Illustrative shape only — `Intelligence` is intentionally excluded from
          these 9 radar axes to match `resultUtils.js` verbatim.
        </p>
      </div>
    </GlassPanel>
  );
}

export default SkillRadarVisualization;
