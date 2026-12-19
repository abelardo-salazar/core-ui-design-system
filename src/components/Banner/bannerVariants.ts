import { cva } from 'class-variance-authority';

export const bannerVariants = cva(
  'relative flex w-full items-center gap-3 border-b px-4 py-3 text-sm text-base-content',
  {
    variants: {
      variant: {
        info: 'border-info/30 bg-info/10',
        success: 'border-success/30 bg-success/10',
        warning: 'border-warning/30 bg-warning/10',
        error: 'border-error/30 bg-error/10',
        neutral: 'border-base-300 bg-base-200',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  },
);

export const bannerIconVariants = cva('size-5 shrink-0', {
  variants: {
    variant: {
      info: 'text-info',
      success: 'text-success',
      warning: 'text-warning',
      error: 'text-error',
      neutral: 'text-base-content/70',
    },
  },
  defaultVariants: {
    variant: 'info',
  },
});
