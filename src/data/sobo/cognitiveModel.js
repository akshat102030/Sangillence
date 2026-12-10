/**
 * Authoritative separation of SOBO'25 Cognitive Model terminology based on
 * src/components/Landing/SkillsCarousal.jsx and src/utils/resultUtils.js.
 *
 * Intentionally keeps the 10-skill landing carousel, 9-dimension PDF radar axes,
 * and additional standalone report metrics in distinct data structures without
 * inventing unverified score mappings.
 */
export const COGNITIVE_MODEL_META = {
  eyebrow: 'Methodology & Dimensions',
  title: 'SOBO Cognitive Measurement Architecture',
  description:
    "SOBO's assessment model presented multiple cognitive dimensions around open-book problem solving—highlighting strengths, inquiry habits, and developing areas beyond a single exam mark.",
  nonDiagnosticNotice:
    'Historical Educational Model — SOBO reports represent educational skill projections based on student responses and do not constitute clinically validated psychometric or medical testing.',
  terminologyClarification:
    'Model Distinction: The original website skills carousel showcased 10 concepts (including "Intelligence"), whereas the generated SkillDNA PDF radar chart scores 9 specific dimensions (L_Score through CV_Score). Both sets are preserved separately below without silently merging them.',
};

// A. Original 10 Concepts from src/components/Landing/SkillsCarousal.jsx
export const ORIGINAL_SHOWCASE_SKILLS = [
  {
    id: 'memory',
    name: 'Memory',
    description: 'Ability to retain and recall key information when it matters most.',
  },
  {
    id: 'creativity',
    name: 'Creativity',
    description: 'Thinking beyond limits to generate fresh and original ideas.',
  },
  {
    id: 'logical',
    name: 'Logical',
    description: 'Applying structured reasoning to reach sound conclusions.',
  },
  {
    id: 'analytical',
    name: 'Analytical',
    description: 'Breaking down problems to understand patterns and relationships.',
  },
  {
    id: 'observation',
    name: 'Observation',
    description: 'Noticing details others miss to make smarter decisions.',
  },
  {
    id: 'research',
    name: 'Research',
    description: 'Finding, filtering, and using relevant information effectively.',
  },
  {
    id: 'metacognition',
    name: 'Metacognition',
    description: 'Understanding how you think and learn to improve performance.',
  },
  {
    id: 'critical-thinking',
    name: 'Critical Thinking',
    description: 'Evaluating ideas objectively to make informed judgments.',
  },
  {
    id: 'ootb',
    name: 'Out-of-the-Box (OOTB)',
    description: 'Approaching problems in unconventional, innovative ways.',
  },
  {
    id: 'intelligence',
    name: 'Intelligence',
    description: 'The balanced use of knowledge, skills, and reasoning to adapt and excel.',
    note: 'Present in SkillsCarousal; not a standalone radar axis in resultUtils.js.',
  },
];

// B. Nine Scored Report Dimensions & exact fields from src/utils/resultUtils.js
// Illustrative sample values only demonstrate the 0-10 radar axis shape conceptually.
export const REPORT_SCORED_DIMENSIONS = [
  {
    id: 'logical',
    name: 'Logical',
    shortLabel: 'Logical',
    scoreField: 'L_Score',
    description: 'Structured step-by-step deduction across open-book prompts.',
    illustrativeExampleValue: 7.5,
  },
  {
    id: 'analytical',
    name: 'Analytical',
    shortLabel: 'Analytical',
    scoreField: 'A_Score',
    description: 'Decomposing complex prompts into clear parts and patterns.',
    illustrativeExampleValue: 8.0,
  },
  {
    id: 'memory',
    name: 'Memory',
    shortLabel: 'Memory',
    scoreField: 'M_Score',
    description: 'Accurate recall and application of foundational concepts.',
    illustrativeExampleValue: 6.5,
  },
  {
    id: 'critical-thinking',
    name: 'Critical Thinking',
    shortLabel: 'Critical',
    scoreField: 'CT_Score',
    description: 'Evaluating claims and trade-offs objectively.',
    illustrativeExampleValue: 7.5,
  },
  {
    id: 'observational',
    name: 'Observational',
    shortLabel: 'Observation',
    scoreField: 'OB_Score',
    description: 'Identifying subtle cues inside reference material and scenarios.',
    illustrativeExampleValue: 7.0,
  },
  {
    id: 'research',
    name: 'Research',
    shortLabel: 'Research',
    scoreField: 'R_Score',
    description: 'Locating and synthesizing relevant evidence under open-book rules.',
    illustrativeExampleValue: 8.5,
  },
  {
    id: 'ootb',
    name: 'Out-of-Box Thinking',
    shortLabel: 'OOTB',
    scoreField: 'OOTB_Score',
    description: 'Generating non-routine angles and creative problem framings.',
    illustrativeExampleValue: 7.0,
  },
  {
    id: 'meta-cognition',
    name: 'Meta-cognition',
    shortLabel: 'Meta',
    scoreField: 'MC_Score',
    description: 'Self-monitoring reasoning quality and response strategies.',
    illustrativeExampleValue: 6.5,
  },
  {
    id: 'creativity',
    name: 'Creativity',
    shortLabel: 'Creativity',
    scoreField: 'CV_Score',
    description: 'Expressing original ideas cleanly in open-ended tasks.',
    illustrativeExampleValue: 8.0,
  },
];

// C. Separate Metrics in src/utils/resultUtils.js (kept outside the 9-axis radar)
export const SEPARATE_REPORT_METRICS = [
  {
    field: 'Actual Score',
    displayLabel: 'Actual Score (Overall Score)',
    confirmedBehavior:
      'Rendered in the main circular performance overview gauge inside private student reports.',
    clarificationStatus: 'Weighting formula across questions requires owner clarification.',
  },
  {
    field: 'g_Score',
    displayLabel: 'Intelligence Score',
    confirmedBehavior:
      'Displayed separately from the 9 radar skills in individual PDF overview cards.',
    clarificationStatus:
      'Derivation and equivalence to the public gScore award category require clarification.',
  },
  {
    field: 'AAS_Score',
    displayLabel: 'AI Augmentation Score',
    confirmedBehavior:
      'Displayed in the individual report header and overview card when AAS_Score > 0.',
    clarificationStatus: 'Scoring formula and rubric boundaries remain backend-private.',
  },
  {
    field: 'TopSkills',
    displayLabel: 'Top Skills',
    confirmedBehavior:
      'Textual list highlighting a student’s strongest identified skill areas in their report.',
    clarificationStatus: 'Threshold criteria depend on private evaluation logic.',
  },
  {
    field: 'SuppressedSkills',
    displayLabel: 'Suppressed Skills',
    confirmedBehavior:
      'Textual list noting areas flagged for further practice or development.',
    clarificationStatus: 'Selection criteria depend on private evaluation logic.',
  },
  {
    field: 'Plag__Score',
    displayLabel: 'Plagiarism %',
    confirmedBehavior:
      'Stored as a ratio and formatted as percentage ((Plag__Score * 100).toFixed(1)%) in reports.',
    clarificationStatus: 'Comparison reference pipeline is outside frontend source.',
  },
];
