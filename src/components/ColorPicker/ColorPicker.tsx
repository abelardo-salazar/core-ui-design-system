'use client';

import * as React from 'react';
import { CheckIcon } from '@radix-ui/react-icons';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { cn } from '../../utils/cn';

export interface ColorPickerOption {
  value: string;
  label: string;
  /** Semantic Tailwind classes for background and check icon contrast. */
  swatchClassName: string;
  disabled?: boolean;
}

export const DEFAULT_COLOR_SWATCHES: readonly ColorPickerOption[] = [
  { value: 'primary', label: 'Primary', swatchClassName: 'bg-primary text-primary-content' },
  {
    value: 'secondary',
    label: 'Secondary',
    swatchClassName: 'bg-secondary text-secondary-content',
  },
  { value: 'accent', label: 'Accent', swatchClassName: 'bg-accent text-accent-content' },
  { value: 'info', label: 'Info', swatchClassName: 'bg-info text-info-content' },
  { value: 'success', label: 'Success', swatchClassName: 'bg-success text-success-content' },
  { value: 'warning', label: 'Warning', swatchClassName: 'bg-warning text-warning-content' },
  { value: 'error', label: 'Error', swatchClassName: 'bg-error text-error-content' },
  { value: 'neutral', label: 'Neutral', swatchClassName: 'bg-neutral text-neutral-content' },
];

const columnClasses = {
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  8: 'grid-cols-8',
} as const;

export type ColorPickerColumns = keyof typeof columnClasses;

export interface ColorPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Swatch options to display. Defaults to the 8 semantic DS tokens. */
  colors?: readonly ColorPickerOption[];
  /** Controlled selected color value. */
  value?: string;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: string;
  /** Called when a color swatch is selected. */
  onValueChange?: (value: string) => void;
  /** Number of grid columns. When omitted with `fullWidth`, swatches auto-fit evenly. */
  columns?: ColorPickerColumns;
  /** Distributes swatches evenly across the full container width using a grid. @default false */
  fullWidth?: boolean;
  /** Enables internal vertical scrolling (`max-h-60 overflow-y-auto`). @default false */
  scrollable?: boolean;
  /** Accessible name for the color group. @default 'Color' */
  'aria-label'?: string;
  /** Disables all swatches. @default false */
  disabled?: boolean;
}

/**
 * Accessible semantic color swatch selector with 44px touch targets
 * and `aria-pressed` state.
 */
const ColorPicker = React.forwardRef<HTMLDivElement, ColorPickerProps>(
  (
    {
      colors = DEFAULT_COLOR_SWATCHES,
      value: valueProp,
      defaultValue,
      onValueChange,
      columns,
      fullWidth = false,
      scrollable = false,
      'aria-label': ariaLabel = 'Color',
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
                'grid w-full justify-items-center gap-2',
                columns
                  ? columnClasses[columns]
                  : 'grid-cols-[repeat(auto-fit,minmax(2.75rem,1fr))]',
              )
            : columns
              ? cn('inline-grid justify-items-center gap-2', columnClasses[columns])
              : 'flex flex-wrap gap-2',
          scrollable && 'max-h-60 overflow-y-auto pr-1',
          className,
        )}
        {...props}
      >
        {colors.map((option) => {
          const isSelected = value === option.value;
          const isDisabled = disabled || option.disabled;

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              aria-label={option.label}
              disabled={isDisabled}
              onClick={() => setValue(option.value)}
              className={cn(
                'inline-flex h-11 w-11 shrink-0 cursor-pointer select-none items-center justify-center rounded-full border-2 transition-transform [-webkit-tap-highlight-color:transparent] enabled:hover:scale-105 enabled:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                option.swatchClassName,
                isSelected ? 'border-base-content shadow-sm' : 'border-transparent',
              )}
            >
              {isSelected && <CheckIcon aria-hidden="true" className="h-5 w-5" />}
            </button>
          );
        })}
      </div>
    );
  },
);
ColorPicker.displayName = 'ColorPicker';

export { ColorPicker };
