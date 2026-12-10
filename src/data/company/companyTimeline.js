import { ROUTE_PATHS } from '../../routes/routePaths.js';

/**
 * Authoritative chronological Sangillence company milestones.
 * Every entry traces strictly to verified dates and statuses already present
 * in repository files—no invented founding, partnership, or launch dates.
 */
export const COMPANY_TIMELINE_META = {
  eyebrow: 'Company Journey',
  title: 'Sangillence Milestones',
  description:
    'Key milestones across Sangillence initiatives—connecting completed historical benchmarks with active programmes.',
  conciseNote:
    'Timeline entries preserve verified milestone dates only. Ongoing products without published calendar launch dates (such as NaiviSense and Naivedyam) appear in dedicated company and product pages without invented dates.',
};

export const TIMELINE_STATUS_LABELS = {
  completed: 'Completed Milestone',
  scheduled: 'Historical Schedule',
  tentative: 'Tentative Record',
  announced: 'Announced Initiative',
};

export const companyTimeline = [
  {
    id: 'sobo-2025-registration-open',
    sortDate: '2025-08-21',
    dateLabel: 'August 21, 2025',
    year: '2025',
    title: "SOBO'25 Registrations Opened",
    description:
      'Registration period opened for schools and students ahead of the Sangillence Open Book Olympiad.',
    category: "SOBO'25 · Schedule",
    status: 'scheduled',
    source: 'src/components/Landing/Timeline.jsx',
  },
  {
    id: 'sobo-2025-olympiad',
    sortDate: '2025-10-26',
    dateLabel: 'October 26, 2025',
    year: '2025',
    title: "SOBO'25 – Open Book Olympiad",
    description:
      "SOBO'25 marked a key educational milestone by Sangillence, delivering an AI-supported open-book examination assessing analytical, logical, research, and creative thinking.",
    category: 'Education Initiative',
    href: ROUTE_PATHS.SOBO_ARCHIVE,
    linkLabel: "Explore SOBO'25 Archive",
    status: 'completed',
    highlight: true,
    source: 'src/components/Landing/Timeline.jsx & src/data/winners.js',
  },
  {
    id: 'sobo-2025-winner-declaration',
    sortDate: '2026-02-15',
    dateLabel: 'February 2026',
    year: '2026',
    title: "SOBO'25 Winner Announcement Window",
    description:
      'Recorded as a tentative announcement window in the original SOBO timeline alongside the Sangillence Champions 2025 recognition directory.',
    category: 'Recognition',
    href: ROUTE_PATHS.OLYMPIAD,
    linkLabel: 'View Champions Directory',
    status: 'tentative',
    source: 'src/components/Landing/Timeline.jsx & src/pages/OlympiadPage.jsx',
  },
  {
    id: 'ai-synergy-hackathon-2026',
    sortDate: '2026-10-29',
    dateLabel: 'October 29–30, 2026',
    year: '2026',
    title: 'Gwalior AI Summit & AI Synergy Hackathon 2026',
    description:
      'Case-first Human–AI problem-solving summit and hackathon organized with ABV-IIITM Gwalior.',
    category: 'Summit & Hackathon',
    href: ROUTE_PATHS.AI_HACKATHON,
    linkLabel: 'View Hackathon Page',
    status: 'announced',
    source: 'public/ai-hackathon.html',
  },
];

export function getSortedCompanyTimeline(items = companyTimeline) {
  return [...items].sort((a, b) => a.sortDate.localeCompare(b.sortDate));
}
