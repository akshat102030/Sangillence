import { forwardRef } from 'react';
import { GLASS_SURFACE_MAP, PADDING_MAP, joinClasses } from './uiClassHelpers';

/**
 * Reusable GlassPanel for larger architectural surfaces such as product
 * explanations, dashboard blocks, workflow sections, timelines, and galleries.
 */
const GlassPanel = forwardRef(function GlassPanel(
  {
    as = 'div',
    variant = 'standard',
    padding = 'lg',
    bordered = true,
    elevated = false,
    className = '',
    children,
    ...rest
  },
  ref
) {
  const Tag = as;
  const surfaceClass = GLASS_SURFACE_MAP[variant] || GLASS_SURFACE_MAP.standard;
  const paddingClass = PADDING_MAP[padding] || PADDING_MAP.lg;

  return (
    <Tag
      ref={ref}
      className={joinClasses(
        'sg-glass-panel',
        surfaceClass,
        paddingClass,
        bordered ? 'sg-glass-panel--bordered' : 'sg-glass-panel--borderless',
        elevated && 'sg-glass-panel--elevated',
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
});

export default GlassPanel;
