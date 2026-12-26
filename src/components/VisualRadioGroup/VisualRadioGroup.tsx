'use client';

import * as React from 'react';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { cn } from '../../utils/cn';
import { useCollapsibleSelection } from '../../hooks/useCollapsibleSelection';

export type VisualRadioGroupVariant = 'grid' | 'pills';
export type VisualRadioGroupMode = 'single' | 'multiple';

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

interface VisualRadioGroupBaseProps<T extends string = string> extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  /** Accessible visible label linked via `aria-labelledby`. */
  label: string;
  /** Options to render in the group. */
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

export interface VisualRadioGroupSingleProps<
  T extends string = string,
> extends VisualRadioGroupBaseProps<T> {
  /** Selection mode. @default 'single' */
  mode?: 'single';
  /** Allows clicking the already-selected option to clear the selection. @default false */
  allowDeselect?: false;
  /** Controlled selected value. */
  value?: T;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: T;
  /** Called when the selected option changes. */
  onChange?: (value: T) => void;
}

export interface VisualRadioGroupSingleDeselectProps<
  T extends string = string,
> extends VisualRadioGroupBaseProps<T> {
  /** Selection mode. @default 'single' */
  mode?: 'single';
  /** Allows clicking the already-selected option to clear the selection. */
  allowDeselect: true;
  /** Controlled selected value. */
  value?: T;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: T;
  /** Called when the selected option changes (or `undefined` when deselected). */
  onChange?: (value: T | undefined) => void;
}

export interface VisualRadioGroupMultipleProps<
  T extends string = string,
> extends VisualRadioGroupBaseProps<T> {
  /** Selection mode. */
  mode: 'multiple';
  allowDeselect?: never;
  /** Controlled selected values. */
  value?: readonly T[];
  /** Initial selected values for uncontrolled usage. */
  defaultValue?: readonly T[];
  /** Called when the selected options change. */
  onChange?: (value: T[]) => void;
}

export type VisualRadioGroupProps<T extends string = string> =
  | VisualRadioGroupSingleProps<T>
  | VisualRadioGroupSingleDeselectProps<T>
  | VisualRadioGroupMultipleProps<T>;

export type VisualMultiSelectGroupProps<T extends string = string> = Omit<
  VisualRadioGroupMultipleProps<T>,
  'mode'
>;

const getOptionKey = <T extends string>(opt: VisualRadioGroupOption<T>) => opt.value;

