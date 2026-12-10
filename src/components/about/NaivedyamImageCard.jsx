import { useState } from 'react';
import { Expand } from 'lucide-react';
import { GlassCard } from '../ui';

const ASPECT_CLASSES = {
  '16/10': 'aspect-[16/10]',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
};

/**
 * Accessible editorial photograph card for Naivedyam gallery images.
 * Preserves aspect ratio, supports lazy loading, uses semantic <button>
 * for lightbox opening, and fails gracefully if an asset cannot load.
 */
function NaivedyamImageCard({ photo, isPrimary = false, onSelect }) {
  const [hasError, setHasError] = useState(false);

  if (!photo?.src || hasError) {
    return null;
  }

  const aspectClass =
    ASPECT_CLASSES[photo.aspectRatio] ||
    (isPrimary ? ASPECT_CLASSES['16/10'] : ASPECT_CLASSES['4/3']);

  return (
    <GlassCard variant={isPrimary ? 'elevated' : 'standard'} padding="sm" className="h-full">
      <figure className="flex flex-col h-full gap-3">
        <button
          type="button"
          onClick={() => onSelect?.(photo)}
          aria-label={`View larger photograph: ${photo.alt}`}
          className={`group relative block w-full ${aspectClass} overflow-hidden rounded-[var(--sg-radius-md)] border border-[var(--sg-border-subtle)] bg-[var(--sg-bg-elevated)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sg-border-focus)]`}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-glass-strong)] backdrop-blur-[var(--sg-blur-sm)] border border-[var(--sg-glass-border)] text-[11px] font-medium text-[var(--sg-text-primary)] shadow-[var(--sg-shadow-xs)] opacity-90 group-hover:opacity-100 transition-opacity"
          >
            <Expand size={12} />
            <span>Expand</span>
          </span>
        </button>

        {photo.caption ? (
          <figcaption className="px-1 text-[length:var(--sg-text-caption-size)] leading-[var(--sg-leading-caption)] text-[var(--sg-text-secondary)]">
            {photo.caption}
          </figcaption>
        ) : null}
      </figure>
    </GlassCard>
  );
}

export default NaivedyamImageCard;
