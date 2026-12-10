import { useCallback, useEffect, useRef, useState } from 'react';
import {
  NaiviSenseCapabilities,
  NaiviSenseDemo,
  NaiviSenseHero,
  NaiviSenseMobileNav,
  NaiviSenseOverview,
  NaiviSenseProductTour,
  NaiviSenseSidebar,
  NaiviSenseTour,
  WorkflowIntelligence,
  useActiveNaiviSenseSection,
} from '../components/naivisense';
import { TOUR_COMPLETION_STORAGE_KEY } from '../data/naivisense/productTour';
import { naiviSenseMeta, naiviSenseSections } from '../data/naivisense/sections';

const SECTION_COMPONENTS = {
  overview: NaiviSenseHero,
  'product-overview': NaiviSenseOverview,
  'workflow-intelligence': WorkflowIntelligence,
  capabilities: NaiviSenseCapabilities,
  'product-tour': NaiviSenseProductTour,
  'book-demo': NaiviSenseDemo,
};

function readTourCompleted() {
  try {
    return (
      typeof window !== 'undefined' &&
      window.localStorage?.getItem(TOUR_COMPLETION_STORAGE_KEY) === 'true'
    );
  } catch {
    return false;
  }
}

/**
 * Main NaiviSense product showcase page composition.
 * Coordinates connected internal navigation, interactive Product Tour modal,
 * and shared Sangillence CorporateLayout.
 */
function NaiviSensePage() {
  const { activeSectionId, navigateToSection } =
    useActiveNaiviSenseSection(naiviSenseSections);

  const [isTourOpen, setIsTourOpen] = useState(false);
  const [hasCompletedTour, setHasCompletedTour] = useState(readTourCompleted);
  const tourTriggerRef = useRef(null);

  const handleOpenTour = useCallback(
    (triggerEl = null) => {
      if (isTourOpen) return;
      tourTriggerRef.current = triggerEl || document.activeElement;
      setIsTourOpen(true);
    },
    [isTourOpen]
  );

  const handleCloseTour = useCallback(() => {
    setIsTourOpen(false);
  }, []);

  const handleTourCompleted = useCallback(() => {
    setHasCompletedTour(true);
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = naiviSenseMeta.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag ? descriptionTag.getAttribute('content') : null;
    if (descriptionTag) {
      descriptionTag.setAttribute('content', naiviSenseMeta.description);
    }

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonicalTag;
    const previousCanonical = canonicalTag ? canonicalTag.getAttribute('href') : null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', naiviSenseMeta.canonicalUrl);

    return () => {
      document.title = previousTitle;
      if (descriptionTag && previousDescription !== null) {
        descriptionTag.setAttribute('content', previousDescription);
      }
      if (createdCanonical && canonicalTag.parentNode) {
        canonicalTag.parentNode.removeChild(canonicalTag);
      } else if (canonicalTag && previousCanonical !== null) {
        canonicalTag.setAttribute('href', previousCanonical);
      }
    };
  }, []);

  return (
    <div className="sg-naivisense-page" data-naivisense-layout="page">
      <NaiviSenseMobileNav
        sections={naiviSenseSections}
        activeSectionId={activeSectionId}
        onNavigate={navigateToSection}
      />

      <div className="sg-naivisense-shell">
        <NaiviSenseSidebar
          sections={naiviSenseSections}
          activeSectionId={activeSectionId}
          onNavigate={navigateToSection}
        />

        <div className="sg-naivisense-content">
          {naiviSenseSections.map((section) => {
            const SectionComponent = SECTION_COMPONENTS[section.id];
            if (!SectionComponent) return null;

            const extraProps = {};
            if (section.id === 'overview') {
              extraProps.onNavigateSection = navigateToSection;
              extraProps.onOpenTour = handleOpenTour;
            } else if (section.id === 'product-tour') {
              extraProps.onNavigateSection = navigateToSection;
              extraProps.onOpenTour = handleOpenTour;
              extraProps.hasCompletedTour = hasCompletedTour;
            }

            return (
              <SectionComponent
                key={section.id}
                id={section.id}
                surface={section.surface}
                {...extraProps}
              />
            );
          })}
        </div>
      </div>

      <NaiviSenseTour
        isOpen={isTourOpen}
        onClose={handleCloseTour}
        returnFocusRef={tourTriggerRef}
        onNavigateSection={navigateToSection}
        onCompleted={handleTourCompleted}
      />
    </div>
  );
}

export default NaiviSensePage;
