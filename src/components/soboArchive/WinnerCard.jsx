import { GlassCard } from '../ui';

/**
 * Reusable public winner card displaying only approved public recognition fields
 * preserved from src/data/winners.js. Never modifies scores or exposes PII.
 */
function WinnerCard({ entry, badge = '' }) {
  const imageSrc = entry.resolvedImage || '/winners/default.png';

  return (
    <GlassCard variant="subtle" padding="md">
      <div className="flex items-start gap-3.5">
        <img
          src={imageSrc}
          alt={`${entry.name}${badge ? ` — ${badge}` : ''}`}
          width={60}
          height={60}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = '/winners/default.png';
          }}
          className="h-15 w-15 rounded-full object-cover border border-[var(--sg-border-standard)] shrink-0 bg-[var(--sg-bg-elevated)]"
        />

        <div className="min-w-0 flex-1 space-y-1">
          {badge && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[var(--sg-accent-blue)] truncate">
              {badge}
            </p>
          )}

          <h4 className="text-[length:var(--sg-text-body-size)] font-semibold text-[var(--sg-text-primary)]">
            {entry.name}
          </h4>

          <p className="text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
            Class {entry.class} · {entry.school}
          </p>

          <p className="pt-0.5 text-[length:var(--sg-text-caption-size)] font-mono text-[var(--sg-text-muted)]">
            Source-Reported Score: {entry.score}
          </p>
        </div>
      </div>
    </GlassCard>
  );
}

export default WinnerCard;
