import { forwardRef } from 'react';
import { GLASS_SURFACE_MAP, joinClasses } from './uiClassHelpers';

const ICON_BTN_VARIANTS = {
  subtle: GLASS_SURFACE_MAP.subtle,
  standard: GLASS_SURFACE_MAP.standard,
  elevated: GLASS_SURFACE_MAP.elevated,
  ghost: 'sg-icon-btn--ghost',
};

const ICON_BTN_SIZES = {
  small: 'sg-icon-btn--small',
  medium: 'sg-icon-btn--medium',
  large: 'sg-icon-btn--large',
};

const ICON_BTN_SHAPES = {
  circle: 'sg-icon-btn--circle',
  rounded: 'sg-icon-btn--rounded',
};

/**
 * Compact icon-only button for utility controls (theme, menu, close, gallery).
 * Requires an accessible label via aria-label.
 */
const GlassIconButton = forwardRef(function GlassIconButton(
  {
    'aria-label': ariaLabel,
    variant = 'standard',
    size = 'medium',
    shape = 'circle',
    type = 'button',
    disabled = false,
    className = '',
    children,
    ...rest
  },
  ref
) {
  if (import.meta.env?.DEV && (!ariaLabel || !String(ariaLabel).trim())) {
    console.warn('GlassIconButton requires a non-empty aria-label for accessibility.');
  }

  const variantKey = ICON_BTN_VARIANTS[variant] ? variant : 'standard';
  const sizeClass = ICON_BTN_SIZES[size] || ICON_BTN_SIZES.medium;
  const shapeClass = ICON_BTN_SHAPES[shape] || ICON_BTN_SHAPES.circle;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      className={joinClasses(
        'sg-icon-btn',
        ICON_BTN_VARIANTS[variantKey],
        `sg-icon-btn--${variantKey}`,
        sizeClass,
        shapeClass,
        className
      )}
      {...rest}
    >
      <span className="sg-btn__icon" aria-hidden="true">
        {children}
      </span>
    </button>
  );
});

export default GlassIconButton;
