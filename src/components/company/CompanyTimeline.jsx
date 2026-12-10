import { Info } from 'lucide-react';
import {
  COMPANY_TIMELINE_META,
  getSortedCompanyTimeline,
} from '../../data/company/companyTimeline';
import { SectionContainer, SectionHeader } from '../ui';
import CompanyTimelineItem from './CompanyTimelineItem';

/**
 * Unified, data-driven Sangillence Company Timeline section.
 * Displays chronologically sorted verified milestones using semantic <ol> markup.
 */
function CompanyTimeline({
  id = 'company-timeline',
  items,
  surface = 'default',
  headingLevel = 'h2',
}) {
  const headingId = `${id}-heading`;
  const sortedMilestones = getSortedCompanyTimeline(items);
  const surfaceClass = surface === 'alt' ? 'bg-[var(--sg-bg-secondary)]' : '';

  return (
    <SectionContainer
      as="section"
      id={id}
      aria-labelledby={headingId}
      className={`bg-[var(--sg-bg-primary)] ${surfaceClass}`.trim()}
    >
      <SectionHeader
        id={headingId}
        as={headingLevel}
        eyebrow={COMPANY_TIMELINE_META.eyebrow}
        title={COMPANY_TIMELINE_META.title}
        description={COMPANY_TIMELINE_META.description}
        supporting={
          <div className="mt-2 inline-flex items-start sm:items-center gap-2 px-3 py-2 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
            <Info
              size={15}
              className="shrink-0 mt-0.5 sm:mt-0 text-[var(--sg-accent-blue)]"
              aria-hidden="true"
            />
            <span>{COMPANY_TIMELINE_META.conciseNote}</span>
          </div>
        }
        className="mb-10"
      />

      <ol aria-label="Sangillence chronological milestones" className="max-w-4xl">
        {sortedMilestones.map((milestone, index) => (
          <CompanyTimelineItem
            key={milestone.id}
            milestone={milestone}
            isLast={index === sortedMilestones.length - 1}
          />
        ))}
      </ol>
    </SectionContainer>
  );
}

export default CompanyTimeline;
