import { SectionHeader } from '../../ui';

/**
 * Consistent heading block for NaiviSense showcase sections,
 * wiring headingId for aria-labelledby landmark accessibility.
 */
function NaiviSenseSectionHeader({
  headingId,
  eyebrow,
  title,
  description,
  supporting = null,
  as = 'h2',
  alignment = 'left',
  className = '',
}) {
  return (
    <SectionHeader
      id={headingId}
      as={as}
      eyebrow={eyebrow}
      title={title}
      description={description}
      supporting={supporting}
      alignment={alignment}
      className={`mb-8 ${className}`.trim()}
    />
  );
}

export default NaiviSenseSectionHeader;
