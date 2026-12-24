'use client';

import * as React from 'react';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { cn } from '../../utils/cn';
import { inputVariants } from '../Input/inputVariants';
import { Popover, PopoverContent, PopoverTrigger } from '../Popover';
import { NumberInput, type NumberInputProps } from './NumberInput';
import { evaluateCurrencyExpression, hasArithmeticOperator } from './currencyExpression';

export interface CurrencyInputReference {
  id: string;
  label: string;
  value: number;
  hint?: string;
}

export interface CurrencyInputLabels {
  openCalculator?: string;
  closeCalculator?: string;
  previewPrefix?: string;
  divisionByZero?: string;
  invalidExpression?: string;
  clear?: string;
  backspace?: string;
  equals?: string;
  referencesHeading?: string;
  zeroNotAllowed?: string;
}

const DEFAULT_LABELS: Required<CurrencyInputLabels> = {
  openCalculator: 'Open calculator',
  closeCalculator: 'Close calculator',
  previewPrefix: '=',
  divisionByZero: 'Cannot divide by zero',
  invalidExpression: 'Invalid expression',
  clear: 'Clear',
  backspace: 'Backspace',
  equals: 'Apply result',
  referencesHeading: 'References',
  zeroNotAllowed: 'Amount must be non-zero',
};

export interface CurrencyInputProps extends Omit<NumberInputProps, 'prefix' | 'suffix'> {
  currency?: string;
  currencyPosition?: 'prefix' | 'suffix';
  /** BCP 47 locale used to derive separators and default preview formatting. */
  locale?: string;
  /** Whether 0 is accepted as a committed value. @default true */
  allowZero?: boolean;
  /** Custom formatter for the live calculator preview and reference chips. */
  formatPreview?: (value: number) => string;
  /** Translatable UI labels (no hardcoded locale copy). */
  labels?: CurrencyInputLabels;
  /** Enables inline arithmetic parsing and a Popover keypad calculator. @default false */
  enableCalculator?: boolean;
  /** Optional quick-reference amounts shown as chips inside the calculator popover. */
  references?: readonly CurrencyInputReference[];
}

function getLocaleSeparators(locale?: string): {
  decimal: '.' | ',';
  thousand: ',' | '.' | ' ' | '';
} {
  if (!locale) return { decimal: '.', thousand: ',' };
  try {
    const parts = new Intl.NumberFormat(locale).formatToParts(1234.5);
    const dec = parts.find((p) => p.type === 'decimal')?.value;
    const grp = parts.find((p) => p.type === 'group')?.value;
    return {
      decimal: dec === ',' ? ',' : '.',
      thousand: grp === '.' ? '.' : grp === ',' ? ',' : grp === ' ' || grp === '\u00a0' ? ' ' : '',
    };
  } catch {
    return { decimal: '.', thousand: ',' };
  }
}

function roundToPrecision(value: number, precision: number): number {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
}

function clamp(value: number, min?: number, max?: number): number {
  let result = value;
  if (min !== undefined && result < min) result = min;
  if (max !== undefined && result > max) result = max;
  return result;
}

function formatPlainNumber(
  value: number | null | undefined,
  decimal: '.' | ',',
  thousand: ',' | '.' | ' ' | '',
  precision: number,
): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return '';
  const isNegative = value < 0;
  const fixed = Math.abs(value).toFixed(precision);
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = thousand ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, thousand) : intPart;
  const sign = isNegative ? '-' : '';
  return decPart !== undefined
    ? `${sign}${formattedInt}${decimal}${decPart}`
    : `${sign}${formattedInt}`;
}

function CalculatorIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('h-4 w-4', className)}
    >
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="8" x2="16" y1="6" y2="6" />
      <line x1="16" x2="16" y1="14" y2="18" />
      <path d="M16 10h.01" />
      <path d="M12 10h.01" />
      <path d="M8 10h.01" />
      <path d="M12 14h.01" />
      <path d="M8 14h.01" />
      <path d="M12 18h.01" />
      <path d="M8 18h.01" />
    </svg>
  );
}

