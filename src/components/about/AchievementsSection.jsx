import { Info } from 'lucide-react';
import { ACHIEVEMENTS_SECTION_META } from '../../data/company/achievements';
import { SectionContainer, SectionHeader } from '../ui';
import AchievementGallery from './AchievementGallery';

/**
 * Sangillence Company Achievements section (#achievements).
 * Positioned directly after CompanyTimeline and before BeliefSection on AboutPage.
 */
function AchievementsSection({ id = ACHIEVEMENTS_SECTION_META.id, surface = 'default' }) {
  const headingId = `${id}-heading`;
  const surfaceClass = surface === 'alt' ? 'bg-[var(--sg-bg-secondary)]' : '';

  return (
    <SectionContainer
      as="section"
      id={id}
      aria-labelledby={headingId}
      className={`sg-naivisense-section ${surfaceClass}`.trim()}
    >
      <SectionHeader
        id={headingId}
        as="h2"
        eyebrow={ACHIEVEMENTS_SECTION_META.eyebrow}
        title={ACHIEVEMENTS_SECTION_META.title}
        description={ACHIEVEMENTS_SECTION_META.description}
        supporting={
          <div className="mt-2 inline-flex items-start sm:items-center gap-2 px-3 py-2 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
            <Info
              size={15}
              className="shrink-0 mt-0.5 sm:mt-0 text-[var(--sg-accent-blue)]"
              aria-hidden="true"
            />
            <span>{ACHIEVEMENTS_SECTION_META.editorialNote}</span>
          </div>
        }
        className="mb-8"
      />

      <AchievementGallery />
    </SectionContainer>
  );
}

export default AchievementsSection;
