import { NAIVISENSE_BRAND } from '../../../data/naivisense/sections';

/**
 * Typographic parent-to-product identity mark ("SANGILLENCE PRESENTS · NaiviSense").
 * Used because no dedicated NaiviSense SVG/PNG logo asset exists in the repository.
 */
function NaiviSenseBrandMark({ className = '' }) {
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 sg-naivisense-badge ${className}`.trim()}
    >
      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-text-secondary)]">
        {NAIVISENSE_BRAND.eyebrow}
      </span>
      <span className="text-[var(--sg-border-strong)]" aria-hidden="true">
        ·
      </span>
      <span className="font-bold text-[var(--sg-accent-blue)]">
        {NAIVISENSE_BRAND.productName}
      </span>
    </div>
  );
}

export default NaiviSenseBrandMark;
