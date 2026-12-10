/**
 * Authoritative NaiviSense section order, anchor IDs, metadata, and grounded showcase content.
 * Shared across NaiviSensePage, section components, and future internal navigation (Prompt 09).
 */
export const NAIVISENSE_BRAND = {
  parentCompany: 'Sangillence',
  productName: 'NaiviSense',
  eyebrow: 'SANGILLENCE PRESENTS',
  presentationLine: 'Sangillence presents NaiviSense',
};

export const naiviSenseSections = [
  {
    id: 'overview',
    label: 'Overview',
    surface: 'default',
  },
  {
    id: 'product-overview',
    label: 'Product Overview',
    surface: 'alt',
  },
  {
    id: 'workflow-intelligence',
    label: 'Workflow Intelligence',
    surface: 'default',
  },
  {
    id: 'capabilities',
    label: 'Capabilities',
    surface: 'alt',
  },
  {
    id: 'product-tour',
    label: 'Product Tour',
    surface: 'default',
  },
  {
    id: 'book-demo',
    label: 'Book a Demo',
    surface: 'alt',
  },
];

export const naiviSenseHeroContent = {
  headline: 'Coordinated Child Care & Guided Development Workflows',
  description:
    'NaiviSense helps parents, therapists, and educators stay aligned around each child through organized profiles, structured session observations, and practical home continuity.',
  primaryCta: {
    label: 'Explore NaiviSense',
    href: '#product-overview',
  },
  secondaryCta: {
    label: 'Book a Demo',
    href: '#book-demo',
  },
  contextNote:
    "Presented under Sangillence's research-minded child growth ecosystem.",
  preview: {
    badge: 'Interface Preview · Conceptual Architecture',
    title: 'Shared Care Workspace',
    subtitle: 'Illustrative structure connecting specialists and families.',
    rows: [
      {
        id: 'profile',
        title: 'Organized Child Profiles',
        detail: 'Centralized developmental context and key care history in one place.',
      },
      {
        id: 'observations',
        title: 'Structured Session Observations',
        detail: 'Clear specialist planning and visit notes without scattered paperwork.',
      },
      {
        id: 'home-continuity',
        title: 'Guided Home Activities',
        detail: 'Practical everyday follow-up steps connecting sessions to home life.',
      },
    ],
    footnote:
      'Demonstration layout — verified product screens will map to this frame.',
  },
};

export const naiviSenseIntroContent = {
  eyebrow: 'Product Introduction',
  title: 'Built to Keep Families and Specialists on the Same Page',
  lead:
    'Supporting a child often spans therapists, educators, and family routines. NaiviSense brings these touchpoints into one calm, understandable workspace so nothing gets lost between visits.',
  pillars: [
    {
      id: 'what',
      label: 'What NaiviSense Is',
      text: 'A structured coordination platform by Sangillence designed to organize child care profiles, session notes, and ongoing activity plans.',
    },
    {
      id: 'who',
      label: 'Who It Supports',
      text: 'Built for parents navigating daily care alongside therapists and mentors who guide developmental plans.',
    },
    {
      id: 'why',
      label: 'Problem It Solves',
      text: 'Replaces fragmented paper notes and disconnected updates with clear, shared continuity across every stage.',
    },
  ],
  highlights: [
    {
      id: 'organized-profiles',
      title: 'Organized Profiles & History',
      description:
        'Keep essential background details, goals, and structured observations accessible across authorized caregivers.',
      iconKey: 'layers',
    },
    {
      id: 'therapist-home-bridge',
      title: 'Therapist Planning & Home Activities',
      description:
        'Translate session plans into clear, approachable everyday activities that parents can follow with confidence.',
      iconKey: 'compass',
    },
    {
      id: 'progress-continuity',
      title: 'Clear Progress Continuity',
      description:
        'Review documented observations over time in straightforward, jargon-free language focused on real growth.',
      iconKey: 'calendar',
    },
  ],
  scopeNote:
    'Represents the core product concept under Sangillence; detailed workflow intelligence and interactive walkthroughs follow below.',
};

export const naiviSenseMeta = {
  title: 'NaiviSense by Sangillence | Coordinated Child Care & Development Workflows',
  description:
    'NaiviSense by Sangillence connects parents, therapists, and educators through organized child profiles, structured session observations, and guided home continuity.',
  canonicalUrl: 'https://sangillence.com/naivisense',
};
