import { cva, type VariantProps } from 'class-variance-authority';

export const segmentedControlVariants = cva(
  'inline-flex items-center gap-1 rounded-btn bg-base-200 p-0.5',
  {
    variants: {
      fullWidth: {
        true: 'flex w-full',
        false: '',
      },
    },
    defaultVariants: {
      fullWidth: false,
    },
  },
);

export const segmentedControlItemVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-btn font-medium text-base-content/70 transition-colors cursor-pointer select-none',
    '[-webkit-tap-highlight-color:transparent]',
    'hover:text-base-content enabled:not-data-[state=on]:active:text-base-content',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    'data-[state=on]:bg-base-100 data-[state=on]:text-base-content data-[state=on]:shadow-xs',
    '[&_svg]:size-4 [&_svg]:shrink-0',
  ],
  {
    variants: {
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-11 px-4 text-sm',
      },
      fullWidth: {
        true: 'flex-1',
        false: '',
      },
    },
    defaultVariants: {
      size: 'md',
      fullWidth: false,
    },
  },
);

export type SegmentedControlSize = NonNullable<
  VariantProps<typeof segmentedControlItemVariants>['size']
>;
