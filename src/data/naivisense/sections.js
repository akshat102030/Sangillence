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

export const naiviSenseWorkflowContent = {
  eyebrow: 'Workflow Intelligence',
  title: 'Six Connected Stages From First Profile to Ongoing Progress',
  intro:
    'Care feels calmer when every step connects cleanly. NaiviSense structures how background details, observations, session plans, home routines, and reviews relate to one another across the whole support circle.',
  statusDisclaimer:
    'Conceptual Product Workflow · Informational care coordination only — NaiviSense does not diagnose medical conditions or automate clinical decisions.',
  connectionHeading: 'How the Six Stages Connect',
  connectionSummary:
    'An organized child profile creates a shared starting point for structured observations. Those observations can be reviewed alongside qualified professionals to shape clear goals and session plans. Practical home activities carry those plans into daily family life, while ongoing records give parents and specialists shared visibility into what has been completed over time.',
  closingCta: {
    label: 'Continue to Product Tour',
    href: '#product-tour',
  },
  stages: [
    {
      id: 'child-profile',
      number: '01',
      title: 'Child Profile',
      shortLabel: 'Profile',
      iconKey: 'userCheck',
      summary: 'Create an organized profile for each child and keep key context in one place.',
      explanation:
        'A structured profile brings together helpful background details, communication preferences, daily routines, and authorized specialists so parents do not have to repeat the same information at every visit.',
      participants: 'Parents, caregivers, and authorized intake coordinators',
      informationInvolved: 'Basic profile context, family preferences, and care team roles',
      nextConnection:
        'Provides an organized foundation before any observations or assessments are recorded.',
      statusLabel: 'Planned Workflow Module',
      previewTitle: 'Conceptual Profile Layout',
      previewFields: [
        'Child context & communication notes',
        'Family preferences & routine notes',
        'Assigned specialists & care circle',
      ],
    },
    {
      id: 'assessment',
      number: '02',
      title: 'Assessment',
      shortLabel: 'Assessment',
      iconKey: 'clipboardCheck',
      summary: 'Record structured observations and assessment history cleanly without scattered paper.',
      explanation:
        'Specialists and caregivers can log structured observations and session notes against a shared timeline. Keeping past records organized makes it easier to review what was observed and when.',
      participants: 'Therapists, educators, and participating caregivers',
      informationInvolved: 'Observation entries, session context notes, and assessment history',
      nextConnection:
        'Feeds organized observations into structured summaries for specialist review.',
      statusLabel: 'Planned Workflow Module',
      previewTitle: 'Conceptual Assessment Log',
      previewFields: [
        'Timestamped observation entries',
        'Structured developmental notes',
        'Chronological visit history',
      ],
    },
    {
      id: 'clinical-insights',
      number: '03',
      title: 'Clinical Insights',
      shortLabel: 'Insights',
      iconKey: 'lightbulb',
      summary: 'Organize observations into readable summaries to support human understanding.',
      explanation:
        'Instead of sorting through loose folders, professionals can view organized summaries across different areas of development. These informational views support human judgment and never replace medical diagnosis.',
      participants: 'Qualified therapists, clinicians, and reviewing specialists',
      informationInvolved: 'Grouped observations, area-wise context notes, and summary views',
      nextConnection:
        'Helps specialists identify focus areas when preparing practical therapy goals.',
      statusLabel: 'Planned Workflow Module',
      previewTitle: 'Conceptual Summary View',
      previewFields: [
        'Grouped area-wise observation notes',
        'Readable summary cards for review',
        'Informational view only (non-diagnostic)',
      ],
    },
    {
      id: 'therapist-planning',
      number: '04',
      title: 'Therapist Planning',
      shortLabel: 'Planning',
      iconKey: 'target',
      summary: 'Turn shared insights into clear goals and structured session plans.',
      explanation:
        'Therapists can organize focus goals, session activities, and review notes in one structured plan. Plans remain transparent so everyone working with the child understands what each session is focusing on.',
      participants: 'Therapists, intervention leads, and center supervisors',
      informationInvolved: 'Focus goals, session structure, and specialist review notes',
      nextConnection:
        'Translates session focus areas into clear activities families can try at home.',
      statusLabel: 'Planned Workflow Module',
      previewTitle: 'Conceptual Care Plan Frame',
      previewFields: [
        'Defined short-term focus goals',
        'Structured session outline',
        'Professional review & adjustment notes',
      ],
    },
    {
      id: 'home-activities',
      number: '05',
      title: 'Home Activities',
      shortLabel: 'Home Care',
      iconKey: 'home',
      summary: 'Share approachable daily activities designed for parents and caregivers at home.',
      explanation:
        'Parents receive clear, step-by-step home activity guidance in everyday language rather than complicated terminology. Caregivers can note how an activity went so therapists know what worked well.',
      participants: 'Parents, family members, and day-to-day caregivers',
      informationInvolved: 'Guided home steps, simple instructions, and caregiver check-ins',
      nextConnection:
        'Activity check-ins add everyday context to ongoing progress records.',
      statusLabel: 'Planned Workflow Module',
      previewTitle: 'Conceptual Home Activity Card',
      previewFields: [
        'Plain-language step-by-step guidance',
        'Caregiver observation check-in',
        'Linked session context reference',
      ],
    },
    {
      id: 'progress-tracking',
      number: '06',
      title: 'Progress Tracking',
      shortLabel: 'Progress',
      iconKey: 'trendingUp',
      summary: 'Follow completed activities and observations over time in one steady timeline.',
      explanation:
        'Past observations, session notes, and home check-ins stay organized together so families and therapists can reflect calmly on what has changed over weeks and months without guesswork.',
      participants: 'Parents, therapists, and authorized educators',
      informationInvolved: 'Completed activity logs, historical notes, and milestone records',
      nextConnection:
        'Informs future profile updates and the next cycle of therapist planning.',
      statusLabel: 'Planned Workflow Module',
      previewTitle: 'Conceptual Continuity Log',
      previewFields: [
        'Completed home activity check-ins',
        'Historical session & observation timeline',
        'Illustrative milestone review structure',
      ],
    },
  ],
};

export const naiviSenseMeta = {
  title: 'NaiviSense by Sangillence | Coordinated Child Care & Development Workflows',
  description:
    'NaiviSense by Sangillence connects parents, therapists, and educators through organized child profiles, structured session observations, and guided home continuity.',
  canonicalUrl: 'https://sangillence.com/naivisense',
};
