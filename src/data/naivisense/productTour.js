/**
 * Data-driven step definitions for the NaiviSense Interactive Product Tour.
 * Keeps explanatory walkthrough content grounded and separates presentation from data.
 */
export const TOUR_COMPLETION_STORAGE_KEY = 'sangillence-naivisense-tour-completed';

export const naiviSenseTourMeta = {
  eyebrow: 'Explore NaiviSense',
  sectionTitle: 'Interactive NaiviSense Product Tour',
  sectionDescription:
    'Walk through how NaiviSense connects organized profiles, structured observations, specialist planning, home activities, and steady progress review in nine clear steps.',
  primaryTriggerLabel: 'Take Product Tour',
  secondaryActionLabel: 'Book a Demo',
  modalTitle: 'NaiviSense Product Tour',
  modalSubtitle: 'Conceptual walkthrough of the Sangillence child care & workflow experience',
};

export const naiviSenseTourSteps = [
  {
    id: 'introducing-naivisense',
    stepNumber: '01',
    title: 'Introducing NaiviSense',
    shortDescription:
      'A calm, organized coordination space built by Sangillence to align families, therapists, and educators around one child.',
    explanation:
      'Supporting a child often spans clinics, learning centers, and home routines. NaiviSense brings observations, planning notes, and everyday follow-ups into one structured product experience so important context stays easy to find.',
    sectionRef: 'overview',
    sectionLabel: 'Product Overview',
    statusNote: 'Product Overview · Sangillence Ecosystem',
    iconKey: 'compass',
    preview: {
      heading: 'Connected Care Circle',
      label: 'Illustrative Overview Concept',
      caption: 'Conceptual structure — brings caregivers, therapists, and educators into shared context.',
      blocks: [
        { title: 'Parents & Caregivers', detail: 'Clear visibility into daily activities and milestones' },
        { title: 'Therapists & Specialists', detail: 'Structured session context and plan continuity' },
        { title: 'Educators & Support Team', detail: 'Aligned observations without scattered folders' },
      ],
    },
  },
  {
    id: 'child-profiles',
    stepNumber: '02',
    title: 'Child Profiles',
    shortDescription:
      'Keep helpful child background, preferences, and assigned support team details organized in one place.',
    explanation:
      'Instead of repeating background notes at every new visit, a structured Child Profile organizes communication preferences, key routines, and authorized specialist roles in one shared starting point.',
    sectionRef: 'workflow-intelligence',
    sectionLabel: 'Stage 01 · Workflow',
    statusNote: 'Planned Workflow Concept · Non-sensitive sample illustration',
    iconKey: 'userCheck',
    preview: {
      heading: 'Profile Organization Frame',
      label: 'Sample Walkthrough Illustration',
      caption: 'No real personal data displayed — demonstrates structured profile organization.',
      blocks: [
        { title: 'Background & Context', detail: 'Communication style, daily routines, and family priorities' },
        { title: 'Authorized Team', detail: 'Assigned therapists, mentors, and parent contacts' },
        { title: 'Continuity Anchor', detail: 'Shared baseline before sessions and activities begin' },
      ],
    },
  },
  {
    id: 'assessments',
    stepNumber: '03',
    title: 'Assessments',
    shortDescription:
      'Record structured session observations and assessment history cleanly without scattered paper notes.',
    explanation:
      'Participating therapists and caregivers can document observations against a chronological timeline. Keeping records organized helps teams review past context without claiming automated medical diagnosis.',
    sectionRef: 'workflow-intelligence',
    sectionLabel: 'Stage 02 · Workflow',
    statusNote: 'Planned Workflow Concept · Record organization only (non-diagnostic)',
    iconKey: 'clipboardCheck',
    preview: {
      heading: 'Structured Observation Log',
      label: 'Sample Walkthrough Illustration',
      caption: 'Illustrative layout showing chronological observation notes rather than clinical scores.',
      blocks: [
        { title: 'Timestamped Entries', detail: 'Session observations recorded cleanly with context' },
        { title: 'Structured Domains', detail: 'Observations grouped clearly by developmental area' },
        { title: 'Visit History', detail: 'Accessible chronological reference for reviewing specialists' },
      ],
    },
  },
  {
    id: 'clinical-insights',
    stepNumber: '04',
    title: 'Clinical Insights',
    shortDescription:
      'Organize collected observations into readable summaries that support human professional understanding.',
    explanation:
      'NaiviSense groups observation notes into clear summary views so qualified professionals can reflect on patterns across sessions. Informational views support human review and never replace medical diagnosis.',
    sectionRef: 'workflow-intelligence',
    sectionLabel: 'Stage 03 · Workflow',
    statusNote: 'Informational Support · Non-diagnostic human review',
    iconKey: 'lightbulb',
    preview: {
      heading: 'Area-Wise Summary Frame',
      label: 'Sample Walkthrough Illustration',
      caption: 'Illustrative informational summary — no automated clinical diagnosis or AI scoring.',
      blocks: [
        { title: 'Grouped Context', detail: 'Related observations organized side-by-side for clarity' },
        { title: 'Plain-Language Notes', detail: 'Readable takeaways understandable across care roles' },
        { title: 'Specialist Review', detail: 'Designed to inform professional planning conversations' },
      ],
    },
  },
  {
    id: 'therapist-planning',
    stepNumber: '05',
    title: 'Therapist Planning',
    shortDescription:
      'Turn shared insights into practical focus goals and structured session plans.',
    explanation:
      'Therapists organize focus objectives, session outlines, and plan review notes transparently inside the workspace so everyone collaborating around the child understands current priorities.',
    sectionRef: 'workflow-intelligence',
    sectionLabel: 'Stage 04 · Workflow',
    statusNote: 'Planned Workflow Concept · Human-led planning',
    iconKey: 'target',
    preview: {
      heading: 'Session & Goal Planning',
      label: 'Sample Walkthrough Illustration',
      caption: 'Demonstrates goal structure and therapist review cadence without automated decisions.',
      blocks: [
        { title: 'Defined Focus Goals', detail: 'Clear, prioritized objectives chosen by specialists' },
        { title: 'Session Structure', detail: 'Organized session sequence and preparation notes' },
        { title: 'Review Checkpoints', detail: 'Ongoing plan adjustments grounded in recent sessions' },
      ],
    },
  },
  {
    id: 'home-activities',
    stepNumber: '06',
    title: 'Home Activities',
    shortDescription:
      'Bridge session planning into approachable everyday routines for parents and caregivers.',
    explanation:
      'Parents receive clear, step-by-step activity guidance written in plain language rather than technical jargon, along with simple check-ins to share how home practice went.',
    sectionRef: 'workflow-intelligence',
    sectionLabel: 'Stage 05 · Workflow',
    statusNote: 'Planned Workflow Concept · Caregiver continuity',
    iconKey: 'home',
    preview: {
      heading: 'Caregiver Activity Guide',
      label: 'Sample Walkthrough Illustration',
      caption: 'Shows how therapist-selected guidance translates into everyday family routines.',
      blocks: [
        { title: 'Simple Instructions', detail: 'Approachable home steps free of dense clinical jargon' },
        { title: 'Caregiver Check-In', detail: 'Quick space to note how an activity felt at home' },
        { title: 'Plan Alignment', detail: 'Directly connected to current session focus areas' },
      ],
    },
  },
  {
    id: 'progress-tracking',
    stepNumber: '07',
    title: 'Progress Tracking',
    shortDescription:
      'Review completed home check-ins and historical observation notes in one steady timeline.',
    explanation:
      'Bringing session observations and completed home activities onto one chronological view helps families and professionals reflect calmly on continuity over time without exaggerated metrics.',
    sectionRef: 'workflow-intelligence',
    sectionLabel: 'Stage 06 · Workflow',
    statusNote: 'Planned Workflow Concept · Qualitative timeline review',
    iconKey: 'trendingUp',
    preview: {
      heading: 'Continuity & Milestone Timeline',
      label: 'Sample Walkthrough Illustration',
      caption: 'Illustrative timeline structure — no fabricated outcome percentages.',
      blocks: [
        { title: 'Activity Completion Log', detail: 'Steady record of home practice check-ins' },
        { title: 'Historical Context', detail: 'Compare earlier observations alongside recent notes' },
        { title: 'Review Preparation', detail: 'Supports calm check-in discussions at next visit' },
      ],
    },
  },
  {
    id: 'complete-journey',
    stepNumber: '08',
    title: 'The Complete Journey',
    shortDescription:
      'Every stage informs the next—replacing disconnected folders with continuous, understandable care coordination.',
    explanation:
      'From organized child profiles to structured observations, human-led clinical insights, session planning, home guidance, and ongoing reflection, NaiviSense keeps the whole care circle aligned around one coherent journey.',
    sectionRef: 'capabilities',
    sectionLabel: 'Full System Flow',
    statusNote: 'Unified Workflow Architecture',
    iconKey: 'layers',
    preview: {
      heading: 'End-to-End Coordination Loop',
      label: 'Conceptual Architecture Summary',
      caption: 'Illustrates continuity across all six connected stages.',
      blocks: [
        { title: '01 Profile → 02 Assessment → 03 Insights', detail: 'Organized context and observations feed clear summaries' },
        { title: '04 Planning → 05 Home Activities', detail: 'Specialist goals translate into practical daily guidance' },
        { title: '06 Progress → Next Plan Cycle', detail: 'Completed reflections keep ongoing planning grounded' },
      ],
    },
  },
  {
    id: 'next-steps',
    stepNumber: '09',
    title: 'Next Steps With Sangillence',
    shortDescription:
      'Explore the remaining sections on this page or request a guided conversation with the Sangillence team.',
    explanation:
      'You have completed the NaiviSense conceptual walkthrough. Continue exploring capabilities below or jump directly to Book a Demo to connect with the Sangillence team for your organization or family.',
    sectionRef: 'book-demo',
    sectionLabel: 'Book a Demo',
    statusNote: 'Walkthrough Complete · Choose next action',
    iconKey: 'calendar',
    preview: {
      heading: 'Where to Go Next',
      label: 'Tour Conclusion',
      caption: 'Finish the walkthrough or proceed directly to the Book a Demo section.',
      blocks: [
        { title: 'Book a Demo Conversation', detail: 'Jump directly to the Demo request section on this page' },
        { title: 'Review Detailed Workflow', detail: 'Revisit any of the six interactive workflow stages anytime' },
        { title: 'Replay This Tour', detail: 'Restart from Step 01 whenever needed' },
      ],
    },
  },
];
