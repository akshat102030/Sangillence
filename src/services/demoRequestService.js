import {
  DEMO_INTEREST_OPTIONS,
  DEMO_ROLE_OPTIONS,
} from '../utils/demoFormValidation.js';

// Verified Sangillence contact address confirmed in ContactUsPage.jsx & backend/.env.example
export const VERIFIED_SANGILLENCE_EMAIL = 'sangillence@gmail.com';
export const VERIFIED_SANGILLENCE_PHONE = '+91 6307616741';

const DEFAULT_TIMEOUT_MS = 10000;

function findOptionLabel(options, value) {
  return options.find((item) => item.value === value)?.label || value;
}

/**
 * Builds an optional mailto fallback targeting Sangillence's verified email address.
 * Never includes URL-sensitive query payloads automatically in navigation state.
 */
export function buildDemoMailtoUrl(payload) {
  const roleLabel = findOptionLabel(DEMO_ROLE_OPTIONS, payload.role);
  const interestLabel = findOptionLabel(DEMO_INTEREST_OPTIONS, payload.areaOfInterest);

  const lines = [
    'NaiviSense Demo Request',
    '',
    `Full Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    payload.organization ? `Organization / Centre: ${payload.organization}` : null,
    `Role: ${roleLabel}`,
    `Area of Interest: ${interestLabel}`,
    payload.message ? `Additional Context: ${payload.message}` : null,
  ].filter((line) => line !== null);

  const subject = encodeURIComponent(
    `NaiviSense Demo Request — ${payload.fullName || 'Inquiry'}`
  );
  const body = encodeURIComponent(lines.join('\n'));

  return `mailto:${VERIFIED_SANGILLENCE_EMAIL}?subject=${subject}&body=${body}`;
}

/**
 * Submits a validated Book a Demo request to an explicitly configured backend
 * endpoint (VITE_DEMO_API_URL). When no demo endpoint is configured, refuses to
 * fabricate success and returns a truthful fallback payload.
 */
export async function submitDemoRequest(
  sanitizedPayload,
  { timeoutMs = DEFAULT_TIMEOUT_MS } = {}
) {
  const endpoint =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_DEMO_API_URL
      ? String(import.meta.env.VITE_DEMO_API_URL).trim()
      : '';

  const mailtoUrl = buildDemoMailtoUrl(sanitizedPayload);

  if (!endpoint) {
    return {
      ok: false,
      status: 'unavailable',
      message:
        'Automated demo form submission is not yet connected to a backend service in this environment. Nothing has been submitted automatically.',
      mailtoUrl,
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...sanitizedPayload,
        product: 'NaiviSense',
        submittedAt: new Date().toISOString(),
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      let fieldErrors = null;
      try {
        const body = await response.json();
        if (body?.errors && typeof body.errors === 'object') {
          fieldErrors = body.errors;
        }
      } catch {
        // Ignore non-JSON error responses cleanly
      }

      return {
        ok: false,
        status: 'error',
        fieldErrors,
        message:
          response.status >= 400 && response.status < 500
            ? 'Please review your details and try submitting again.'
            : 'We could not deliver your request right now. Please try again or email Sangillence directly.',
        mailtoUrl,
      };
    }

    return {
      ok: true,
      status: 'success',
      message: 'Your demo request has been received.',
    };
  } catch (err) {
    const isTimeout = err?.name === 'AbortError';
    return {
      ok: false,
      status: 'error',
      message: isTimeout
        ? 'The request timed out before a response arrived. Please retry or use the email option below.'
        : 'A network error prevented your request from sending. Please check your connection and try again.',
      mailtoUrl,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
