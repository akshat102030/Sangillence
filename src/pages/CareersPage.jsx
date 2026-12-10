import { useEffect } from 'react';
import {
  CareersHero,
  CareersWorkOverview,
  NoOpenPositions,
} from '../components/Careers';
import { CAREERS_PAGE_META } from '../data/company/careersContent';

/**
 * Sangillence Careers Page (/careers) rendered inside the shared CorporateLayout
 * (preserving the single global Navbar and Footer without any duplicate header).
 */
function CareersPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = CAREERS_PAGE_META.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag ? descriptionTag.getAttribute('content') : null;
    if (descriptionTag) {
      descriptionTag.setAttribute('content', CAREERS_PAGE_META.description);
    }

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonicalTag;
    const previousCanonical = canonicalTag ? canonicalTag.getAttribute('href') : null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', CAREERS_PAGE_META.canonicalUrl);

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
    <div className="bg-[var(--sg-bg-primary)] text-[var(--sg-text-primary)] overflow-x-clip">
      <CareersHero id="careers-hero" surface="default" />
      <NoOpenPositions id="open-positions" surface="alt" />
      <CareersWorkOverview id="sangillence-work" surface="default" />
    </div>
  );
}

export default CareersPage;
