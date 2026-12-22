'use client';

import * as React from 'react';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { cn } from '../../utils/cn';

/**
 * Formats a Date into a local `YYYY-MM-DD` string without UTC shifting.
 */
export function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export interface QuickDatePreset {
  /** Unique identifier for the preset option. */
  id: string;
  /** Short visible label for the pill button. */
  label: string;
  /** Date value in `YYYY-MM-DD` format, or a function that computes it dynamically. */
  value: string | (() => string);
  /** Disables this individual preset pill. */
  disabled?: boolean;
}

export const DEFAULT_QUICK_DATE_PRESETS: readonly QuickDatePreset[] = [
  {
    id: 'today',
    label: 'Hoy',
    value: () => formatLocalDate(new Date()),
  },
  {
    id: 'yesterday',
    label: 'Ayer',
    value: () => {
      const date = new Date();
      date.setDate(date.getDate() - 1);
      return formatLocalDate(date);
    },
  },
];

const OTHER_OPTION_ID = '__other__';

export interface QuickDateInputProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  /** Accessible visible label linked to the radiogroup and date input via `aria-labelledby`. */
  label?: string;
  /** Controlled date value in `YYYY-MM-DD` format. */
  value?: string;
  /** Initial date value for uncontrolled usage in `YYYY-MM-DD` format. */
  defaultValue?: string;
  /** Called whenever the selected date changes (via preset or native date input). */
  onChange?: (value: string) => void;
  /** Preset pill options. Defaults to "Hoy" and "Ayer". */
  presets?: readonly QuickDatePreset[];
  /** Label for the pill that reveals the native date input. @default 'Otra...' */
  otherLabel?: string;
  /** Accessible label for the native `<input type="date">` when no visible `label` is provided. @default 'Seleccionar fecha' */
  dateInputLabel?: string;
  /** Minimum selectable date (`YYYY-MM-DD`) passed to the native date input. */
  min?: string;
  /** Maximum selectable date (`YYYY-MM-DD`) passed to the native date input. */
  max?: string;
  /** Form field name. Renders a hidden input when the native date input is collapsed. */
  name?: string;
  /** Disables all preset pills and the native date input. @default false */
  disabled?: boolean;
  /** Marks the native date input as required. */
  required?: boolean;
  /** Error message. Marks the control as invalid and takes precedence over `helperText`. */
  error?: string;
  /** Optional helper text shown below the control. */
  helperText?: string;
  /** Stretches the control to fill the container width. @default false */
  fullWidth?: boolean;
}