const KEYPAD_KEYS = [
  { id: 'clear', label: 'C', value: 'CLEAR', variant: 'action' as const },
  { id: 'lparen', label: '(', value: '(', variant: 'op' as const },
  { id: 'rparen', label: ')', value: ')', variant: 'op' as const },
  { id: 'div', label: '÷', value: '÷', variant: 'op' as const },
  { id: '7', label: '7', value: '7', variant: 'digit' as const },
  { id: '8', label: '8', value: '8', variant: 'digit' as const },
  { id: '9', label: '9', value: '9', variant: 'digit' as const },
  { id: 'mul', label: '×', value: '×', variant: 'op' as const },
  { id: '4', label: '4', value: '4', variant: 'digit' as const },
  { id: '5', label: '5', value: '5', variant: 'digit' as const },
  { id: '6', label: '6', value: '6', variant: 'digit' as const },
  { id: 'sub', label: '-', value: '-', variant: 'op' as const },
  { id: '1', label: '1', value: '1', variant: 'digit' as const },
  { id: '2', label: '2', value: '2', variant: 'digit' as const },
  { id: '3', label: '3', value: '3', variant: 'digit' as const },
  { id: 'add', label: '+', value: '+', variant: 'op' as const },
  { id: 'bksp', label: '⌫', value: 'BACKSPACE', variant: 'action' as const },
  { id: '0', label: '0', value: '0', variant: 'digit' as const },
  { id: 'dec', label: '.', value: '.', variant: 'digit' as const },
  { id: 'eq', label: '=', value: 'EQUALS', variant: 'primary' as const },
];

