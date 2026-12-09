/**
 * Accessible loading fallback rendered inside Suspense boundaries during
 * route-level code splitting without causing navbar/footer layout shifts.
 */
function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[60vh] w-full flex flex-col items-center justify-center gap-3 px-4 py-16 bg-[var(--sg-bg-primary)] text-[var(--sg-text-secondary)]"
    >
      <div
        aria-hidden="true"
        className="h-9 w-9 rounded-full border-2 border-[var(--sg-border-standard)] border-t-[var(--sg-accent-blue)] animate-spin"
      />
      <p className="text-[length:var(--sg-text-body-sm-size)] font-medium">
        Loading page...
      </p>
    </div>
  );
}

export default RouteFallback;