const QuickDateInput = React.forwardRef<HTMLDivElement, QuickDateInputProps>(
  (
    {
      label,
      value: valueProp,
      defaultValue,
      onChange,
      presets = DEFAULT_QUICK_DATE_PRESETS,
      otherLabel = 'Otra...',
      dateInputLabel = 'Seleccionar fecha',
      min,
      max,
      name,
      disabled = false,
      required,
      error,
      helperText,
      fullWidth = false,
      className,
      ...props
    },
    ref,
  ) => {
    const labelId = React.useId();
    const errorId = `${labelId}-error`;
    const descriptionId = `${labelId}-description`;
    const itemRefs = React.useRef<Map<string, HTMLButtonElement>>(new Map());
    const dateInputRef = React.useRef<HTMLInputElement>(null);
    const shouldFocusDateInputRef = React.useRef(false);

    const [value, setValue] = useControllableState<string>({
      prop: valueProp,
      defaultProp: defaultValue ?? '',
      onChange: (next) => {
        onChange?.(next);
      },
    });

    const [isOtherSelected, setIsOtherSelected] = React.useState(false);

    const resolvedPresets = React.useMemo(
      () =>
        presets.map((preset) => ({
          ...preset,
          resolvedValue: typeof preset.value === 'function' ? preset.value() : preset.value,
        })),
      [presets],
    );

    const matchingPreset = React.useMemo(
      () => (value ? resolvedPresets.find((preset) => preset.resolvedValue === value) : undefined),
      [resolvedPresets, value],
    );

    const showDateInput = isOtherSelected || (Boolean(value) && !matchingPreset);
    const activeId = showDateInput ? OTHER_OPTION_ID : matchingPreset?.id;
    const hasError = Boolean(error);
    const describedBy = hasError ? errorId : helperText ? descriptionId : undefined;

    React.useEffect(() => {
      if (showDateInput && shouldFocusDateInputRef.current) {
        shouldFocusDateInputRef.current = false;
        dateInputRef.current?.focus();
      }
    }, [showDateInput]);

    const radioItems = React.useMemo(
      () => [
        ...resolvedPresets.map((preset) => ({
          id: preset.id,
          label: preset.label,
          disabled: disabled || Boolean(preset.disabled),
          isOther: false as const,
          resolvedValue: preset.resolvedValue,
        })),
        {
          id: OTHER_OPTION_ID,
          label: otherLabel,
          disabled,
          isOther: true as const,
          resolvedValue: '',
        },
      ],
      [resolvedPresets, otherLabel, disabled],
    );

    const enabledItems = React.useMemo(
      () => radioItems.filter((item) => !item.disabled),
      [radioItems],
    );

    const tabStopId = React.useMemo(() => {
      const selectedEnabled = enabledItems.find((item) => item.id === activeId);
      if (selectedEnabled) return selectedEnabled.id;
      return enabledItems[0]?.id;
    }, [enabledItems, activeId]);

    const selectItem = (item: (typeof radioItems)[number], focusDateOnOther: boolean) => {
      if (item.disabled) return;
      if (item.isOther) {
        if (focusDateOnOther) {
          shouldFocusDateInputRef.current = true;
        }
        setIsOtherSelected(true);
      } else {
        setIsOtherSelected(false);
        setValue(item.resolvedValue);
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentId: string) => {
      if (enabledItems.length === 0) return;

      const currentIndex = enabledItems.findIndex((item) => item.id === currentId);
      if (currentIndex === -1) return;

      let nextIndex = -1;

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          nextIndex = (currentIndex + 1) % enabledItems.length;
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          nextIndex = (currentIndex - 1 + enabledItems.length) % enabledItems.length;
          break;
        case 'Home':
          nextIndex = 0;
          break;
        case 'End':
          nextIndex = enabledItems.length - 1;
          break;
        default:
          return;
      }

      e.preventDefault();
      const nextItem = enabledItems[nextIndex];
      if (nextItem) {
        selectItem(nextItem, false);
        itemRefs.current.get(nextItem.id)?.focus();
      }
    };

    return (
      <div ref={ref} className={cn(fullWidth ? 'w-full' : 'inline-block', className)} {...props}>
        {label && (
          <span
            id={labelId}
            className={cn(
              'mb-2 block text-sm font-medium leading-none',
              hasError ? 'text-error-focus' : 'text-base-content',
            )}
          >
            {label}
          </span>
        )}

        <div
          role="radiogroup"
          aria-labelledby={label ? labelId : undefined}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={cn('flex flex-wrap gap-2', fullWidth && 'w-full')}
        >
          {radioItems.map((item) => {
            const isSelected = activeId === item.id;
            const isTabStop = !item.disabled && item.id === tabStopId;

            return (
              <button
                key={item.id}
                ref={(el) => {
                  if (el) {
                    itemRefs.current.set(item.id, el);
                  } else {
                    itemRefs.current.delete(item.id);
                  }
                }}
                type="button"
                role="radio"
                aria-checked={isSelected}
                tabIndex={isTabStop ? 0 : -1}
                disabled={item.disabled}
                onClick={() => selectItem(item, true)}
                onKeyDown={(e) => handleKeyDown(e, item.id)}
                className={cn(
                  'inline-flex cursor-pointer select-none items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors [-webkit-tap-highlight-color:transparent] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                  isSelected
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-base-300 bg-base-100 text-base-content hover:bg-base-200',
                )}
              >
                <span className="max-w-full truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {showDateInput ? (
          <input
            ref={dateInputRef}
            type="date"
            name={name}
            value={value}
            min={min}
            max={max}
            disabled={disabled}
            required={required}
            aria-labelledby={label ? labelId : undefined}
            aria-label={label ? undefined : dateInputLabel}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
            onChange={(e) => setValue(e.target.value)}
            className={cn(
              'mt-2 flex h-10 rounded-md border border-base-300 bg-base-100 px-3 py-2 text-sm text-base-content transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-error aria-[invalid=true]:focus-visible:ring-error',
              fullWidth ? 'w-full' : 'w-auto min-w-44',
            )}
          />
        ) : name ? (
          <input type="hidden" name={name} value={value} />
        ) : null}

        {hasError ? (
          <p id={errorId} className="mt-1.5 text-xs font-medium text-error-focus">
            {error}
          </p>
        ) : helperText ? (
          <p id={descriptionId} className="mt-1.5 text-xs text-base-content/65">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  },
);

QuickDateInput.displayName = 'QuickDateInput';

export { QuickDateInput };
