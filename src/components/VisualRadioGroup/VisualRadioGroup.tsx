'use client';

import * as React from 'react';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { cn } from '../../utils/cn';

export type VisualRadioGroupVariant = 'grid' | 'pills';

export interface VisualRadioGroupOption<T extends string = string> {
  /** Unique value for the option. */
  value: T;
  /** Short visible label for the option. */
  label: string;
  /** Optional icon rendered inside the option. */
  icon?: React.ReactNode;
  /** Optional CSS color string used for tinting the option when selected (and dot indicator). */
  color?: string;
  /** Disables this individual option. */
  disabled?: boolean;
}

export interface VisualRadioGroupProps<T extends string = string> extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  /** Accessible visible label linked via `aria-labelledby`. */
  label: string;
  /** Controlled selected value. */
  value?: T;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: T;
  /** Called when the selected option changes. */
  onChange?: (value: T) => void;
  /** Options to render in the radio group. */
  options: readonly VisualRadioGroupOption<T>[];
  /** Visual layout variant. @default 'grid' */
  variant?: VisualRadioGroupVariant;
  /** Tailwind grid column classes for the `grid` variant. @default 'grid-cols-4 sm:grid-cols-5' */
  gridCols?: string;
  /** Maximum number of visible options before collapsing with a "Ver más (+N)" toggle. */
  maxVisible?: number;
  /** Stretches the group to fill the container width. @default false */
  fullWidth?: boolean;
  /** Disables all options in the group. @default false */
  disabled?: boolean;
}

function VisualRadioGroupInner<T extends string = string>(
  {
    label,
    value: valueProp,
    defaultValue,
    onChange,
    options,
    variant = 'grid',
    gridCols = 'grid-cols-4 sm:grid-cols-5',
    maxVisible,
    fullWidth = false,
    disabled = false,
    className,
    ...props
  }: VisualRadioGroupProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  const labelId = React.useId();
  const [expanded, setExpanded] = React.useState(false);
  const itemRefs = React.useRef<Map<string, HTMLButtonElement>>(new Map());

  const [value, setValue] = useControllableState<string>({
    prop: valueProp,
    defaultProp: defaultValue ?? '',
    onChange: (next) => {
      if (next) onChange?.(next as T);
    },
  });

  const canCollapse = maxVisible !== undefined && maxVisible > 0 && options.length > maxVisible;

  const visibleOptions = React.useMemo(() => {
    if (!canCollapse || expanded) return options;

    const sliced = options.slice(0, maxVisible);
    const selectedIndex = value ? options.findIndex((opt) => opt.value === value) : -1;

    if (selectedIndex >= maxVisible) {
      const selectedOption = options[selectedIndex];
      return [...sliced.slice(0, maxVisible - 1), selectedOption];
    }

    return sliced;
  }, [canCollapse, expanded, maxVisible, options, value]);

  const hiddenCount = options.length - visibleOptions.length;

  const enabledVisibleOptions = React.useMemo(
    () => visibleOptions.filter((opt) => !disabled && !opt.disabled),
    [visibleOptions, disabled],
  );

  const tabStopValue = React.useMemo(() => {
    const selectedEnabled = enabledVisibleOptions.find((opt) => opt.value === value);
    if (selectedEnabled) return selectedEnabled.value;
    return enabledVisibleOptions[0]?.value;
  }, [enabledVisibleOptions, value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentValue: T) => {
    if (enabledVisibleOptions.length === 0) return;

    const currentIndex = enabledVisibleOptions.findIndex((opt) => opt.value === currentValue);
    if (currentIndex === -1) return;

    let nextIndex = -1;

    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = (currentIndex + 1) % enabledVisibleOptions.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex =
          (currentIndex - 1 + enabledVisibleOptions.length) % enabledVisibleOptions.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = enabledVisibleOptions.length - 1;
        break;
      default:
        return;
    }

    e.preventDefault();
    const nextOption = enabledVisibleOptions[nextIndex];
    if (nextOption) {
      setValue(nextOption.value);
      itemRefs.current.get(nextOption.value)?.focus();
    }
  };

  return (
    <div ref={ref} className={cn(fullWidth ? 'w-full' : 'inline-block', className)} {...props}>
      <span id={labelId} className="mb-2 block text-sm font-medium text-base-content">
        {label}
      </span>

      <div
        role="radiogroup"
        aria-labelledby={labelId}
        className={cn(
          variant === 'grid'
            ? cn('grid gap-2', gridCols, fullWidth && 'w-full')
            : cn('flex flex-wrap gap-2', fullWidth && 'w-full'),
        )}
      >
        {visibleOptions.map((option) => {
          const isSelected = value === option.value;
          const isDisabled = disabled || option.disabled;
          const isTabStop = !isDisabled && option.value === tabStopValue;
          const hasCustomColor = Boolean(option.color);

          const selectedStyle =
            isSelected && hasCustomColor
              ? {
                  borderColor: option.color,
                  backgroundColor: `color-mix(in srgb, ${option.color} 15%, transparent)`,
                }
              : undefined;

          return (
            <button
              key={option.value}
              ref={(el) => {
                if (el) {
                  itemRefs.current.set(option.value, el);
                } else {
                  itemRefs.current.delete(option.value);
                }
              }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              tabIndex={isTabStop ? 0 : -1}
              disabled={isDisabled}
              onClick={() => setValue(option.value)}
              onKeyDown={(e) => handleKeyDown(e, option.value)}
              style={selectedStyle}
              className={cn(
                'cursor-pointer select-none border transition-colors [-webkit-tap-highlight-color:transparent] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                variant === 'grid'
                  ? 'flex flex-col items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-center [&_svg]:h-5 [&_svg]:w-5'
                  : 'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium [&_svg]:h-3.5 [&_svg]:w-3.5',
                isSelected
                  ? hasCustomColor
                    ? 'text-base-content'
                    : 'border-primary bg-primary/10 text-primary'
                  : 'border-base-300 bg-base-100 text-base-content hover:bg-base-200',
              )}
            >
              {option.icon !== undefined && option.icon !== null ? (
                <span
                  aria-hidden="true"
                  className="inline-flex shrink-0 items-center justify-center"
                  style={isSelected && hasCustomColor ? { color: option.color } : undefined}
                >
                  {option.icon}
                </span>
              ) : option.color ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    'shrink-0 rounded-full',
                    variant === 'grid' ? 'h-4 w-4' : 'h-2.5 w-2.5',
                  )}
                  style={{ backgroundColor: option.color }}
                />
              ) : null}
              <span
                className={cn(
                  'max-w-full truncate',
                  variant === 'grid' && 'text-xs font-medium leading-tight',
                )}
              >
                {option.label}
              </span>
            </button>
          );
        })}
      </div>

      {canCollapse && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-2 cursor-pointer text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          {expanded ? 'Ver menos' : `Ver más (+${hiddenCount})`}
        </button>
      )}
    </div>
  );
}

const VisualRadioGroup = React.forwardRef(VisualRadioGroupInner) as <T extends string = string>(
  props: VisualRadioGroupProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;

(VisualRadioGroup as React.ComponentType).displayName = 'VisualRadioGroup';

export { VisualRadioGroup };