const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  (
    {
      currency = '$',
      currencyPosition = 'prefix',
      precision = 2,
      locale,
      decimalSeparator,
      thousandSeparator,
      allowZero = true,
      formatPreview,
      labels: labelsProp,
      enableCalculator = false,
      references,
      value: valueProp,
      defaultValue = null,
      onValueChange,
      min,
      max,
      allowNegative = false,
      label,
      error,
      helperText,
      className,
      size,
      variant,
      disabled,
      id,
      onBlur,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const localeSeps = React.useMemo(() => getLocaleSeparators(locale), [locale]);
    const resolvedDecimalSeparator = decimalSeparator ?? localeSeps.decimal;
    const resolvedThousandSeparator =
      thousandSeparator !== undefined
        ? thousandSeparator
        : decimalSeparator !== undefined
          ? decimalSeparator === '.'
            ? ','
            : '.'
          : localeSeps.thousand;

    const labels = React.useMemo(() => ({ ...DEFAULT_LABELS, ...labelsProp }), [labelsProp]);

    const formatNumberPreview = React.useCallback(
      (num: number) => {
        if (formatPreview) return formatPreview(num);
        const formatted = formatPlainNumber(
          num,
          resolvedDecimalSeparator,
          resolvedThousandSeparator,
          precision,
        );
        return currencyPosition === 'prefix'
          ? `${currency}${formatted}`
          : `${formatted} ${currency}`;
      },
      [
        currency,
        currencyPosition,
        formatPreview,
        precision,
        resolvedDecimalSeparator,
        resolvedThousandSeparator,
      ],
    );

    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const previewId = `${inputId}-preview`;
    const errorId = `${inputId}-error`;

    const [controlledValue, setControlledValue] = useControllableState<number | null>({
      prop: valueProp,
      defaultProp: defaultValue ?? null,
      onChange: (next) => {
        onValueChange?.(
          next,
          formatPlainNumber(next, resolvedDecimalSeparator, resolvedThousandSeparator, precision),
        );
      },
    });

    const formattedControlled = formatPlainNumber(
      controlledValue,
      resolvedDecimalSeparator,
      resolvedThousandSeparator,
      precision,
    );

    const [draft, setDraft] = React.useState<string>(formattedControlled);
    const [isFocused, setIsFocused] = React.useState(false);
    const [calcOpen, setCalcOpen] = React.useState(false);
    const [expressionError, setExpressionError] = React.useState<string | null>(null);

    const displayedDraft = isFocused || calcOpen ? draft : formattedControlled;

    const liveResult = React.useMemo(() => {
      const trimmed = displayedDraft.trim();
      if (!trimmed) return null;
      return evaluateCurrencyExpression(trimmed);
    }, [displayedDraft]);

    const commitExpression = React.useCallback(
      (raw: string): boolean => {
        const trimmed = raw.trim();
        if (!trimmed) {
          setExpressionError(null);
          setControlledValue(null);
          setDraft('');
          return true;
        }
        const evaluated = evaluateCurrencyExpression(trimmed);
        if (!evaluated.ok) {
          setExpressionError(
            evaluated.error === 'division-by-zero'
              ? labels.divisionByZero
              : labels.invalidExpression,
          );
          return false;
        }
        let next = roundToPrecision(evaluated.value, precision);
        if (!allowNegative && next < 0) next = 0;
        next = clamp(next, min, max);
        if (!allowZero && next === 0) {
          setExpressionError(labels.zeroNotAllowed);
          return false;
        }
        setExpressionError(null);
        setControlledValue(next);
        setDraft(
          formatPlainNumber(next, resolvedDecimalSeparator, resolvedThousandSeparator, precision),
        );
        return true;
      },
      [
        allowNegative,
        allowZero,
        labels.divisionByZero,
        labels.invalidExpression,
        labels.zeroNotAllowed,
        max,
        min,
        precision,
        resolvedDecimalSeparator,
        resolvedThousandSeparator,
        setControlledValue,
      ],
    );

    if (!enableCalculator) {
      return (
        <NumberInput
          ref={ref}
          id={id}
          value={valueProp}
          defaultValue={defaultValue}
          onValueChange={onValueChange}
          precision={precision}
          min={min}
          max={max}
          allowNegative={allowNegative}
          decimalSeparator={resolvedDecimalSeparator}
          thousandSeparator={resolvedThousandSeparator}
          prefix={currencyPosition === 'prefix' ? currency : undefined}
          suffix={currencyPosition === 'suffix' ? currency : undefined}
          label={label}
          error={error}
          helperText={helperText}
          size={size}
          variant={variant}
          disabled={disabled}
          className={cn('tabular-nums', className)}
          onBlur={onBlur}
          onKeyDown={onKeyDown}
          {...props}
        />
      );
    }

    const showLivePreview = hasArithmeticOperator(displayedDraft) && liveResult !== null;
    const displayedError = error ?? expressionError;
    const resolvedVariant = displayedError ? 'error' : variant;

    const handleKeypadClick = (keyValue: string) => {
      setExpressionError(null);
      if (keyValue === 'CLEAR') {
        setDraft('');
        return;
      }
      if (keyValue === 'BACKSPACE') {
        setDraft((prev) => prev.slice(0, -1));
        return;
      }
      if (keyValue === 'EQUALS') {
        if (commitExpression(draft)) {
          setCalcOpen(false);
        }
        return;
      }
      setDraft((prev) => `${prev}${keyValue === '.' ? resolvedDecimalSeparator : keyValue}`);
    };

    const handleReferenceClick = (refItem: CurrencyInputReference) => {
      setExpressionError(null);
      const token = String(refItem.value);
      setDraft((prev) => {
        const trimmed = prev.trim();
        if (!trimmed) return token;
        const lastChar = trimmed[trimmed.length - 1];
        if (['+', '-', '*', '/', '×', '÷', '('].includes(lastChar)) {
          return `${trimmed}${token}`;
        }
        return `${trimmed} + ${token}`;
      });
    };

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-base-content">
            {label}
          </label>
        )}

        <div className="relative flex w-full items-center">
          {currencyPosition === 'prefix' && currency && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 select-none text-sm text-base-content/70"
            >
              {currency}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            type="text"
            inputMode="decimal"
            disabled={disabled}
            value={displayedDraft}
            aria-invalid={displayedError ? true : undefined}
            aria-describedby={
              [displayedError ? errorId : null, showLivePreview ? previewId : null]
                .filter(Boolean)
                .join(' ') || undefined
            }
            onChange={(event) => {
              setExpressionError(null);
              setDraft(event.target.value);
            }}
            onFocus={() => {
              setDraft(formattedControlled);
              setIsFocused(true);
            }}
            onBlur={(event) => {
              setIsFocused(false);
              if (!calcOpen) {
                commitExpression(draft);
              }
              onBlur?.(event);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                commitExpression(draft);
              }
              onKeyDown?.(event);
            }}
            className={cn(
              inputVariants({ variant: resolvedVariant, size }),
              'tabular-nums',
              currencyPosition === 'prefix' ? 'pl-8' : 'pr-16',
              currencyPosition === 'prefix' ? 'pr-10' : 'pr-16',
              className,
            )}
            {...props}
          />

          <div className="absolute right-1.5 flex items-center gap-1">
            {currencyPosition === 'suffix' && currency && (
              <span
                aria-hidden="true"
                className="pointer-events-none select-none pr-0.5 text-sm text-base-content/70"
              >
                {currency}
              </span>
            )}
            <Popover
              open={calcOpen}
              onOpenChange={(nextOpen) => {
                if (nextOpen && !isFocused) {
                  setDraft(formattedControlled);
                }
                setCalcOpen(nextOpen);
              }}
            >
              <PopoverTrigger asChild>
                <button
                  type="button"
                  disabled={disabled}
                  aria-label={calcOpen ? labels.closeCalculator : labels.openCalculator}
                  aria-expanded={calcOpen}
                  className={cn(
                    'inline-flex h-8 w-8 items-center justify-center rounded-md text-base-content/70 transition-colors',
                    'hover:bg-base-200 hover:text-base-content focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    'disabled:cursor-not-allowed disabled:opacity-50',
                  )}
                >
                  <CalculatorIcon />
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="end"
                sideOffset={6}
                className="z-[60] w-72 border border-base-300 bg-base-100 p-3 shadow-lg"
                onKeyDown={(event) => {
                  if (event.key === 'Escape') {
                    event.stopPropagation();
                    setCalcOpen(false);
                  }
                }}
              >
                <div className="mb-2.5 rounded-md border border-base-300 bg-base-200/70 px-3 py-2 text-right">
                  <div className="min-h-6 break-all font-mono text-base font-medium text-base-content tabular-nums">
                    {draft || '0'}
                  </div>
                  <div
                    aria-live="polite"
                    className={cn(
                      'min-h-5 text-xs tabular-nums',
                      liveResult && !liveResult.ok ? 'text-error' : 'text-base-content/70',
                    )}
                  >
                    {liveResult
                      ? liveResult.ok
                        ? `${labels.previewPrefix} ${formatNumberPreview(
                            roundToPrecision(liveResult.value, precision),
                          )}`
                        : liveResult.error === 'division-by-zero'
                          ? labels.divisionByZero
                          : labels.invalidExpression
                      : '\u00a0'}
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  {KEYPAD_KEYS.map((key) => (
                    <button
                      key={key.id}
                      type="button"
                      aria-label={
                        key.value === 'CLEAR'
                          ? labels.clear
                          : key.value === 'BACKSPACE'
                            ? labels.backspace
                            : key.value === 'EQUALS'
                              ? labels.equals
                              : undefined
                      }
                      onClick={() => handleKeypadClick(key.value)}
                      className={cn(
                        'inline-flex h-10 min-w-10 items-center justify-center rounded-md text-sm font-medium transition-colors tabular-nums',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                        key.variant === 'primary' &&
                          'bg-primary text-primary-content hover:bg-primary/90',
                        key.variant === 'op' && 'bg-base-200 text-base-content hover:bg-base-300',
                        key.variant === 'action' &&
                          'bg-base-200 text-base-content/80 hover:bg-base-300',
                        key.variant === 'digit' &&
                          'border border-base-300 bg-base-100 text-base-content hover:bg-base-200',
                      )}
                    >
                      {key.label}
                    </button>
                  ))}
                </div>

                {references && references.length > 0 && (
                  <div className="mt-3 border-t border-base-300 pt-2.5">
                    <div className="mb-1.5 text-xs font-medium text-base-content/70">
                      {labels.referencesHeading}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {references.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          title={item.hint}
                          onClick={() => handleReferenceClick(item)}
                          className="inline-flex items-center gap-1 rounded-full border border-base-300 bg-base-200/70 px-2.5 py-1 text-xs font-medium text-base-content transition-colors hover:bg-base-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary tabular-nums"
                        >
                          <span>{item.label}</span>
                          <span className="text-base-content/70">
                            {formatNumberPreview(item.value)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {showLivePreview && (
          <p
            id={previewId}
            aria-live="polite"
            className={cn(
              'text-xs tabular-nums',
              liveResult.ok ? 'text-base-content/70' : 'text-error',
            )}
          >
            {liveResult.ok
              ? `${labels.previewPrefix} ${formatNumberPreview(
                  roundToPrecision(liveResult.value, precision),
                )}`
              : liveResult.error === 'division-by-zero'
                ? labels.divisionByZero
                : labels.invalidExpression}
          </p>
        )}

        {displayedError && (
          <p id={errorId} role="alert" className="text-xs text-error">
            {displayedError}
          </p>
        )}

        {!displayedError && helperText && (
          <p className="text-xs text-base-content/70">{helperText}</p>
        )}
      </div>
    );
  },
);

CurrencyInput.displayName = 'CurrencyInput';

export { CurrencyInput };
