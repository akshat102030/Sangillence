import { naiviSenseSections } from '../../../data/naivisense/sections';

const VALID_SECTION_IDS = new Set(naiviSenseSections.map((section) => section.id));

export function getValidSectionIdFromHash(hash) {
  if (!hash) return null;
  const candidate = hash.startsWith('#') ? hash.slice(1) : hash;
  return VALID_SECTION_IDS.has(candidate) ? candidate : null;
}

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Scrolls to a NaiviSense section ID respecting CSS scroll-margin-top and
 * user reduced-motion preferences, updating the URL hash cleanly without
 * disturbing existing query parameters.
 */
export function scrollToNaiviSenseSection(sectionId, { updateHistory = true } = {}) {
  if (!sectionId || typeof document === 'undefined') return false;
  const target = document.getElementById(sectionId);
  if (!target) return false;

  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });

  if (updateHistory && typeof window !== 'undefined') {
    const nextHash = `#${sectionId}`;
    if (window.location.hash !== nextHash) {
      const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
      window.history.pushState(null, '', nextUrl);
    }
  }

  return true;
}
