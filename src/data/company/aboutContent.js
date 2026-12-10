import { ROUTE_PATHS } from '../../routes/routePaths.js';

/**
 * Centralized content configuration for the redesigned Sangillence About page (/about).
 * Preserves verified company identity, vision, aged 6-14 mission scope, flagship
 * project relationships (SOBO, NaiviSense, SIS), and the "Our Belief" statement.
 */
export const ABOUT_PAGE_META = {
  title: 'About Sangillence | Education, Cognitive Innovation & Technology',
  description:
    'Learn about Sangillence—rooted in the belief "Sangat से Intelligence है"—our vision, mission for learners aged 6–14, flagship projects (SOBO and NaiviSense), company milestones, and purpose.',
  canonicalUrl: 'https://sangillence.com/about',
};

export const aboutHeroContent = {
  eyebrow: 'ABOUT SANGILLENCE',
  headline: 'Shaping How Young Minds Learn, Think, and Grow',
  description:
    'Sangillence is an education-technology initiative building thoughtful tools and initiatives centered on cognitive skill development, holistic growth, and real-world inquiry.',
  primaryCta: { label: 'Explore Flagship Projects', href: '#flagship-projects' },
  secondaryCta: { label: 'View Company Timeline', href: '#company-timeline' },
};

export const whoWeAreContent = {
  eyebrow: 'Who We Are',
  title: 'Sangillence: Unfolding Potential',
  beliefPhrase: '"Sangat से Intelligence है"',
  paragraphs: [
    'Rooted in the belief that "Sangat से Intelligence है", Sangillence focuses on supporting students during their formative years through an environment built around skill-based learning and thoughtful exploration.',
    'Rather than relying on rote academic memorization alone, our initiatives combine pedagogy and modern AI tools to surface insights that help students, educators, and families grow together.',
  ],
  media: [
    {
      id: 'learning-tech',
      src: 'https://res.cloudinary.com/dstbd40ud/image/upload/v1753539378/WhatsApp_Image_2025-07-26_at_19.36.51_cc82c711_jlnrdn.jpg',
      alt: 'Students engaging with technology-supported learning activities',
      caption: 'Technology-assisted skill exploration',
    },
    {
      id: 'collaborative-learning',
      src: 'https://res.cloudinary.com/dstbd40ud/image/upload/v1753539378/WhatsApp_Image_2025-07-26_at_19.36.46_6f7d6779_hj1d21.jpg',
      alt: 'Collaborative learning and problem-solving environment',
      caption: 'Collaborative student growth',
    },
  ],
};

export const visionMissionContent = {
  eyebrow: 'Direction & Purpose',
  title: 'Vision and Mission',
  description:
    'Guiding how Sangillence approaches holistic skill development for learners, families, and educators.',
  vision: {
    title: 'Our Vision',
    text: 'To become a leading force in holistic and skill-centric education, empowering students to unlock their cognitive potential and thrive in an ever-evolving world.',
  },
  mission: {
    title: 'Our Mission',
    directions: [
      {
        id: 'environment-6-14',
        text: 'Build a nurturing, AI-powered learning environment for students aged 6–14.',
      },
      {
        id: 'cognitive-tools',
        text: 'Develop tools that identify and enhance core cognitive skills beyond traditional academics.',
      },
      {
        id: 'stakeholder-insights',
        text: 'Support parents, educators, and schools with meaningful insights that guide student growth.',
      },
    ],
  },
  pillarsSummary: [
    {
      title: 'Skill-Centric Evaluation',
      detail: 'Looks beyond rote recall toward reasoning, analysis, creativity, and research.',
    },
    {
      title: 'Actionable Stakeholder Clarity',
      detail: 'Organizes observations so parents, mentors, and educators stay aligned.',
    },
    {
      title: 'Scalable Accessibility',
      detail: 'Designed to reach students and centres across diverse learning settings.',
    },
  ],
};

export const flagshipProjectsContent = {
  eyebrow: 'Flagship Work',
  title: 'Flagship Projects',
  description:
    "Sangillence's primary initiatives span historical skill-based assessment milestones and connected child care workflows.",
  primaryProjects: [
    {
      id: 'sobo-25',
      badge: 'Historical Milestone · October 26, 2025',
      name: "SOBO'25 — Open Book Olympiad",
      subtitle: 'Sangillence Open Book Olympiad',
      description:
        'An AI-supported, open-book Olympiad designed to evaluate reasoning, research, and real-world problem solving over rote memorization—"Test Your Skills, Not Academics". Preserved alongside its cognitive model and public winner records.',
      highlights: [
        'Open-book inquiry & skill-first assessment',
        'Multi-dimensional cognitive skill profiling',
        'Preserved awards & public recognition records',
      ],
      ctaLabel: 'Explore SOBO Archive',
      ctaPath: ROUTE_PATHS.SOBO_ARCHIVE,
    },
    {
      id: 'naivisense',
      badge: 'Flagship Product',
      name: 'NaiviSense',
      subtitle: 'Coordinated Child Care & Development Workflows',
      description:
        'Brings parents, therapists, and educators into one structured workspace—connecting organized child profiles, session observations, human-led specialist planning, and guided home activities.',
      highlights: [
        'Organized child profiles & visit history',
        'Six-stage workflow from profile to progress follow-up',
        'Guided 9-step interactive product walkthrough',
      ],
      ctaLabel: 'Explore NaiviSense',
      ctaPath: ROUTE_PATHS.NAIVISENSE,
    },
  ],
  supportingInitiative: {
    badge: 'Supporting Initiative · Separate From NaiviSense',
    name: 'SIS — Sangillence Insight System',
    description:
      'Described in earlier Sangillence materials as an AI-based, month-long cognitive and personality mapping concept exploring interactive tasks and gamified inputs—"helping students understand how they think, not just what they know".',
  },
};

export const beliefContent = {
  eyebrow: 'Our Belief',
  statement:
    "At Sangillence, we don't just test — we empower minds to unfold their potential.",
  brandLine: 'Sangillence: Unfolding Potential',
  primaryCta: {
    label: 'Explore Olympiad Champions',
    path: ROUTE_PATHS.OLYMPIAD,
  },
  secondaryCta: {
    label: 'Get in Touch',
    path: ROUTE_PATHS.CONTACT,
  },
};
