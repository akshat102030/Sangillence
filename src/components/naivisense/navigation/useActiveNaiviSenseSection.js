import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getValidSectionIdFromHash,
  scrollToNaiviSenseSection,
} from './scrollUtils';

const MANUAL_SCROLL_LOCK_MS = 850;

/**
 * Tracks active NaiviSense showcase section via IntersectionObserver while
 * coordinating manual click navigation and browser hash history cleanly.
 */
export function useActiveNaiviSenseSection(sections) {
  const defaultId = sections[0]?.id || 'overview';

  const [activeSectionId, setActiveSectionId] = useState(() => {
    if (typeof window === 'undefined') return defaultId;
    return getValidSectionIdFromHash(window.location.hash) || defaultId;
  });

  const lockRef = useRef({ active: false, timerId: null });
  const visibilityMapRef = useRef(new Map());
  const routePathnameRef = useRef(
    typeof window !== 'undefined' ? window.location.pathname : '/naivisense'
  );

  const releaseManualLock = useCallback(() => {
    if (lockRef.current.timerId) {
      window.clearTimeout(lockRef.current.timerId);
      lockRef.current.timerId = null;
    }
    lockRef.current.active = false;
  }, []);

  const engageManualLock = useCallback(() => {
    releaseManualLock();
    lockRef.current.active = true;
    lockRef.current.timerId = window.setTimeout(() => {
      lockRef.current.active = false;
      lockRef.current.timerId = null;
    }, MANUAL_SCROLL_LOCK_MS);
  }, [releaseManualLock]);

  const navigateToSection = useCallback(
    (sectionId, event) => {
      if (event) {
        event.preventDefault();
      }
      setActiveSectionId(sectionId);
      engageManualLock();
      scrollToNaiviSenseSection(sectionId, { updateHistory: true });
    },
    [engageManualLock]
  );

  // Release click-scroll lock cleanly once native scrollend completes (where supported)
  useEffect(() => {
    if (typeof window === 'undefined' || !('onscrollend' in window)) {
      return undefined;
    }

    const handleScrollEnd = () => {
      if (lockRef.current.active) {
        releaseManualLock();
      }
    };

    window.addEventListener('scrollend', handleScrollEnd, { passive: true });
    return () => {
      window.removeEventListener('scrollend', handleScrollEnd);
    };
  }, [releaseManualLock]);

  // Scroll cleanly to initial hash target on direct load / page reload after lazy mount
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const initialHashId = getValidSectionIdFromHash(window.location.hash);
    if (!initialHashId) return undefined;

    setActiveSectionId(initialHashId);
    engageManualLock();

    const rafId = window.requestAnimationFrame(() => {
      scrollToNaiviSenseSection(initialHashId, { updateHistory: false });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [engageManualLock]);

  // Support browser back/forward navigation across #section-id hashes
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const syncFromHash = () => {
      if (window.location.pathname !== routePathnameRef.current) return;
      const hashId = getValidSectionIdFromHash(window.location.hash);
      if (hashId) {
        setActiveSectionId(hashId);
        engageManualLock();
        scrollToNaiviSenseSection(hashId, { updateHistory: false });
      } else {
        setActiveSectionId(defaultId);
        engageManualLock();
        scrollToNaiviSenseSection(defaultId, { updateHistory: false });
      }
    };

    window.addEventListener('popstate', syncFromHash);
    window.addEventListener('hashchange', syncFromHash);

    return () => {
      window.removeEventListener('popstate', syncFromHash);
      window.removeEventListener('hashchange', syncFromHash);
      releaseManualLock();
    };
  }, [defaultId, engageManualLock, releaseManualLock]);

  // Observe visible sections without scroll-event DOM polling
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const visibilityMap = visibilityMapRef.current;
    visibilityMap.clear();

    const orderedIds = sections.map((section) => section.id);
    const elements = orderedIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const pickActiveFromVisibility = () => {
      if (lockRef.current.active) return;

      // Bottom-of-page guard so shorter final sections (#book-demo) activate reliably
      const docHeight = document.documentElement.scrollHeight;
      const viewportBottom = window.scrollY + window.innerHeight;
      if (docHeight > window.innerHeight && viewportBottom >= docHeight - 24) {
        const lastId = orderedIds[orderedIds.length - 1];
        if (lastId) {
          setActiveSectionId((prev) => (prev === lastId ? prev : lastId));
        }
        return;
      }

      const intersecting = [];
      for (const id of orderedIds) {
        const entry = visibilityMap.get(id);
        if (entry && entry.isIntersecting) {
          intersecting.push(entry);
        }
      }

      if (intersecting.length === 0) return;

      // Prefer section whose top is closest to the upper reading band below sticky navbar
      const readingAnchorY = 128;
      intersecting.sort((a, b) => {
        const distA = Math.abs(a.boundingClientRect.top - readingAnchorY);
        const distB = Math.abs(b.boundingClientRect.top - readingAnchorY);
        return distA - distB;
      });

      const nextId = intersecting[0].target.id;
      setActiveSectionId((prev) => (prev === nextId ? prev : nextId));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibilityMap.set(entry.target.id, entry);
        }
        pickActiveFromVisibility();
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      visibilityMap.clear();
    };
  }, [sections]);

  return { activeSectionId, navigateToSection };
}
