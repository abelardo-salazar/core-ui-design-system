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
    'hover:text-base-content enabled:not-data-[state=checked]:active:text-base-content',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:size-4 [&_svg]:shrink-0',
  ],
  {
    variants: {
      size: {
        sm: 'min-h-11 sm:min-h-0 sm:h-8 px-3 text-xs',
        md: 'min-h-11 h-11 px-4 text-sm',
      },
      tone: {
        default:
          'data-[state=checked]:bg-base-100 data-[state=checked]:text-base-content data-[state=checked]:shadow-xs',
        primary:
          'data-[state=checked]:bg-primary data-[state=checked]:text-primary-content data-[state=checked]:shadow-xs',
        success:
          'data-[state=checked]:bg-success data-[state=checked]:text-success-content data-[state=checked]:shadow-xs',
        error:
          'data-[state=checked]:bg-error data-[state=checked]:text-error-content data-[state=checked]:shadow-xs',
      },
      fullWidth: {
        true: 'flex-1',
        false: '',
      },
    },
    defaultVariants: {
      size: 'md',
      tone: 'default',
      fullWidth: false,
    },
  },
);

export type SegmentedControlSize = NonNullable<
  VariantProps<typeof segmentedControlItemVariants>['size']
>;

export type SegmentedControlTone = NonNullable<
  VariantProps<typeof segmentedControlItemVariants>['tone']
>;
