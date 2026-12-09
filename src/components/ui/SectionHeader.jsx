import { forwardRef } from 'react';
import { joinClasses } from './uiClassHelpers';

const ALIGNMENT_MAP = {
  left: 'sg-section-header--left',
  center: 'sg-section-header--center',
  right: 'sg-section-header--right',
};

const HEADING_LEVELS = {
  h1: 'sg-section-header__title--h1',
  h2: 'sg-section-header__title--h2',
  h3: 'sg-section-header__title--h3',
  h4: 'sg-section-header__title--h4',
};

/**
 * Reusable section heading block with optional eyebrow, title, description,
 * supporting content, alignment, and configurable semantic heading level.
 */
const SectionHeader = forwardRef(function SectionHeader(
  {
    eyebrow = '',
    title,
    description = '',
    supporting = null,
    alignment = 'left',
    as = 'h2',
    className = '',
    ...rest
  },
  ref
) {
  const HeadingTag = HEADING_LEVELS[as] ? as : 'h2';
  const alignClass = ALIGNMENT_MAP[alignment] || ALIGNMENT_MAP.left;
  const headingClass = HEADING_LEVELS[HeadingTag];

  return (
    <header
      ref={ref}
      className={joinClasses('sg-section-header', alignClass, className)}
      {...rest}
    >
      {eyebrow && <span className="sg-section-header__eyebrow">{eyebrow}</span>}
      {title && (
        <HeadingTag className={joinClasses('sg-section-header__title', headingClass)}>
          {title}
        </HeadingTag>
      )}
      {description && (
        <p className="sg-section-header__description">{description}</p>
      )}
      {supporting && (
        <div className="sg-section-header__supporting">{supporting}</div>
      )}
    </header>
  );
});

export default SectionHeader;