function VisualRadioGroupInner<T extends string = string>(
  props: VisualRadioGroupProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  const {
    label,
    options,
    variant = 'grid',
    gridCols = 'grid-cols-4 sm:grid-cols-5',
    maxVisible,
    fullWidth = false,
    disabled = false,
    className,
    mode = 'single',
    allowDeselect = false,
    value: valueProp,
    defaultValue,
    onChange,
    ...rest
  } = props as VisualRadioGroupBaseProps<T> & {
    mode?: VisualRadioGroupMode;
    allowDeselect?: boolean;
    value?: T | readonly T[];
    defaultValue?: T | readonly T[];
    onChange?: (value: T | T[] | undefined) => void;
  };

  const labelId = React.useId();
  const itemRefs = React.useRef<Map<string, HTMLButtonElement>>(new Map());
  const isMultiple = mode === 'multiple';

  const [singleValue, setSingleValue] = useControllableState<string>({
    prop: !isMultiple ? (valueProp as string | undefined) : undefined,
    defaultProp: !isMultiple ? ((defaultValue as string | undefined) ?? '') : '',
    onChange: (next) => {
      if (isMultiple) return;
      if (allowDeselect) {
        onChange?.(next ? (next as T) : undefined);
      } else if (next) {
        onChange?.(next as T);
      }
    },
  });

  const [multipleValue, setMultipleValue] = useControllableState<string[]>({
    prop: isMultiple ? (valueProp as string[] | undefined) : undefined,
    defaultProp: isMultiple ? [...((defaultValue as readonly string[] | undefined) ?? [])] : [],
    onChange: (next) => {
      if (!isMultiple) return;
      onChange?.(next as T[]);
    },
  });

  const selectedKeys = React.useMemo(
    () => (isMultiple ? multipleValue : singleValue ? [singleValue] : []),
    [isMultiple, multipleValue, singleValue],
  );

  const {
    visibleItems: visibleOptions,
    hiddenCount,
    isCollapsible: canCollapse,
    expanded,
    toggleExpanded,
  } = useCollapsibleSelection({
    items: options,
    selectedKeys,
    getKey: getOptionKey,
    maxVisible,
  });

  const enabledVisibleOptions = React.useMemo(
    () => visibleOptions.filter((opt) => !disabled && !opt.disabled),
    [visibleOptions, disabled],
  );

  const tabStopValue = React.useMemo(() => {
    const selectedEnabled = enabledVisibleOptions.find((opt) => opt.value === singleValue);
    if (selectedEnabled) return selectedEnabled.value;
    return enabledVisibleOptions[0]?.value;
  }, [enabledVisibleOptions, singleValue]);

  const handleSelectOption = (optionValue: T) => {
    if (isMultiple) {
      setMultipleValue((prev) => {
        const current = prev ?? [];
        return current.includes(optionValue)
          ? current.filter((v) => v !== optionValue)
          : [...current, optionValue];
      });
      return;
    }

    if (allowDeselect && singleValue === optionValue) {
      setSingleValue('');
      return;
    }

    setSingleValue(optionValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentValue: T) => {
    if (isMultiple || enabledVisibleOptions.length === 0) return;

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
      setSingleValue(nextOption.value);
      itemRefs.current.get(nextOption.value)?.focus();
    }
  };

  return (
    <div ref={ref} className={cn(fullWidth ? 'w-full' : 'inline-block', className)} {...rest}>
      <span id={labelId} className="mb-2 block text-sm font-medium text-base-content">
        {label}
      </span>

      <div
        role={isMultiple ? 'group' : 'radiogroup'}
        aria-labelledby={labelId}
        className={cn(
          variant === 'grid'
            ? cn('grid gap-2', gridCols, fullWidth && 'w-full')
            : cn('flex flex-wrap gap-2', fullWidth && 'w-full'),
        )}
      >
        {visibleOptions.map((option) => {
          const isSelected = isMultiple
            ? multipleValue.includes(option.value)
            : singleValue === option.value;
          const isDisabled = disabled || option.disabled;
          const isTabStop = isMultiple ? !isDisabled : !isDisabled && option.value === tabStopValue;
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
              role={isMultiple ? 'checkbox' : 'radio'}
              aria-checked={isSelected}
              tabIndex={isTabStop ? 0 : -1}
              disabled={isDisabled}
              onClick={() => handleSelectOption(option.value)}
              onKeyDown={(e) => handleKeyDown(e, option.value)}
              style={selectedStyle}
              className={cn(
                'cursor-pointer select-none border transition-colors [-webkit-tap-highlight-color:transparent] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                variant === 'grid'
                  ? 'flex flex-col items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-center [&_svg]:h-5 [&_svg]:w-5'
                  : "relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium [&_svg]:h-3.5 [&_svg]:w-3.5 pointer-coarse:after:content-[''] pointer-coarse:after:absolute pointer-coarse:after:left-1/2 pointer-coarse:after:top-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 pointer-coarse:after:-translate-x-1/2 pointer-coarse:after:-translate-y-1/2 pointer-coarse:after:rounded-full",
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
          onClick={toggleExpanded}
          className="relative mt-2 cursor-pointer text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 pointer-coarse:after:content-[''] pointer-coarse:after:absolute pointer-coarse:after:left-1/2 pointer-coarse:after:top-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 pointer-coarse:after:-translate-x-1/2 pointer-coarse:after:-translate-y-1/2"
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

function VisualMultiSelectGroupInner<T extends string = string>(
  props: VisualMultiSelectGroupProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  return <VisualRadioGroup<T> ref={ref} {...props} mode="multiple" />;
}

const VisualMultiSelectGroup = React.forwardRef(VisualMultiSelectGroupInner) as <
  T extends string = string,
>(
  props: VisualMultiSelectGroupProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;

(VisualMultiSelectGroup as React.ComponentType).displayName = 'VisualMultiSelectGroup';

export { VisualRadioGroup, VisualMultiSelectGroup };
