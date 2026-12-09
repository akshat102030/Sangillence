import { forwardRef } from 'react';
import { joinClasses } from './uiClassHelpers';

const WIDTH_MAP = {
  narrow: 'sg-section__inner--narrow',
  standard: 'sg-section__inner--standard',
  wide: 'sg-section__inner--wide',
  full: 'sg-section__inner--full',
};

const SECTION_PY_MAP = {
  none: 'sg-section--py-none',
  sm: 'sg-section--py-sm',
  md: 'sg-section--py-md',
  lg: 'sg-section--py-lg',
};

/**
 * Reusable layout section container enforcing consistent max-width and
 * vertical/horizontal page spacing tokens across pages.
 */
const SectionContainer = forwardRef(function SectionContainer(
  {
    as = 'section',
    width = 'standard',
    padding = 'md',
    innerClassName = '',
    className = '',
    children,
    ...rest
  },
  ref
) {
  const Tag = as;
  const widthClass = WIDTH_MAP[width] || WIDTH_MAP.standard;
  const pyClass = SECTION_PY_MAP[padding] || SECTION_PY_MAP.md;

  return (
    <Tag
      ref={ref}
      className={joinClasses('sg-section', pyClass, className)}
      {...rest}
    >
      <div className={joinClasses('sg-section__inner', widthClass, innerClassName)}>
        {children}
      </div>
    </Tag>
  );
});

export default SectionContainer;
