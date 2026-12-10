import { ROUTE_PATHS } from '../../routes/routePaths.js';

/**
 * Centralized content & photo manifest for the Naivedyam Pilot Testing Centre
 * section on the Sangillence About page (#naivedyam).
 *
 * IMPORTANT VERIFICATION & SAFEGUARDING RULE:
 * No verified, public-consent-cleared Naivedyam photographs exist in the
 * repository yet. Only add entries to `naivedyamPhotos` (up to 3 images) once
 * genuine centre photos are placed in `src/assets/naivedyam/` (or approved CDN
 * storage), parent/guardian consent is verified, and images contain zero exposed
 * personal names, contact details, or sensitive records.
 */
export const NAIVEDYAM_SECTION_META = {
  id: 'naivedyam',
  eyebrow: 'SANGILLENCE PILOT TESTING CENTRE',
  title: 'Naivedyam',
  subtitle: 'Naivedyam — Sangillence Pilot Testing Centre',
  description:
    "Naivedyam serves as Sangillence's Pilot Testing Centre, connected directly to Sangillence's broader educational and technology initiatives.",
  supportingText:
    'Presented as part of Sangillence rather than an independent organization, this showcase focuses on verified identity and respectful, privacy-conscious documentation.',
};

export const naivedyamHighlights = [
  {
    id: 'parent-relationship',
    title: 'Part of Sangillence',
    description:
      "Presented as Sangillence's dedicated Pilot Testing Centre rather than a standalone school, clinic, or separate institution.",
  },
  {
    id: 'verified-gallery',
    title: 'Approved Visual Showcase',
    description:
      'Designed to highlight two or three genuine Naivedyam photographs alongside neutral, context-appropriate descriptions.',
  },
  {
    id: 'privacy-first',
    title: 'Privacy & Safeguarding First',
    description:
      'Public documentation excludes personal identities, sensitive assessment records, unverified statistics, and unrelated imagery.',
  },
];

/**
 * Approved Naivedyam photographs (2–3 items target when assets are supplied).
 * Keep empty until genuine, consent-cleared centre photographs are added.
 *
 * @type {Array<{
 *   id: string,
 *   src: string,
 *   alt: string,
 *   caption?: string,
 *   role?: 'primary' | 'supporting',
 *   aspectRatio?: '16/10' | '4/3' | '3/2',
 *   width?: number,
 *   height?: number,
 *   consentVerified: boolean,
 * }>}
 */
export const naivedyamPhotos = [];

export const naivedyamFallbackNotice = {
  badge: 'Safeguarding & Documentation Notice',
  title: 'Authorized Centre Photography Pending Review',
  description:
    'Visual documentation from the Naivedyam Pilot Testing Centre will be published here once genuine photographs complete parent/guardian authorization and child-safeguarding review. Unrelated or stock imagery is never substituted.',
  checklist: [
    'Verified Naivedyam provenance only',
    'Documented consent and privacy review required',
    'Zero exposed personal names or private records',
  ],
  primaryAction: {
    label: 'Explore NaiviSense',
    path: ROUTE_PATHS.NAIVISENSE,
  },
  secondaryAction: {
    label: 'Contact Sangillence',
    path: ROUTE_PATHS.CONTACT,
  },
};

/**
 * Returns up to 3 consent-verified, source-present Naivedyam photographs.
 */
export function getApprovedNaivedyamPhotos(photos = naivedyamPhotos) {
  if (!Array.isArray(photos)) {
    return [];
  }

  return photos
    .filter(
      (item) =>
        item &&
        item.consentVerified === true &&
        typeof item.src === 'string' &&
        item.src.trim().length > 0 &&
        typeof item.alt === 'string' &&
        item.alt.trim().length > 0
    )
    .slice(0, 3);
}
