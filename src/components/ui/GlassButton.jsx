import { forwardRef } from 'react';
import { joinClasses } from './uiClassHelpers';

const BUTTON_VARIANTS = {
  primary: 'sg-btn--primary',
  secondary: 'sg-btn--secondary',
  outline: 'sg-btn--outline',
  ghost: 'sg-btn--ghost',
};

const BUTTON_SIZES = {
  small: 'sg-btn--small',
  medium: 'sg-btn--medium',
  large: 'sg-btn--large',
};

/**
 * Reusable semantic button component consuming Sangillence design tokens.
 * Defaults to type="button" to prevent accidental form submissions.
 */
const GlassButton = forwardRef(function GlassButton(
  {
    variant = 'primary',
    size = 'medium',
    type = 'button',
    disabled = false,
    fullWidth = false,
    leftIcon = null,
    rightIcon = null,
    className = '',
    children,
    ...rest
  },
  ref
) {
  const variantClass = BUTTON_VARIANTS[variant] || BUTTON_VARIANTS.primary;
  const sizeClass = BUTTON_SIZES[size] || BUTTON_SIZES.medium;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={joinClasses(
        'sg-btn',
        variantClass,
        sizeClass,
        fullWidth && 'sg-btn--full',
        className
      )}
      {...rest}
    >
      {leftIcon && (
        <span className="sg-btn__icon" aria-hidden="true">
          {leftIcon}
        </span>
      )}
      <span>{children}</span>
      {rightIcon && (
        <span className="sg-btn__icon" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </button>
  );
});

export default GlassButton;
