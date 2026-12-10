import { ROUTE_PATHS } from '../../routes/routePaths.js';

/**
 * Authoritative, evidence-verified Sangillence Company Achievements manifest.
 *
 * STRICT EDITORIAL RULES:
 * - Only verified organization-level accomplishments supported by repository
 *   documents, official certificates, or verified initiatives are included.
 * - Individual student winner awards stay exclusively in the SOBO archive (/sobo/archive)
 *   and are never presented as Sangillence corporate awards.
 * - Announced upcoming/unarchived programmes (AI Synergy Hackathon 2026, ExplorA)
 *   and unverified legacy pilot statistics ("500+", "95%") are excluded.
 * - `evidenceSource` is internal traceability metadata and is never rendered publicly.
 */
export const ACHIEVEMENTS_SECTION_META = {
  id: 'achievements',
  eyebrow: 'Verified Track Record',
  title: 'Our Achievements',
  description:
    'A factual look at the verified institutional milestones and educational initiatives that have shaped Sangillence—distinguished cleanly from student awards and ongoing product showcases.',
  editorialNote:
    'Only company-level initiatives supported by verified credentials and documented records are published below. Event photography will be added as public approvals are confirmed.',
};

/**
 * Verified Sangillence achievements dataset.
 *
 * @type {Array<{
 *   id: string,
 *   title: string,
 *   description: string,
 *   category: string,
 *   date: string | null,
 *   image: string | null,
 *   imageAlt: string,
 *   imageAspect?: '4/3' | '16/10' | '3/2',
 *   relatedProject: string,
 *   highlights: string[],
 *   href?: string,
 *   linkLabel?: string,
 *   evidenceSource: string,
 *   status: 'verified',
 * }>}
 */
export const achievements = [
  {
    id: 'tiic-abv-iiitm-incubation',
    title: 'Incubation & Academic Facilitation at TIIC, ABV-IIITM Gwalior',
    description:
      'Sangillence is incubated at the Technology Innovation and Incubation Centre (TIIC), ABV-IIITM Gwalior, with formal assessment facilitation and academic engagement across Engineering Science leadership.',
    category: 'Institutional Collaborations',
    date: null,
    image: '/certificate/Certificate_of_Merit.png',
    imageAlt:
      'Official Sangillence Pvt Ltd certificate credential facilitated by TIIC ABV-IIITM Gwalior and reviewed with Engineering Science department leadership',
    imageAspect: '4/3',
    relatedProject: 'Sangillence Organization',
    highlights: [
      'Incubated at TIIC, ABV-IIITM Gwalior',
      'Co-facilitated educational credential framework with Engineering Science Dept leadership',
      'Clean separation from unverified student count claims',
    ],
    evidenceSource:
      'src/components/Careers/CareersHeader.jsx & public/certificate/Certificate_of_Merit.png',
    status: 'verified',
  },
  {
    id: 'sobo-25-company-delivery',
    title: "Delivery of SOBO'25 — Open Book Olympiad",
    description:
      "Designed and delivered Sangillence's open-book, skill-first assessment initiative on October 26, 2025—bringing structured multi-dimensional skill profiling and multi-tier digital recognition to participating schools.",
    category: 'Education & Initiatives',
    date: 'October 26, 2025',
    image: '/certificate/Certificate_of_Participation.png',
    imageAlt:
      'Official Sangillence Pvt Ltd and ABV-IIITM Gwalior co-signed participation certificate template issued under the SOBO initiative',
    imageAspect: '4/3',
    relatedProject: 'SOBO',
    highlights: [
      'Executed October 26, 2025 open-book skill Olympiad across participating schools',
      'Generated nine-dimension cognitive skill profiles paired with digital credentials',
      'Permanent awards & methodology preserved in the public SOBO archive',
    ],
    href: ROUTE_PATHS.SOBO_ARCHIVE,
    linkLabel: "Explore SOBO'25 Archive",
    evidenceSource:
      'src/data/sobo/archiveContent.js, src/data/winners.js & public/certificate/Certificate_of_Participation.png',
    status: 'verified',
  },
];

/**
 * Returns only verified achievement entries ready for public display.
 */
export function getVerifiedAchievements(items = achievements) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items.filter(
    (item) =>
      item &&
      item.status === 'verified' &&
      typeof item.title === 'string' &&
      item.title.trim().length > 0 &&
      typeof item.description === 'string' &&
      item.description.trim().length > 0
  );
}
