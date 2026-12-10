import { specialAwards, winners } from '../winners.js';

/**
 * Authoritative content & asset resolution layer for the dedicated SOBO'25
 * Historical Archive (/sobo/archive). Reuses existing repository sources without
 * exposing private student records, dates of birth, answers, or confidential reports.
 */
export const SOBO_ARCHIVE_META = {
  title: "SOBO'25 Open Book Olympiad Archive | Sangillence",
  description:
    "Permanent historical archive of SOBO'25 (Open Book Olympiad), a Sangillence initiative conducted on October 26, 2025, preserving its format, awards, cognitive model overview, and public recognition.",
  canonicalUrl: 'https://sangillence.com/sobo/archive',
};

export const soboArchiveSections = [
  { id: 'sobo-archive-overview', label: 'Archive Overview', surface: 'default' },
  { id: 'sobo-highlights', label: 'Event Highlights', surface: 'alt' },
  { id: 'sobo-awards', label: 'Awards & Recognition', surface: 'default' },
  { id: 'sobo-cognitive-model', label: 'Cognitive Model', surface: 'alt' },
  { id: 'sobo-results', label: 'Historical Results', surface: 'default' },
  { id: 'sobo-gallery', label: 'Archive Media', surface: 'alt' },
];

export const soboArchiveHeroContent = {
  eyebrow: 'A Sangillence Initiative · Historical Archive',
  title: "SOBO'25 — Open Book Olympiad",
  statusBadge: 'Completed Historical Milestone · October 26, 2025',
  summary:
    "A permanent record of SOBO'25, Sangillence's open-book, skill-first Olympiad held on October 26, 2025, created to assess real-world problem solving and thinking beyond rote memorization.",
  historicalMilestones: [
    { label: 'Registration Opens', date: 'August 21, 2025' },
    { label: 'Registrations Close', date: 'October 20, 2025' },
    { label: 'Examination Date', date: 'October 26, 2025' },
    { label: 'Winner Declaration Window', date: 'February 2026 (as published in timeline)' },
  ],
};

export const soboEventOverviewContent = {
  eyebrow: 'Event Overview',
  title: "About SOBO'25",
  description:
    "SOBO'25 was organized as an open-book competition focused on evaluating students' essential 21st-century skills using AI-supported assessment methods.",
  coreConcepts: [
    {
      id: 'ai-powered',
      title: 'AI-Powered',
      iconKey: 'brainCircuit',
      description:
        'AI-supported evaluation designed to look at reasoning and core abilities beyond conventional testing.',
    },
    {
      id: 'open-book',
      title: 'Open-Book',
      iconKey: 'bookOpenText',
      description:
        'Encouraged research, independent inquiry, and practical problem solving instead of rote recall.',
    },
    {
      id: 'skill-first',
      title: 'Skill-First Approach',
      iconKey: 'badgeCheck',
      description:
        'Focused on foundational cognitive skills alongside lifelong curiosity rather than textbook drills alone.',
    },
    {
      id: 'future-ready',
      title: 'Future-Ready',
      iconKey: 'rocket',
      description:
        'Structured around skills needed to navigate evolving academic and real-world challenges.',
    },
    {
      id: 'nurturing-ecosystem',
      title: 'Nurturing Ecosystem',
      iconKey: 'handshake',
      description:
        'Connected students, educators, parents, and mentors around holistic student growth.',
    },
  ],
};

export const soboHighlightsContent = {
  eyebrow: 'Format & Scope',
  title: 'Event Highlights',
  description:
    "Core elements documented across SOBO'25 from examination format through post-assessment recognition.",
  items: [
    {
      id: 'open-book-exam',
      title: 'Open-Book Examination Format',
      description:
        'Questions invited reference consultation, interpretation, and structured synthesis rather than memorized facts.',
    },
    {
      id: 'skill-assessment',
      title: 'Multi-Skill Evaluation',
      description:
        'Measured reasoning, analytical, observational, research, and creative dimensions together in one assessment.',
    },
    {
      id: 'school-pools',
      title: 'Pool-Based Participation',
      description:
        'Public winner archives reflect structured Pools A, B, and C across participating schools.',
    },
    {
      id: 'reports-recognition',
      title: 'Certificates & Skill Reports',
      description:
        'Provided digital certificates of participation, skill, and merit alongside structured stakeholder skill reports.',
    },
  ],
};

