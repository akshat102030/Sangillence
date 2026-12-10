import { AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { VERIFIED_SANGILLENCE_EMAIL } from '../../../services/demoRequestService';
import { GlassButton, GlassPanel } from '../../ui';

/**
 * Accessible status feedback for idle/submitting/success/error/unavailable
 * Book a Demo outcomes. Never simulates a confirmation when nothing was sent.
 */
function DemoSubmissionStatus({ state, result, onReset }) {
  if (state === 'idle') return null;

  if (state === 'submitting') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-center gap-3 px-4 py-3 rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-primary)]"
      >
        <span
          aria-hidden="true"
          className="h-4 w-4 rounded-full border-2 border-[var(--sg-border-standard)] border-t-[var(--sg-accent-blue)] animate-spin shrink-0"
        />
        <span>Submitting your demo request...</span>
      </div>
    );
  }

  if (state === 'success') {
    return (
      <GlassPanel variant="standard" padding="lg" role="status" aria-live="polite">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2
              size={22}
              className="shrink-0 mt-0.5 text-[var(--sg-status-success)]"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <h3 className="text-[length:var(--sg-text-h3-size)] font-semibold text-[var(--sg-text-primary)]">
                Thank You for Your Interest
              </h3>
              <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
                Your demo request has been received. The Sangillence team can follow up
                through the contact details you provided.
              </p>
            </div>
          </div>

          <GlassButton variant="outline" size="small" onClick={onReset}>
            Submit Another Request
          </GlassButton>
        </div>
      </GlassPanel>
    );
  }

  // Truthful failure or missing-backend fallback state (preserves entered form values)
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="p-4 rounded-[var(--sg-radius-md)] bg-[var(--sg-bg-elevated)] border border-[var(--sg-status-warning)] space-y-3"
    >
      <div className="flex items-start gap-2.5">
        <AlertCircle
          size={18}
          className="shrink-0 mt-0.5 text-[var(--sg-status-warning)]"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
            {state === 'unavailable'
              ? 'Direct Automated Submission Not Yet Connected'
              : 'Unable to Complete Request'}
          </p>
          <p className="text-[length:var(--sg-text-caption-size)] leading-[var(--sg-leading-caption)] text-[var(--sg-text-secondary)]">
            {result?.message}
          </p>
        </div>
      </div>

      {result?.mailtoUrl && (
        <div className="pt-2 border-t border-[var(--sg-border-subtle)] space-y-2">
          <a
            href={result.mailtoUrl}
            className="sg-btn sg-btn--secondary sg-btn--small"
          >
            <span className="sg-btn__icon" aria-hidden="true">
              <Mail size={15} />
            </span>
            <span>Compose Email to {VERIFIED_SANGILLENCE_EMAIL}</span>
          </a>
          <p className="text-[11px] text-[var(--sg-text-muted)]">
            Note: Clicking this opens your device email app with your details drafted;
            it does not automatically send a request to Sangillence until you send the email.
          </p>
        </div>
      )}
    </div>
  );
}

export default DemoSubmissionStatus;
