import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { naiviSenseHeroContent } from '../../data/naivisense/sections';
import { GlassDivider } from '../ui';
import NaiviSenseBrandMark from './shared/NaiviSenseBrandMark';
import NaiviSenseSection from './shared/NaiviSenseSection';
import NaiviSenseHeroPreview from './NaiviSenseHeroPreview';

const MotionDiv = motion.div;

/**
 * Scroll smoothly (or instantly if reduced-motion is active) to an on-page
 * section ID even if the URL already carries the target hash.
 */
function scrollToSection(event, href, shouldReduceMotion) {
  if (!href?.startsWith('#')) return;
  const target = document.getElementById(href.slice(1));
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  if (window.location.hash !== href) {
    window.history.replaceState(null, '', href);
  }
}

/**
 * NaiviSense Hero Section (#overview).
 * Two-column balanced layout presenting parent-product identity, clear messaging,
 * dual conversion CTAs, and an honest conceptual workspace preview.
 */
function NaiviSenseHero({ id = 'overview', surface = 'default' }) {
  const headingId = `${id}-heading`;
  const shouldReduceMotion = useReducedMotion();

  return (
    <NaiviSenseSection id={id} labelledBy={headingId} surface={surface} padding="lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Product Identity, Messaging & CTAs */}
        <MotionDiv
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex flex-col gap-5"
        >
          <div>
            <NaiviSenseBrandMark />
          </div>

          <div className="space-y-4">
            <h1
              id={headingId}
              className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h1-size)] leading-[var(--sg-leading-h1)] tracking-[var(--sg-tracking-h1)] text-[var(--sg-text-primary)]"
            >
              {naiviSenseHeroContent.headline}
            </h1>

            <p className="max-w-xl text-[length:var(--sg-text-body-size)] leading-[var(--sg-leading-body)] text-[var(--sg-text-secondary)]">
              {naiviSenseHeroContent.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={naiviSenseHeroContent.primaryCta.href}
              onClick={(event) =>
                scrollToSection(
                  event,
                  naiviSenseHeroContent.primaryCta.href,
                  shouldReduceMotion
                )
              }
              className="sg-btn sg-btn--primary sg-btn--large"
            >
              <span>{naiviSenseHeroContent.primaryCta.label}</span>
              <span className="sg-btn__icon" aria-hidden="true">
                <ArrowRight size={17} />
              </span>
            </a>

            <a
              href={naiviSenseHeroContent.secondaryCta.href}
              onClick={(event) =>
                scrollToSection(
                  event,
                  naiviSenseHeroContent.secondaryCta.href,
                  shouldReduceMotion
                )
              }
              className="sg-btn sg-btn--outline sg-btn--large"
            >
              <span className="sg-btn__icon" aria-hidden="true">
                <Calendar size={17} />
              </span>
              <span>{naiviSenseHeroContent.secondaryCta.label}</span>
            </a>
          </div>

          <GlassDivider spacing="sm" className="max-w-md" />

          <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-muted)]">
            {naiviSenseHeroContent.contextNote}
          </p>
        </MotionDiv>

        {/* Right Column: Conceptual Interface Preview */}
        <div className="lg:col-span-6">
          <NaiviSenseHeroPreview preview={naiviSenseHeroContent.preview} />
        </div>
      </div>
    </NaiviSenseSection>
  );
}

export default NaiviSenseHero;
