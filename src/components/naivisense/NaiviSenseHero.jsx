import { ArrowRight } from 'lucide-react';
import { GlassDivider, GlassPanel } from '../ui';
import NaiviSenseBrandMark from './shared/NaiviSenseBrandMark';
import NaiviSenseSection from './shared/NaiviSenseSection';

/**
 * Hero & Initial Introduction scaffold (#overview).
 * Full visual hero presentation and verified media arrive in Prompt 08.
 */
function NaiviSenseHero({ id = 'overview', surface = 'default' }) {
  const headingId = `${id}-heading`;

  return (
    <NaiviSenseSection id={id} labelledBy={headingId} surface={surface} padding="lg">
      <GlassPanel variant="elevated" padding="xl" elevated>
        <div className="flex flex-col gap-6">
          <div>
            <NaiviSenseBrandMark />
          </div>

          <div className="max-w-3xl space-y-4">
            <h1
              id={headingId}
              className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-display-size)] leading-[var(--sg-leading-display)] tracking-[var(--sg-tracking-display)] text-[var(--sg-text-primary)]"
            >
              NaiviSense
            </h1>
            <p className="text-[length:var(--sg-text-body-size)] leading-[var(--sg-leading-body)] text-[var(--sg-text-secondary)]">
              Flagship product showcase integrated under Sangillence. This overview
              section establishes the structural entry point for the full product
              introduction and visual showcase.
            </p>
          </div>

          <GlassDivider spacing="sm" />

          <div className="flex flex-wrap items-center gap-3">
            <a href="#product-tour" className="sg-btn sg-btn--primary sg-btn--medium">
              <span>Explore Product Tour</span>
              <span className="sg-btn__icon" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </a>
            <a href="#book-demo" className="sg-btn sg-btn--outline sg-btn--medium">
              <span>Book a Demo</span>
            </a>
          </div>
        </div>
      </GlassPanel>
    </NaiviSenseSection>
  );
}

export default NaiviSenseHero;
