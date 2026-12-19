import { cva } from 'class-variance-authority';

export const cardVariants = cva('group/card rounded-box text-base-content', {
  variants: {
    variant: {
      default: 'border border-base-300 bg-base-100 shadow-sm',
      subtle: 'border border-base-300 bg-base-200',
      outline: 'border border-base-300 bg-transparent',
      ghost: 'border border-transparent bg-transparent',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});
