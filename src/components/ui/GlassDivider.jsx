import { forwardRef } from 'react';
import { joinClasses } from './uiClassHelpers';

const VARIANT_MAP = {
  subtle: 'sg-divider--subtle',
  standard: 'sg-divider--standard',
};

const H_SPACING_MAP = {
  none: 'sg-divider--h-none',
  sm: 'sg-divider--h-sm',
  md: 'sg-divider--h-md',
  lg: 'sg-divider--h-lg',
};

const V_SPACING_MAP = {
  none: 'sg-divider--v-none',
  sm: 'sg-divider--v-sm',
  md: 'sg-divider--v-md',
  lg: 'sg-divider--v-lg',
};

/**
 * Subtle theme-aware divider supporting horizontal (<hr>) and vertical separators.
 */
const GlassDivider = forwardRef(function GlassDivider(
  {
    orientation = 'horizontal',
    variant = 'subtle',
    spacing = 'md',
    className = '',
    ...rest
  },
  ref
) {
  const isVertical = orientation === 'vertical';
  const variantClass = VARIANT_MAP[variant] || VARIANT_MAP.subtle;
  const spacingClass = isVertical
    ? V_SPACING_MAP[spacing] || V_SPACING_MAP.md
    : H_SPACING_MAP[spacing] || H_SPACING_MAP.md;

  if (isVertical) {
    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation="vertical"
        className={joinClasses(
          'sg-divider',
          'sg-divider--vertical',
          variantClass,
          spacingClass,
          className
        )}
        {...rest}
      />
    );
  }

  return (
    <hr
      ref={ref}
      className={joinClasses(
        'sg-divider',
        'sg-divider--horizontal',
        variantClass,
        spacingClass,
        className
      )}
      {...rest}
    />
  );
});

export default GlassDivider;
