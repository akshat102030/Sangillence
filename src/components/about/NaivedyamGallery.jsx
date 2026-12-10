import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  getApprovedNaivedyamPhotos,
  naivedyamFallbackNotice,
} from '../../data/company/naivedyamContent';
import { GlassIconButton, GlassPanel } from '../ui';
import NaivedyamImageCard from './NaivedyamImageCard';

/**
 * Editorial photo gallery for Naivedyam — Sangillence Pilot Testing Centre.
 * Renders 2–3 consent-verified photographs (with accessible lightbox enlargement)
 * or an intentional safeguarding notice when approved centre photos are pending.
 */
function NaivedyamGallery({ photos }) {
  const approvedPhotos = getApprovedNaivedyamPhotos(photos);
  const [activeIndex, setActiveIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  const isOpen = activeIndex !== null && Boolean(approvedPhotos[activeIndex]);
  const activePhoto = isOpen ? approvedPhotos[activeIndex] : null;

  const openPhoto = useCallback(
    (selectedPhoto) => {
      const idx = approvedPhotos.findIndex((item) => item.id === selectedPhoto.id);
      if (idx === -1) return;
      previouslyFocusedRef.current = document.activeElement;
      setActiveIndex(idx);
    },
    [approvedPhotos]
  );

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    const prev = previouslyFocusedRef.current;
    if (prev && typeof prev.focus === 'function') {
      requestAnimationFrame(() => prev.focus());
    }
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + approvedPhotos.length) % approvedPhotos.length
    );
  }, [approvedPhotos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % approvedPhotos.length));
  }, [approvedPhotos.length]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft' && approvedPhotos.length > 1) {
        event.preventDefault();
        showPrevious();
      } else if (event.key === 'ArrowRight' && approvedPhotos.length > 1) {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, approvedPhotos.length, closeLightbox, showPrevious, showNext]);

  // Clean, honest fallback when approved Naivedyam photographs are not yet supplied
  if (approvedPhotos.length === 0) {
    return (
      <GlassPanel
        variant="subtle"
        padding="lg"
        className="border border-[var(--sg-border-subtle)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--sg-accent-blue)]">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{naivedyamFallbackNotice.badge}</span>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--sg-radius-md)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[var(--sg-accent-blue)]">
                <Camera size={18} aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h3 className="font-[family-name:var(--sg-font-display)] font-semibold text-[length:var(--sg-text-h3-size)] text-[var(--sg-text-primary)]">
                  {naivedyamFallbackNotice.title}
                </h3>
                <p className="text-[length:var(--sg-text-body-sm-size)] leading-[var(--sg-leading-body-sm)] text-[var(--sg-text-secondary)] max-w-2xl">
                  {naivedyamFallbackNotice.description}
                </p>
              </div>
            </div>

            <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-1 pl-0 sm:pl-13">
              {naivedyamFallbackNotice.checklist.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--sg-accent-green)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:flex-col lg:items-end gap-3">
            <Link
              to={naivedyamFallbackNotice.primaryAction.path}
              className="sg-btn sg-btn--primary sg-btn--medium"
            >
              <span>{naivedyamFallbackNotice.primaryAction.label}</span>
              <span className="sg-btn__icon" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </Link>
            <Link
              to={naivedyamFallbackNotice.secondaryAction.path}
              className="sg-btn sg-btn--outline sg-btn--medium"
            >
              <span>{naivedyamFallbackNotice.secondaryAction.label}</span>
            </Link>
          </div>
        </div>
      </GlassPanel>
    );
  }

  const primaryPhoto =
    approvedPhotos.find((item) => item.role === 'primary') || approvedPhotos[0];
  const supportingPhotos = approvedPhotos.filter((item) => item.id !== primaryPhoto.id);

  return (
    <>
      {approvedPhotos.length === 3 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7">
            <NaivedyamImageCard
              photo={primaryPhoto}
              isPrimary
              onSelect={openPhoto}
            />
          </div>
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {supportingPhotos.map((photo) => (
              <NaivedyamImageCard
                key={photo.id}
                photo={photo}
                onSelect={openPhoto}
              />
            ))}
          </div>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 ${
            approvedPhotos.length === 2 ? 'md:grid-cols-2' : 'max-w-3xl'
          } gap-5 items-stretch`}
        >
          {approvedPhotos.map((photo, index) => (
            <NaivedyamImageCard
              key={photo.id}
              photo={photo}
              isPrimary={index === 0}
              onSelect={openPhoto}
            />
          ))}
        </div>
      )}

      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--sg-bg-overlay)] backdrop-blur-[var(--sg-blur-sm)]"
        >
          <GlassPanel
            variant="strong"
            padding="md"
            elevated
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-[length:var(--sg-text-caption-size)] font-medium text-[var(--sg-text-muted)]">
                Naivedyam — Sangillence Pilot Testing Centre ({activeIndex + 1} /{' '}
                {approvedPhotos.length})
              </p>
              <GlassIconButton
                ref={closeButtonRef}
                aria-label="Close expanded photograph"
                onClick={closeLightbox}
                variant="standard"
                size="small"
              >
                <X size={18} />
              </GlassIconButton>
            </div>

            <div className="flex items-center justify-center overflow-hidden rounded-[var(--sg-radius-md)] border border-[var(--sg-border-subtle)] bg-[var(--sg-bg-elevated)] p-2">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-[var(--sg-radius-sm)]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[length:var(--sg-text-body-sm-size)] text-[var(--sg-text-secondary)]">
                {activePhoto.caption || activePhoto.alt}
              </p>

              {approvedPhotos.length > 1 ? (
                <div className="flex items-center gap-2">
                  <GlassIconButton
                    aria-label="Previous photograph"
                    onClick={showPrevious}
                    variant="standard"
                    size="small"
                  >
                    <ChevronLeft size={18} />
                  </GlassIconButton>
                  <GlassIconButton
                    aria-label="Next photograph"
                    onClick={showNext}
                    variant="standard"
                    size="small"
                  >
                    <ChevronRight size={18} />
                  </GlassIconButton>
                </div>
              ) : null}
            </div>
          </GlassPanel>
        </div>
      ) : null}
    </>
  );
}

export default NaivedyamGallery;
