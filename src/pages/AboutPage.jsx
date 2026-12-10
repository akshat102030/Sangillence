import { useEffect } from 'react';
import {
  AboutHero,
  BeliefSection,
  FlagshipProjects,
  VisionMission,
  WhoWeAre,
} from '../components/about';
import { CompanyTimeline } from '../components/company';
import { ABOUT_PAGE_META } from '../data/company/aboutContent';

/**
 * Sangillence About Page (/about) composed modularly in accordance with
 * the corporate architecture:
 *   1. AboutHero
 *   2. WhoWeAre
 *   3. VisionMission
 *   4. FlagshipProjects (SOBO + NaiviSense + SIS note)
 *   5. [Prompt 17] Naivedyam Pilot Testing Centre integrates here
 *   6. CompanyTimeline (#company-timeline)
 *   7. [Prompt 18] Company Achievements integrates here
 *   8. BeliefSection
 */
function AboutPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = ABOUT_PAGE_META.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag ? descriptionTag.getAttribute('content') : null;
    if (descriptionTag) {
      descriptionTag.setAttribute('content', ABOUT_PAGE_META.description);
    }

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonicalTag;
    const previousCanonical = canonicalTag ? canonicalTag.getAttribute('href') : null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', ABOUT_PAGE_META.canonicalUrl);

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
      <AboutHero id="about-hero" surface="default" />
      <WhoWeAre id="who-we-are" surface="alt" />
      <VisionMission id="vision-mission" surface="default" />
      <FlagshipProjects id="flagship-projects" surface="alt" />

      {/* Prompt 17 integrates Naivedyam Pilot Testing Centre here */}

      <CompanyTimeline id="company-timeline" surface="default" />

      {/* Prompt 18 integrates Company Achievements here */}

      <BeliefSection id="our-belief" surface="alt" />
    </div>
  );
}

export default AboutPage;