export const soboAwardsContent = {
  eyebrow: 'Recognition',
  title: "Awards & Historical Recognition",
  description:
    "Celebrating student thinking and school excellence under SOBO'25. Figures reflect historical award allocations preserved from the event release.",
  prizePool: {
    india: '₹25,000',
    oman: '110 OMR',
    caption: 'Historical Prize Pool Allocation (India: ₹25,000 · Oman regional view: 110 OMR)',
  },
  categories: [
    {
      id: 'overall-excellence',
      title: 'Overall Excellence',
      iconKey: 'trophy',
      description:
        'Awarded to the Top 3 students in each pool based on overall skill performance.',
    },
    {
      id: 'special-mentions',
      title: 'Special Mentions',
      iconKey: 'medal',
      description:
        'Honoring the top-performing student in each individual skill category within every pool.',
    },
    {
      id: 'skilled-school',
      title: 'Skilled School Award',
      iconKey: 'star',
      description:
        'Presented to the school achieving the highest combined performance across skill areas.',
    },
    {
      id: 'special-recognition',
      title: 'Special Recognition',
      iconKey: 'gift',
      description:
        'Recognizing schools leading in individual skill categories within each pool.',
    },
  ],
  everyoneDeliverables: [
    {
      id: 'certificates',
      title: 'Digital Certificates',
      iconKey: 'badgeCheck',
      description: 'Verified proof of participation issued digitally.',
    },
    {
      id: 'skill-reports',
      title: 'Skill Reports',
      iconKey: 'lineChart',
      description: 'AI-assisted insights summarizing individual core skill areas.',
    },
    {
      id: 'stakeholder-insights',
      title: 'Stakeholder Insights',
      iconKey: 'users',
      description: 'Guidance tailored for students, parents, and teachers.',
    },
  ],
  schoolHonors: [
    { label: 'Best Human Sovereign School', school: specialAwards.bestHumanSovereign },
    { label: 'Best AI Orchestrator School', school: specialAwards.bestAIOrchestral },
  ],
};

export const soboCognitiveModelContent = {
  eyebrow: 'Methodology Overview',
  title: 'Cognitive Measurement Concept',
  description:
    "SOBO'25 paired open-book problem solving with multi-dimensional skill profiling to reflect how students reason, research, and create—rather than awarding a single rote score.",
  disclaimerNote:
    'Educational Skill Assessment Overview — SOBO reports represent structured educational skill indicators and do not represent clinically validated psychological diagnoses.',
  discrepancyNote:
    'Archive Terminology Note (Prepared for Prompt 14 Reconciliation): The original landing carousel showcases 10 skill categories (including standalone "Intelligence"), whereas the downloadable PDF radar report generator plots 9 scored axes (L, A, M, CT, OB, R, OOTB, MC, CV). Both source lists are preserved below verbatim.',
  carouselSkillsTen: [
    { name: 'Memory', summary: 'Retaining and recalling key context when needed.' },
    { name: 'Creativity', summary: 'Generating original and flexible ideas.' },
    { name: 'Logical', summary: 'Applying structured reasoning toward sound conclusions.' },
    { name: 'Analytical', summary: 'Breaking problems down into patterns and relationships.' },
    { name: 'Observation', summary: 'Spotting key details to guide decisions.' },
    { name: 'Research', summary: 'Finding, filtering, and applying relevant references.' },
    { name: 'Metacognition', summary: 'Reflecting on how one thinks and learns.' },
    { name: 'Critical Thinking', summary: 'Evaluating arguments objectively.' },
    { name: 'Out-of-the-Box (OOTB)', summary: 'Exploring unconventional approaches.' },
    { name: 'Intelligence', summary: 'Combining knowledge, skills, and reasoning adaptively.' },
  ],
  reportDimensionsNine: [
    'Logical',
    'Analytical',
    'Memory',
    'Critical Thinking',
    'Observational',
    'Research',
    'Out-of-Box Thinking',
    'Meta-cognition',
    'Creativity',
  ],
};

export function resolveWinnerImagePath(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') {
    return '/winners/default.png';
  }
  const normalized = rawPath.replace(/^public\//, '/');
  if (normalized.endsWith('/default.jpg')) {
    return '/winners/default.png';
  }
  return normalized.startsWith('/') ? normalized : `/${normalized}`;
}

