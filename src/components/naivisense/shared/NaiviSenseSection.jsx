import { SectionContainer } from '../../ui';

/**
 * Reusable section wrapper for NaiviSense showcase sections.
 * Enforces predictable anchor IDs, sticky-navbar scroll offset,
 * theme-aware background separation, and consistent container width.
 */
function NaiviSenseSection({
  id,
  labelledBy,
  surface = 'default',
  width = 'standard',
  padding = 'md',
  className = '',
  children,
}) {
  const surfaceClass =
    surface === 'alt' ? 'sg-naivisense-section--alt' : '';

  return (
    <SectionContainer
      as="section"
      id={id}
      aria-labelledby={labelledBy || `${id}-heading`}
      width={width}
      padding={padding}
      className={`sg-naivisense-section ${surfaceClass} ${className}`.trim()}
    >
      {children}
    </SectionContainer>
  );
}

export default NaiviSenseSection;
