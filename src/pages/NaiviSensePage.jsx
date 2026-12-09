import { useEffect } from 'react';
import {
  NaiviSenseCapabilities,
  NaiviSenseDemo,
  NaiviSenseHero,
  NaiviSenseOverview,
  NaiviSenseProductTour,
  WorkflowIntelligence,
} from '../components/naivisense';
import { naiviSenseMeta, naiviSenseSections } from '../data/naivisense/sections';

const SECTION_COMPONENTS = {
  overview: NaiviSenseHero,
  'product-overview': NaiviSenseOverview,
  'workflow-intelligence': WorkflowIntelligence,
  capabilities: NaiviSenseCapabilities,
  'product-tour': NaiviSenseProductTour,
  'book-demo': NaiviSenseDemo,
};

/**
 * Main NaiviSense product showcase page composition.
 * Renders sections strictly from naiviSenseSections inside CorporateLayout
 * (shared Sangillence Navbar + Footer). Left-side internal navigation arrives in Prompt 09.
 */
function NaiviSensePage() {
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
      <div className="sg-naivisense-content">
        {naiviSenseSections.map((section) => {
          const SectionComponent = SECTION_COMPONENTS[section.id];
          if (!SectionComponent) return null;

          return (
            <SectionComponent
              key={section.id}
              id={section.id}
              surface={section.surface}
            />
          );
        })}
      </div>
    </div>
  );
}

export default NaiviSensePage;
