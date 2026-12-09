import { NAIVISENSE_BRAND } from '../../../data/naivisense/sections';

/**
 * Typographic parent-to-product identity mark ("Sangillence presents NaiviSense").
 * Used because no dedicated NaiviSense SVG/PNG logo asset exists in the repository.
 */
function NaiviSenseBrandMark({ className = '' }) {
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 sg-naivisense-badge ${className}`.trim()}
    >
      <span className="font-semibold text-[var(--sg-text-primary)]">
        {NAIVISENSE_BRAND.parentCompany}
      </span>
      <span className="text-[var(--sg-text-muted)]" aria-hidden="true">
        presents
      </span>
      <span className="font-bold text-[var(--sg-accent-blue)]">
        {NAIVISENSE_BRAND.productName}
      </span>
    </div>
  );
}

export default NaiviSenseBrandMark;
