import { ShieldCheck } from 'lucide-react';
import {
  NAIVEDYAM_SECTION_META,
  naivedyamHighlights,
} from '../../data/company/naivedyamContent';
import {
  GlassCard,
  GlassPanel,
  SectionContainer,
  SectionHeader,
} from '../ui';
import NaivedyamGallery from './NaivedyamGallery';

/**
 * Naivedyam — Sangillence Pilot Testing Centre section (#naivedyam).
 * Positioned cleanly between FlagshipProjects and CompanyTimeline on AboutPage.
 */
function NaivedyamSection({ id = NAIVEDYAM_SECTION_META.id, surface = 'default' }) {
  const headingId = `${id}-heading`;
  const surfaceClass = surface === 'alt' ? 'bg-[var(--sg-bg-secondary)]' : '';

  return (
    <SectionContainer
      as="section"
      id={id}
      aria-labelledby={headingId}
      className={`sg-naivisense-section ${surfaceClass}`.trim()}
    >
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Identity & Verified Introduction */}
          <div className="lg:col-span-6 space-y-5">
            <SectionHeader
              id={headingId}
              as="h2"
              eyebrow={NAIVEDYAM_SECTION_META.eyebrow}
              title={NAIVEDYAM_SECTION_META.title}
              description={NAIVEDYAM_SECTION_META.description}
              className="!mb-0"
            />

            <GlassPanel variant="standard" padding="md">
              <div className="space-y-2.5">
                <p className="inline-flex items-center gap-2 text-[length:var(--sg-text-caption-size)] font-semibold text-[var(--sg-accent-blue)]">
                  <ShieldCheck size={15} aria-hidden="true" />
                  <span>{NAIVEDYAM_SECTION_META.subtitle}</span>
                </p>
                <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                  {NAIVEDYAM_SECTION_META.supportingText}
                </p>
              </div>
            </GlassPanel>
          </div>

          {/* Factual Context Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {naivedyamHighlights.map((item) => (
              <GlassCard key={item.id} variant="subtle" padding="md" className="h-full">
                <h3 className="font-[family-name:var(--sg-font-display)] font-semibold text-[length:var(--sg-text-body-size)] text-[var(--sg-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                  {item.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* 2–3 Photograph Editorial Gallery (or Honest Pending Safeguarding Notice) */}
        <NaivedyamGallery />
      </div>
    </SectionContainer>
  );
}

export default NaivedyamSection;
