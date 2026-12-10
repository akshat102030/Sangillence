import { ROUTE_PATHS } from '../../routes/routePaths.js';

/**
 * Centralized metadata & hiring state for the Sangillence Careers page (/careers).
 *
 * `hiringStatus: 'no-open-positions'` and `positions: []` reflect the current
 * absence of open recruitment roles. Verified openings can be added directly to
 * `positions` later without changing page structure.
 */
export const CAREERS_PAGE_META = {
  title: 'Careers at Sangillence | Opportunities and Updates',
  description:
    'Check Sangillence careers updates and current hiring status. There are no open positions at the moment—visit our Contact page for general enquiries.',
  canonicalUrl: 'https://sangillence.com/careers',
};

export const careersHeroContent = {
  eyebrow: 'CAREERS AT SANGILLENCE',
  headline: 'Opportunities to Build What Matters',
  description:
    'Sangillence brings together skill-centered educational initiatives and coordinated technology products. Verified career openings are published on this page whenever active recruitment begins.',
};

export const careerPageContent = {
  hiringStatus: 'no-open-positions',
  positions: [],
  statusBadge: 'Current Hiring Status',
  heading: 'No Open Positions at the Moment',
  description:
    'Sangillence does not currently have any open recruitment positions. Please revisit this page for future opportunities as new roles become available.',
  enquiryClarification:
    'For general company or collaboration enquiries unrelated to job applications, please reach us through our Contact page.',
  contactCta: {
    label: 'Contact Sangillence',
    path: ROUTE_PATHS.CONTACT,
  },
};

export const careersWorkOverview = {
  eyebrow: 'What We Build',
  title: 'Areas Across Sangillence',
  description:
    'While recruitment is paused, you can explore Sangillence’s verified initiatives and flagship work across education and technology.',
  areas: [
    {
      id: 'naivisense-work',
      title: 'NaiviSense Product',
      description:
        'A structured care and development workflow connecting parents, therapists, and educators around organized child profiles and guided home continuity.',
      linkLabel: 'Explore NaiviSense',
      path: ROUTE_PATHS.NAIVISENSE,
    },
    {
      id: 'sobo-work',
      title: "SOBO'25 Initiative",
      description:
        'An AI-supported open-book Olympiad built to assess analytical reasoning, research, creativity, and multi-dimensional thinking.',
      linkLabel: "Explore SOBO'25 Archive",
      path: ROUTE_PATHS.SOBO_ARCHIVE,
    },
    {
      id: 'naivedyam-work',
      title: 'Naivedyam Pilot Testing Centre',
      description:
        'Sangillence’s dedicated Pilot Testing Centre connecting our broader educational and technology initiatives.',
      linkLabel: 'View on About Page',
      path: `${ROUTE_PATHS.ABOUT}#naivedyam`,
    },
  ],
};
