import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { PRESERVE_SCROLL_PATTERNS } from './routeConfig';

/**
 * Manages client-side scroll restoration across route transitions:
 * - Scrolls to hash targets when #hash is present
 * - Preserves browser Back/Forward (POP) scroll position
 * - Avoids forced resets on exam / multi-step application routes
 * - Scrolls to top on forward navigation to standard pages
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        return;
      }
    }

    if (navigationType === 'POP') {
      return;
    }

    const shouldPreserve = PRESERVE_SCROLL_PATTERNS.some((pattern) =>
      pattern.test(pathname)
    );
    if (shouldPreserve) {
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash, navigationType]);

  return null;
}

export default ScrollManager;
