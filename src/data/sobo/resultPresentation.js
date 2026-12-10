import { specialAwards, winners } from '../winners.js';
import { resolveWinnerImagePath } from './archiveContent.js';

/**
 * Structured historical winner presentation layer built directly from
 * src/data/winners.js. Preserves all names, schools, classes, pools (A/B/C),
 * category groupings, and source-reported scores without recalculation.
 */
export const WINNER_EXPLORER_META = {
  eyebrow: 'Historical Recognition',
  title: "SOBO'25 Winners & Award Categories",
  description:
    "Browse the published public award categories preserved from winners.js—organized across Overall Awards (Pools A, B, and C), individual Skill Awards, G-Score, and Special School Honors.",
  scorePolicyNote:
    'Score Display Policy: Source-reported values differ in scale across award groups. Scores are preserved as published without artificial percentage normalization or cross-category rankings.',
  pilotExclusionNote:
    'Content Verification Note: Unverified pilot figures appearing only in legacy JSX ("500+ Students Assessed", "95% Satisfaction Rate") are omitted from public statistical claims pending documented verification.',
  privacySafeguard:
    'Public Archive Privacy: Only pre-approved public winner entries (name, class, school, award group, published score, and validated portrait) are shown. Individual reports, DOBs, and exam responses remain restricted to authenticated student portals.',
};

export const WINNER_TOP_TABS = [
  { id: 'overall', label: 'Overall Awards' },
  { id: 'skills', label: 'Skill Awards' },
  { id: 'gScore', label: 'G-Score' },
  { id: 'special', label: 'Special School Awards' },
];

function mapWinnerEntries(entries = [], meta = {}) {
  return entries.map((entry) => ({
    ...entry,
    ...meta,
    resolvedImage: resolveWinnerImagePath(entry.image),
  }));
}

export const overallAwardGroups = [
  {
    id: 'humanSovereign',
    title: 'Human Sovereign',
    description: 'Published Overall Top Entries across Pools A, B, and C.',
    pools: ['A', 'B', 'C'].map((poolKey) => ({
      poolKey,
      label: `Pool ${poolKey}`,
      entries: mapWinnerEntries(winners.humanSovereign?.[poolKey] || [], {
        categoryLabel: `Human Sovereign · Pool ${poolKey}`,
      }),
    })),
  },
  {
    id: 'aiOrchestrator',
    title: 'AI Orchestrator',
    description: 'Published AI Orchestrator recognition across Pools A, B, and C.',
    pools: ['A', 'B', 'C'].map((poolKey) => ({
      poolKey,
      label: `Pool ${poolKey}`,
      entries: mapWinnerEntries(winners.aiOrchestrator?.[poolKey] || [], {
        categoryLabel: `AI Orchestrator · Pool ${poolKey}`,
      }),
    })),
  },
];

export const skillAwardCategories = [
  { id: 'logical', label: 'Logical', entries: mapWinnerEntries(winners.logical, { categoryLabel: 'Logical' }) },
  { id: 'analytical', label: 'Analytical', entries: mapWinnerEntries(winners.analytical, { categoryLabel: 'Analytical' }) },
  { id: 'memory', label: 'Memory', entries: mapWinnerEntries(winners.memory, { categoryLabel: 'Memory' }) },
  {
    id: 'criticalThinking',
    label: 'Critical Thinking',
    entries: mapWinnerEntries(winners.criticalThinking, { categoryLabel: 'Critical Thinking' }),
  },
  {
    id: 'observation',
    label: 'Observation',
    entries: mapWinnerEntries(winners.observation, { categoryLabel: 'Observation' }),
  },
  { id: 'research', label: 'Research', entries: mapWinnerEntries(winners.research, { categoryLabel: 'Research' }) },
  {
    id: 'ootb',
    label: 'Out-of-the-Box Thinking',
    entries: mapWinnerEntries(winners.ootb, { categoryLabel: 'Out-of-the-Box Thinking' }),
  },
  {
    id: 'metaCognition',
    label: 'Meta-cognition',
    entries: mapWinnerEntries(winners.metaCognition, { categoryLabel: 'Meta-cognition' }),
  },
  {
    id: 'creativity',
    label: 'Creativity',
    entries: mapWinnerEntries(winners.creativity, { categoryLabel: 'Creativity' }),
  },
];

export const gScoreAwardEntries = mapWinnerEntries(winners.gScore, {
  categoryLabel: 'G-Score (Preserved Source Category)',
});

export const specialSchoolAwardRecords = [
  {
    id: 'bestHumanSovereign',
    sourceKey: 'bestHumanSovereign',
    awardTitle: 'Best Human Sovereign School',
    recipient: specialAwards.bestHumanSovereign,
  },
  {
    id: 'bestAIOrchestral',
    sourceKey: 'bestAIOrchestral',
    awardTitle: 'Best AI Orchestral School',
    recipient: specialAwards.bestAIOrchestral,
  },
];

// Preserved faculty commentary cleanly separated from statistical/winner data
export const FACULTY_COMMENTARY = [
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
];
