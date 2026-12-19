import { cva } from 'class-variance-authority';

export const iconBadgeVariants = cva('inline-flex shrink-0 items-center justify-center', {
  variants: {
    variant: {
      soft: '',
      solid: '',
    },
    tone: {
      primary: '',
      secondary: '',
      accent: '',
      neutral: '',
      info: '',
      success: '',
      warning: '',
      error: '',
    },
    size: {
      sm: 'size-8 [&_svg]:size-4',
      md: 'size-10 [&_svg]:size-5',
      lg: 'size-12 [&_svg]:size-6',
    },
    shape: {
      rounded: 'rounded-btn',
      circle: 'rounded-full',
    },
  },
  compoundVariants: [
    // Solid variants
    { variant: 'solid', tone: 'primary', class: 'bg-primary text-primary-content' },
    { variant: 'solid', tone: 'secondary', class: 'bg-secondary text-secondary-content' },
    { variant: 'solid', tone: 'accent', class: 'bg-accent text-accent-content' },
    { variant: 'solid', tone: 'neutral', class: 'bg-neutral text-neutral-content' },
    { variant: 'solid', tone: 'info', class: 'bg-info text-info-content' },
    { variant: 'solid', tone: 'success', class: 'bg-success text-success-content' },
    { variant: 'solid', tone: 'warning', class: 'bg-warning text-warning-content' },
    { variant: 'solid', tone: 'error', class: 'bg-error text-error-content' },
    // Soft variants
    { variant: 'soft', tone: 'primary', class: 'bg-primary/15 text-primary' },
    { variant: 'soft', tone: 'secondary', class: 'bg-secondary/15 text-secondary' },
    { variant: 'soft', tone: 'accent', class: 'bg-accent/15 text-accent' },
    { variant: 'soft', tone: 'neutral', class: 'bg-base-200 text-base-content' },
    { variant: 'soft', tone: 'info', class: 'bg-info/15 text-info' },
    { variant: 'soft', tone: 'success', class: 'bg-success/15 text-success' },
    { variant: 'soft', tone: 'warning', class: 'bg-warning/15 text-warning' },
    { variant: 'soft', tone: 'error', class: 'bg-error/15 text-error-focus' },
  ],
  defaultVariants: {
    variant: 'soft',
    tone: 'primary',
    size: 'md',
    shape: 'rounded',
  },
});
