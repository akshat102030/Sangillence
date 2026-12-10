import { Calendar, CheckCircle2, Compass, PlayCircle } from 'lucide-react';
import {
  naiviSenseTourMeta,
  naiviSenseTourSteps,
} from '../../data/naivisense/productTour';
import { GlassButton, GlassCard, GlassDivider, GlassPanel } from '../ui';
import { scrollToNaiviSenseSection } from './navigation/scrollUtils';
import NaiviSenseSection from './shared/NaiviSenseSection';
import NaiviSenseSectionHeader from './shared/NaiviSenseSectionHeader';

/**
 * Interactive Product Tour showcase section (#product-tour).
 * Launches the guided nine-step walkthrough modal without page reload
 * and provides direct navigation to #book-demo.
 */
function NaiviSenseProductTour({
  id = 'product-tour',
  surface = 'default',
  onOpenTour = null,
  onNavigateSection = null,
  hasCompletedTour = false,
}) {
  const headingId = `${id}-heading`;

  const handleBookDemoClick = (event) => {
    event.preventDefault();
    if (onNavigateSection) {
      onNavigateSection('book-demo', event);
    } else {
      scrollToNaiviSenseSection('book-demo', { updateHistory: true });
    }
  };

  return (
    <NaiviSenseSection id={id} labelledBy={headingId} surface={surface}>
      <NaiviSenseSectionHeader
        headingId={headingId}
        eyebrow={naiviSenseTourMeta.eyebrow}
        title={naiviSenseTourMeta.sectionTitle}
        description={naiviSenseTourMeta.sectionDescription}
        supporting={
          hasCompletedTour && (
            <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-caption-size)] font-medium text-[var(--sg-accent-green)]">
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>Walkthrough completed · Replay anytime</span>
            </div>
          )
        }
      />

      <GlassPanel variant="elevated" padding="xl" elevated>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <div
                className="p-2.5 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] text-[var(--sg-accent-blue)]"
                aria-hidden="true"
              >
                <Compass size={22} />
              </div>
              <span className="text-[length:var(--sg-text-caption-size)] font-semibold uppercase tracking-[0.06em] text-[var(--sg-text-muted)]">
                9 Guided Steps · Conceptual Preview
              </span>
            </div>

            <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
              See How NaiviSense Keeps Every Role Aligned
            </h3>

            <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
              Step through child profile organization, structured observations,
              non-diagnostic insights, therapist planning, everyday home guidance,
              and steady progress follow-up at your own pace.
            </p>

            <GlassDivider spacing="sm" />

            <div className="flex flex-wrap items-center gap-3">
              <GlassButton
                variant="primary"
                size="large"
                leftIcon={<PlayCircle size={18} />}
                onClick={(event) => onOpenTour?.(event.currentTarget)}
              >
                {naiviSenseTourMeta.primaryTriggerLabel}
              </GlassButton>

              <a
                href="#book-demo"
                onClick={handleBookDemoClick}
                className="sg-btn sg-btn--outline sg-btn--large"
              >
                <span className="sg-btn__icon" aria-hidden="true">
                  <Calendar size={17} />
                </span>
                <span>{naiviSenseTourMeta.secondaryActionLabel}</span>
              </a>
            </div>
          </div>

          {/* Tour Step Preview Card */}
          <div className="lg:col-span-5">
            <GlassCard variant="subtle" padding="md">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
                Tour Outline ({naiviSenseTourSteps.length} Steps)
              </p>
              <ol className="mt-3 space-y-2">
                {naiviSenseTourSteps.slice(0, 5).map((step) => (
                  <li
                    key={step.id}
                    className="flex items-center gap-2.5 text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[var(--sg-accent-blue)]">
                      {step.stepNumber}
                    </span>
                    <span className="truncate">{step.title}</span>
                  </li>
                ))}
                <li className="text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-muted)] pl-6">
                  + {naiviSenseTourSteps.length - 5} more steps through Next Steps
                </li>
              </ol>
            </GlassCard>
          </div>
        </div>
      </GlassPanel>
    </NaiviSenseSection>
  );
}

export default NaiviSenseProductTour;
