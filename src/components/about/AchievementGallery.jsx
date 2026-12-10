import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getVerifiedAchievements } from '../../data/company/achievements';
import { GlassIconButton, GlassPanel } from '../ui';
import AchievementCard from './AchievementCard';

/**
 * Editorial portfolio grid for verified Sangillence company achievements,
 * including an accessible inspection modal preserving focus restoration
 * and Escape close behavior.
 */
function AchievementGallery({ items }) {
  const verifiedItems = getVerifiedAchievements(items);
  const [selectedAchievement, setSelectedAchievement] = useState(null);
  const closeButtonRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  const openDetail = useCallback((achievement) => {
    previouslyFocusedRef.current = document.activeElement;
    setSelectedAchievement(achievement);
  }, []);

  const closeDetail = useCallback(() => {
    setSelectedAchievement(null);
    const prev = previouslyFocusedRef.current;
    if (prev && typeof prev.focus === 'function') {
      requestAnimationFrame(() => prev.focus());
    }
  }, []);

  useEffect(() => {
    if (!selectedAchievement) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDetail();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedAchievement, closeDetail]);

  if (verifiedItems.length === 0) {
    return null;
  }

  return (
    <>
      <div
        className={`grid grid-cols-1 ${
          verifiedItems.length >= 3
            ? 'md:grid-cols-2 lg:grid-cols-3'
            : 'md:grid-cols-2'
        } gap-6 items-stretch`}
      >
        {verifiedItems.map((achievement) => (
          <AchievementCard
            key={achievement.id}
            achievement={achievement}
            onInspect={openDetail}
          />
        ))}
      </div>

      {selectedAchievement ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-dialog-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeDetail();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--sg-bg-overlay)] backdrop-blur-[var(--sg-blur-sm)]"
        >
          <GlassPanel
            variant="strong"
            padding="lg"
            elevated
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[11px] font-semibold text-[var(--sg-accent-blue)]">
                    {selectedAchievement.category}
                  </span>
                  {selectedAchievement.date ? (
                    <span className="inline-flex items-center gap-1.5 text-[length:var(--sg-text-caption-size)] font-medium text-[var(--sg-text-muted)]">
                      <Calendar size={13} aria-hidden="true" />
                      <span>{selectedAchievement.date}</span>
                    </span>
                  ) : null}
                </div>
                <h3
                  id="achievement-dialog-title"
                  className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h2-size)] leading-[var(--sg-leading-h2)] text-[var(--sg-text-primary)]"
                >
                  {selectedAchievement.title}
                </h3>
              </div>

              <GlassIconButton
                ref={closeButtonRef}
                aria-label="Close achievement details"
                onClick={closeDetail}
                variant="standard"
                size="small"
              >
                <X size={18} />
              </GlassIconButton>
            </div>

            {selectedAchievement.image ? (
              <div className="flex items-center justify-center overflow-hidden rounded-[var(--sg-radius-md)] border border-[var(--sg-border-subtle)] bg-[var(--sg-bg-elevated)] p-3">
                <img
                  src={selectedAchievement.image}
                  alt={selectedAchievement.imageAlt}
                  className="max-h-[52vh] w-auto max-w-full object-contain rounded-[var(--sg-radius-sm)]"
                />
              </div>
            ) : null}

            <p className="text-[length:var(--sg-text-body-size)] leading-[var(--sg-leading-body)] text-[var(--sg-text-secondary)]">
              {selectedAchievement.description}
            </p>

            {Array.isArray(selectedAchievement.highlights) &&
            selectedAchievement.highlights.length > 0 ? (
              <ul className="space-y-2 border-t border-[var(--sg-border-subtle)] pt-4">
                {selectedAchievement.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--sg-accent-green)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            {selectedAchievement.href ? (
              <div className="pt-2 flex justify-end">
                <Link
                  to={selectedAchievement.href}
                  onClick={closeDetail}
                  className="sg-btn sg-btn--primary sg-btn--medium"
                >
                  <span>{selectedAchievement.linkLabel || 'Explore Related Archive'}</span>
                  <span className="sg-btn__icon" aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              </div>
            ) : null}
          </GlassPanel>
        </div>
      ) : null}
    </>
  );
}

export default AchievementGallery;
