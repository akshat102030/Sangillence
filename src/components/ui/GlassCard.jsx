import { forwardRef } from 'react';
import { GLASS_SURFACE_MAP, PADDING_MAP, joinClasses } from './uiClassHelpers';

const RADIUS_MAP = {
  sm: 'sg-radius--sm',
  md: 'sg-radius--md',
  lg: 'sg-radius--lg',
  xl: 'sg-radius--xl',
};

/**
 * Reusable GlassCard container for compact-to-medium content blocks.
 * Strictly non-interactive container; place interactive actions inside via GlassButton or Links.
 */
const GlassCard = forwardRef(function GlassCard(
  {
    as = 'div',
    variant = 'standard',
    padding = 'md',
    radius = 'lg',
    hoverable = false,
    className = '',
    children,
    ...rest
  },
  ref
) {
  const Tag = as;
  const surfaceClass = GLASS_SURFACE_MAP[variant] || GLASS_SURFACE_MAP.standard;
  const paddingClass = PADDING_MAP[padding] || PADDING_MAP.md;
  const radiusClass = RADIUS_MAP[radius] || RADIUS_MAP.lg;

  return (
    <Tag
      ref={ref}
      className={joinClasses(
        'sg-glass-card',
        surfaceClass,
        paddingClass,
        radiusClass,
        hoverable && 'sg-glass-card--hoverable',
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
});

export default GlassCard;
