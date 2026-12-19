import { cva } from 'class-variance-authority';

export const statCardVariants = cva(
  'rounded-box border border-base-300 bg-base-100 text-base-content shadow-sm',
  {
    variants: {
      size: {
        sm: 'p-4',
        md: 'p-6',
      },
      interactive: {
        true: 'block cursor-pointer transition-colors [-webkit-tap-highlight-color:transparent] hover:bg-base-200 active:bg-base-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
        false: '',
      },
    },
    defaultVariants: {
      size: 'md',
      interactive: false,
    },
  },
);

export const statCardDeltaVariants = cva('text-xs font-medium', {
  variants: {
    tone: {
      positive: 'text-secondary',
      negative: 'text-error-focus',
      neutral: 'text-base-content/65',
    },
  },
  defaultVariants: {
    tone: 'neutral',
  },
});
