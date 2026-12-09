export const GLASS_SURFACE_MAP = {
  subtle: 'sg-glass--subtle',
  standard: 'sg-glass--standard',
  elevated: 'sg-glass--elevated',
  strong: 'sg-glass--strong',
};

export const PADDING_MAP = {
  none: 'sg-pad--none',
  sm: 'sg-pad--sm',
  md: 'sg-pad--md',
  lg: 'sg-pad--lg',
  xl: 'sg-pad--xl',
};

export function joinClasses(...parts) {
  return parts.filter(Boolean).join(' ');
}
