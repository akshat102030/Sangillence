import { useState } from 'react';
import { ArrowRight, Calendar, Expand } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GlassCard } from '../ui';

const ASPECT_CLASSES = {
  '4/3': 'aspect-[4/3]',
  '16/10': 'aspect-[16/10]',
  '3/2': 'aspect-[3/2]',
};

/**
 * Image-first corporate achievement card.
 * Keeps key verified facts readable without requiring interaction,
 * while supporting an accessible modal inspection trigger for genuine
 * credentials/photographs when present.
 */
function AchievementCard({ achievement, onInspect }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!achievement) {
    return null;
  }

  const aspectClass = ASPECT_CLASSES[achievement.imageAspect] || ASPECT_CLASSES['4/3'];
  const showImage = Boolean(achievement.image) && !imageFailed;

  return (
    <GlassCard
      variant="elevated"
      padding="md"
      className="flex flex-col justify-between h-full"
    >
      <div className="space-y-4">
        {showImage ? (
          <button
            type="button"
            onClick={() => onInspect?.(achievement)}
            aria-label={`Inspect visual artifact for ${achievement.title}`}
            className={`group relative block w-full ${aspectClass} overflow-hidden rounded-[var(--sg-radius-md)] border border-[var(--sg-border-subtle)] bg-[var(--sg-bg-elevated)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sg-border-focus)]`}
          >
            <img
              src={achievement.image}
              alt={achievement.imageAlt}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-[1.015]"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-bg-elevated)] border border-[var(--sg-border-strong)] text-[11px] font-medium text-[var(--sg-text-primary)] shadow-[var(--sg-shadow-sm)]"
            >
              <Expand size={12} />
              <span>View Details</span>
            </span>
          </button>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[11px] font-semibold text-[var(--sg-accent-blue)]">
            {achievement.category}
          </span>

          {achievement.date ? (
            <span className="inline-flex items-center gap-1.5 text-[length:var(--sg-text-caption-size)] font-medium text-[var(--sg-text-muted)]">
              <Calendar size={13} aria-hidden="true" />
              <span>{achievement.date}</span>
            </span>
          ) : (
            <span className="text-[length:var(--sg-text-caption-size)] font-medium text-[var(--sg-text-muted)]">
              {achievement.relatedProject}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h3-size)] leading-[var(--sg-leading-h3)] text-[var(--sg-text-primary)]">
            {achievement.title}
          </h3>
          <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)]">
            {achievement.description}
          </p>
        </div>

        {Array.isArray(achievement.highlights) && achievement.highlights.length > 0 ? (
          <ul className="space-y-1.5 pt-1">
            {achievement.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-[length:var(--sg-text-caption-size)] leading-[var(--sg-leading-caption)] text-[var(--sg-text-secondary)]"
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--sg-accent-green)] shrink-0"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mt-5 pt-4 border-t border-[var(--sg-border-subtle)] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onInspect?.(achievement)}
          className="text-[length:var(--sg-text-caption-size)] font-semibold text-[var(--sg-text-link)] hover:text-[var(--sg-text-link-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sg-border-focus)] rounded-[var(--sg-radius-sm)]"
        >
          Inspect Record
        </button>

        {achievement.href ? (
          <Link
            to={achievement.href}
            className="sg-btn sg-btn--secondary sg-btn--small"
          >
            <span>{achievement.linkLabel || 'Learn More'}</span>
            <span className="sg-btn__icon" aria-hidden="true">
              <ArrowRight size={14} />
            </span>
          </Link>
        ) : null}
      </div>
    </GlassCard>
  );
}

export default AchievementCard;
