'use client';

import * as React from 'react';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { cn } from '../../utils/cn';

export interface IconPickerOption {
  value: string;
  label: string;
  icon: React.ReactNode;
  disabled?: boolean;
}

const columnClasses = {
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  8: 'grid-cols-8',
} as const;

export type IconPickerColumns = keyof typeof columnClasses;

export interface IconPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Library-agnostic list of icon options to render. */
  icons: readonly IconPickerOption[];
  /** Controlled selected icon value. */
  value?: string;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: string;
  /** Called when an icon option is selected. */
  onValueChange?: (value: string) => void;
  /** Number of grid columns. When omitted with `fullWidth`, icons auto-fit evenly without orphan cells. */
  columns?: IconPickerColumns;
  /** Stretches the grid and each icon button to fill the available container width. @default false */
  fullWidth?: boolean;
  /** Enables internal vertical scrolling (`max-h-60 overflow-y-auto`). @default false */
  scrollable?: boolean;
  /** Accessible name for the icon group. @default 'Icon' */
  'aria-label'?: string;
  /** Disables all icon options. @default false */
  disabled?: boolean;
}

/**
 * Accessible library-agnostic icon selector grid with 44px touch targets
 * and `aria-pressed` state.
 */
const IconPicker = React.forwardRef<HTMLDivElement, IconPickerProps>(
  (
    {
      icons,
      value: valueProp,
      defaultValue,
      onValueChange,
      columns,
      fullWidth = false,
      scrollable = false,
      'aria-label': ariaLabel = 'Icon',
      disabled = false,
      className,
      ...props
    },
    ref,
  ) => {
    const [value, setValue] = useControllableState<string>({
      prop: valueProp,
      defaultProp: defaultValue ?? '',
      onChange: onValueChange,
    });

    return (
      <div
        ref={ref}
        role="group"
        aria-label={ariaLabel}
        className={cn(
          fullWidth
            ? cn(
                'grid w-full gap-2',
                columns
                  ? columnClasses[columns]
                  : 'grid-cols-[repeat(auto-fit,minmax(2.75rem,1fr))]',
              )
            : cn('inline-grid gap-2', columnClasses[columns ?? 4]),
          scrollable && 'max-h-60 overflow-y-auto pr-1',
          className,
        )}
        {...props}
      >
        {icons.map((item) => {
          const isSelected = value === item.value;
          const isDisabled = disabled || item.disabled;

          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={isSelected}
              aria-label={item.label}
              disabled={isDisabled}
              onClick={() => setValue(item.value)}
              className={cn(
                'inline-flex h-11 shrink-0 cursor-pointer select-none items-center justify-center rounded-md border transition-colors [-webkit-tap-highlight-color:transparent] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:h-5 [&_svg]:w-5',
                fullWidth ? 'w-full' : 'w-11',
                isSelected
                  ? 'border-primary bg-primary/15 text-primary'
                  : 'border-base-300 bg-base-100 text-base-content hover:bg-base-200 enabled:active:bg-base-200',
              )}
            >
              <span aria-hidden="true" className="inline-flex items-center justify-center">
                {item.icon}
              </span>
            </button>
          );
        })}
      </div>
    );
  },
);
IconPicker.displayName = 'IconPicker';

export { IconPicker };
