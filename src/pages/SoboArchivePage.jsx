import { useEffect } from 'react';
import {
  SoboArchiveGallery,
  SoboArchiveHero,
  SoboAwardsOverview,
  SoboCognitiveModelOverview,
  SoboEventOverview,
  SoboResultsOverview,
} from '../components/soboArchive';
import { SOBO_ARCHIVE_META } from '../data/sobo/archiveContent';

/**
 * Dedicated SOBO'25 Open Book Olympiad Historical Archive (/sobo/archive).
 * Independent, read-only historical record preserving completed event content
 * separately from live SOBO school access and examination flows.
 */
function SoboArchivePage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = SOBO_ARCHIVE_META.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag ? descriptionTag.getAttribute('content') : null;
    if (descriptionTag) {
      descriptionTag.setAttribute('content', SOBO_ARCHIVE_META.description);
    }

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonicalTag;
    const previousCanonical = canonicalTag ? canonicalTag.getAttribute('href') : null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', SOBO_ARCHIVE_META.canonicalUrl);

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
      <SoboArchiveHero id="sobo-archive-overview" surface="default" />
      <SoboEventOverview id="sobo-highlights" surface="alt" />
      <SoboAwardsOverview id="sobo-awards" surface="default" />
      <SoboCognitiveModelOverview id="sobo-cognitive-model" surface="alt" />
      <SoboResultsOverview id="sobo-results" surface="default" />
      <SoboArchiveGallery id="sobo-gallery" surface="alt" />
    </div>
  );
}

export default SoboArchivePage;