export const soboResultsOverviewContent = {
  eyebrow: 'Historical Results & Recognition',
  title: 'Pilot Metrics & Public Honors',
  description:
    "Preserved public highlights from IIIT Gwalior pilot reporting alongside SOBO'25 public award groups. Detailed cognitive breakdowns expand in Prompt 14.",
  pilotReviewBadge:
    'Source Claims Preserved from Original Website (Results.jsx) — Pending independent archive audit',
  pilotMetrics: [
    { value: '500+', label: 'Students Assessed (Reported in pilot card)' },
    { value: '95%', label: 'Satisfaction Rate (Reported in pilot card)' },
    { value: '10', label: 'Skills Measured (Reported in pilot card)' },
    { value: 'AI', label: 'Powered Analysis' },
  ],
  pilotQuote: {
    quote:
      'The AI-powered assessment provided insights that traditional exams never could. Students discovered strengths they didn’t know they had.',
    attribution: 'Mr. Akshat Dubey, IIIT Gwalior (quoted in original Results.jsx)',
  },
  facultyEndorsements: [
    {
      name: 'Prof. Anurag Srivastava',
      role: 'Head of Engineering Science Dept, ABV IIITM Gwalior',
      quote:
        "I've followed Sangillence and its young founders, impressed by their clarity and courage to test ideas in real settings. SOBO'25, India's first AI-powered open-book Olympiad, challenges traditional assessments and promotes skilled learning.",
    },
    {
      name: 'Dr. Jeevaraj S',
      role: 'Assistant Professor, Engineering Science Dept, ABV IIITM Gwalior',
      quote:
        "The Sangillence team shows a sincere, deep commitment to transforming education through AI. SOBO'25 reflects their vision—promoting creativity, reasoning, and real-world problem-solving over rote learning.",
    },
  ],
  privacyNotice:
    'Public Privacy Safeguard: Only pre-approved public winner names, classes, schools, and published category scores from winners.js are referenced here. No dates of birth, contact numbers, individual answers, or private student PDFs are displayed.',
};

// Safely curate public top performers from existing winners.js (no invented scores or edits)
export const soboFeaturedWinners = [
  {
    awardGroup: 'Human Sovereign · Pool A Top Entry',
    entry: {
      ...winners.humanSovereign.A[0],
      image: resolveWinnerImagePath(winners.humanSovereign.A[0].image),
    },
  },
  {
    awardGroup: 'Human Sovereign · Pool B Top Entry',
    entry: {
      ...winners.humanSovereign.B[0],
      image: resolveWinnerImagePath(winners.humanSovereign.B[0].image),
    },
  },
  {
    awardGroup: 'Human Sovereign · Pool C Top Entry',
    entry: {
      ...winners.humanSovereign.C[0],
      image: resolveWinnerImagePath(winners.humanSovereign.C[0].image),
    },
  },
  {
    awardGroup: 'AI Orchestrator · Pool A Top Entry',
    entry: {
      ...winners.aiOrchestrator.A[0],
      image: resolveWinnerImagePath(winners.aiOrchestrator.A[0].image),
    },
  },
  {
    awardGroup: 'AI Orchestrator · Pool C Top Entry',
    entry: {
      ...winners.aiOrchestrator.C[0],
      image: resolveWinnerImagePath(winners.aiOrchestrator.C[0].image),
    },
  },
  {
    awardGroup: 'Top G-Score Recognition',
    entry: {
      ...winners.gScore[0],
      image: resolveWinnerImagePath(winners.gScore[0].image),
    },
  },
];

export const soboArchiveGalleryContent = {
  eyebrow: 'Preserved Visual Artifacts',
  title: 'Certificates & Event Graphics',
  description:
    'Verified historical certificate artwork and visual artifacts preserved in the repository. Unverified campus event photos are intentionally omitted rather than filled with stock imagery.',
  artifacts: [
    {
      id: 'cert-merit',
      title: 'Certificate of Merit Template',
      src: '/certificate/Certificate_of_Merit.png',
      alt: "SOBO'25 Certificate of Merit design template",
      caption: 'Merit recognition template preserved from SOBO reporting assets.',
    },
    {
      id: 'cert-skill',
      title: 'Certificate of Skill Template',
      src: '/certificate/Certificate_of_Skill.png',
      alt: "SOBO'25 Certificate of Skill design template",
      caption: 'Skill-specific award certificate artwork.',
    },
    {
      id: 'cert-participation',
      title: 'Certificate of Participation Template',
      src: '/certificate/Certificate_of_Participation.png',
      alt: "SOBO'25 Certificate of Participation design template",
      caption: 'Digital participation credential template issued to students.',
    },
  ],
};
