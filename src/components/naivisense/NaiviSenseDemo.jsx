import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, Phone } from 'lucide-react';
import { ROUTE_PATHS } from '../../routes/routePaths';
import {
  VERIFIED_SANGILLENCE_EMAIL,
  VERIFIED_SANGILLENCE_PHONE,
} from '../../services/demoRequestService';
import { GlassDivider, GlassPanel } from '../ui';
import DemoRequestForm from './demo/DemoRequestForm';
import NaiviSenseSection from './shared/NaiviSenseSection';
import NaiviSenseSectionHeader from './shared/NaiviSenseSectionHeader';

const DEMO_EXPECTATIONS = [
  'Guided walkthrough of child profile, assessment, and planning concepts',
  'Discussion of how therapist plans connect cleanly with home activities',
  'Practical Q&A tailored to families, practitioners, or care centres',
];

/**
 * Dedicated Book a Demo & conversion section (#book-demo).
 * Connects Hero CTAs, Product Tour Step 09, and NaiviSense sidebar navigation.
 */
function NaiviSenseDemo({ id = 'book-demo', surface = 'alt' }) {
  const headingId = `${id}-heading`;

  return (
    <NaiviSenseSection id={id} labelledBy={headingId} surface={surface}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Demo Expectations & Verified Sangillence Contact */}
        <div className="lg:col-span-5 space-y-6">
          <NaiviSenseSectionHeader
            headingId={headingId}
            eyebrow="Book a Demo"
            title="See How NaiviSense Works"
            description="Request a demonstration to explore the platform, understand its connected workflows, and learn how NaiviSense supports families and specialists."
            className="!mb-0"
          />

          <GlassPanel variant="subtle" padding="md">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
              What a Walkthrough Covers
            </p>
            <ul className="mt-3 space-y-2.5">
              {DEMO_EXPECTATIONS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]"
                >
                  <CheckCircle2
                    size={16}
                    className="shrink-0 mt-0.5 text-[var(--sg-accent-green)]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <GlassDivider spacing="md" />

            <div className="space-y-2 text-[length:var(--sg-text-body-sm-size)]">
              <p className="font-semibold text-[var(--sg-text-primary)]">
                Direct Sangillence Contact
              </p>
              <p className="flex items-center gap-2 text-[var(--sg-text-secondary)]">
                <Mail size={15} className="shrink-0 text-[var(--sg-accent-blue)]" aria-hidden="true" />
                <a
                  href={`mailto:${VERIFIED_SANGILLENCE_EMAIL}`}
                  className="text-[var(--sg-text-link)] hover:text-[var(--sg-text-link-hover)] underline-offset-4 hover:underline"
                >
                  {VERIFIED_SANGILLENCE_EMAIL}
                </a>
              </p>
              <p className="flex items-center gap-2 text-[var(--sg-text-secondary)]">
                <Phone size={15} className="shrink-0 text-[var(--sg-accent-blue)]" aria-hidden="true" />
                <span>{VERIFIED_SANGILLENCE_PHONE}</span>
              </p>
              <div className="pt-1">
                <Link
                  to={ROUTE_PATHS.CONTACT}
                  className="inline-flex items-center gap-1.5 text-[length:var(--sg-text-caption-size)] font-medium text-[var(--sg-text-link)] hover:text-[var(--sg-text-link-hover)]"
                >
                  <span>More ways to reach Sangillence</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </GlassPanel>
        </div>

        {/* Right Column: Accessible Request Form */}
        <div className="lg:col-span-7">
          <GlassPanel variant="strong" padding="lg" elevated>
            <DemoRequestForm />
          </GlassPanel>
        </div>
      </div>
    </NaiviSenseSection>
  );
}

export default NaiviSenseDemo;
