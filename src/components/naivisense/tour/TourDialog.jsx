import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { GlassIconButton } from '../../ui';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible portal dialog providing backdrop dismissal, Escape handling,
 * background scroll lock, keyboard focus trapping, and close focus restoration.
 */
function TourDialog({
  isOpen,
  titleId,
  descriptionId,
  title,
  subtitle,
  returnFocusRef,
  onClose,
  children,
}) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const savedReturnEl =
      returnFocusRef?.current || document.activeElement;

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null || el === closeButtonRef.current);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;

      if (
        savedReturnEl &&
        typeof savedReturnEl.focus === 'function' &&
        document.contains(savedReturnEl)
      ) {
        savedReturnEl.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      className="sg-tour-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="sg-tour-dialog"
      >
        {/* Fixed Dialog Header */}
        <div className="sg-tour-header">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="font-[family-name:var(--sg-font-display)] font-bold text-[length:var(--sg-text-h3-size)] text-[var(--sg-text-primary)] truncate"
            >
              {title}
            </h2>
            {subtitle && (
              <p
                id={descriptionId}
                className="text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)] truncate"
              >
                {subtitle}
              </p>
            )}
          </div>

          <GlassIconButton
            ref={closeButtonRef}
            aria-label="Close product tour"
            size="medium"
            onClick={onClose}
          >
            <X size={18} />
          </GlassIconButton>
        </div>

        {children}
      </div>
    </div>,
    document.body
  );
}

export default TourDialog;
