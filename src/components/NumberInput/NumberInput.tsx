'use client';

import * as React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { inputVariants } from '../Input/inputVariants';

export interface NumberInputProps
  extends
    Omit<
      React.InputHTMLAttributes<HTMLInputElement>,
      'size' | 'value' | 'defaultValue' | 'onChange' | 'type' | 'prefix'
    >,
    Omit<VariantProps<typeof inputVariants>, 'clearable'> {
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null, rawValue: string) => void;
  decimalSeparator?: '.' | ',';
  thousandSeparator?: ',' | '.' | ' ' | '';
  precision?: number;
  min?: number;
  max?: number;
  allowNegative?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  label?: string;
  error?: string;
  helperText?: string;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function clampNumber(value: number, min?: number, max?: number): number {
  let result = value;
  if (min !== undefined && result < min) result = min;
  if (max !== undefined && result > max) result = max;
  return result;
}

function formatNumber(
  value: number | null,
  decimalSeparator: '.' | ',',
  thousandSeparator: ',' | '.' | ' ' | '',
  precision?: number,
): string {
  if (value === null || Number.isNaN(value) || !Number.isFinite(value)) return '';
  const isNegative = value < 0;
  const abs = Math.abs(value);
  const fixed = precision !== undefined ? abs.toFixed(precision) : String(abs);
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = thousandSeparator
    ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator)
    : intPart;
  const sign = isNegative ? '-' : '';
  return decPart !== undefined
    ? `${sign}${formattedInt}${decimalSeparator}${decPart}`
    : `${sign}${formattedInt}`;
}

function sanitizeInput(
  raw: string,
  decimalSeparator: '.' | ',',
  thousandSeparator: ',' | '.' | ' ' | '',
  allowNegative: boolean,
  precision?: number,
): string {
  let cleaned = raw;
  if (thousandSeparator && thousandSeparator !== decimalSeparator) {
    cleaned = cleaned.replace(new RegExp(escapeRegExp(thousandSeparator), 'g'), '');
  }

  let result = '';
  let hasDecimal = false;
  let hasSign = false;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (ch >= '0' && ch <= '9') {
      result += ch;
    } else if (ch === '-' && allowNegative && !hasSign && result.length === 0) {
      hasSign = true;
      result += ch;
    } else if (ch === decimalSeparator && precision !== 0 && !hasDecimal) {
      hasDecimal = true;
      result += ch;
    }
  }

  if (precision !== undefined && precision > 0 && hasDecimal) {
    const [intPart, decPart] = result.split(decimalSeparator);
    result = `${intPart}${decimalSeparator}${decPart.slice(0, precision)}`;
  }

  return result;
}

function parseSanitized(sanitized: string, decimalSeparator: '.' | ','): number | null {
  if (sanitized === '' || sanitized === '-' || sanitized === decimalSeparator) return null;
  if (sanitized === `-${decimalSeparator}`) return null;
  const normalized =
    decimalSeparator === '.' ? sanitized : sanitized.replace(decimalSeparator, '.');
  const parsed = Number(normalized);
  return Number.isNaN(parsed) || !Number.isFinite(parsed) ? null : parsed;
}

const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  (
    {
      className,
      variant,
      size,
      value,
      defaultValue = null,
      onValueChange,
      decimalSeparator = '.',
      thousandSeparator = '',
      precision,
      min,
      max,
      allowNegative = true,
      prefix,
      suffix,
      label,
      error,
      helperText,
      id,
      disabled,
      readOnly,
      inputMode,
      onFocus,
      onBlur,
      'aria-invalid': ariaInvalid,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const descriptionId = `${inputId}-description`;

    const hasError = !!error;
    const finalVariant = hasError ? 'error' : variant;
    const isControlled = value !== undefined;

    const [internalValue, setInternalValue] = React.useState<number | null>(defaultValue);
    const [isFocused, setIsFocused] = React.useState(false);
    const currentValue = isControlled ? value : internalValue;

    const [displayValue, setDisplayValue] = React.useState<string>(() =>
      formatNumber(currentValue ?? null, decimalSeparator, thousandSeparator, precision),
    );

    React.useEffect(() => {
      if (!isFocused) {
        setDisplayValue(
          formatNumber(currentValue ?? null, decimalSeparator, thousandSeparator, precision),
        );
      }
    }, [currentValue, decimalSeparator, thousandSeparator, precision, isFocused]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const sanitized = sanitizeInput(
        e.target.value,
        decimalSeparator,
        thousandSeparator,
        allowNegative,
        precision,
      );
      setDisplayValue(sanitized);
      const parsed = parseSanitized(sanitized, decimalSeparator);
      if (!isControlled) {
        setInternalValue(parsed);
      }
      onValueChange?.(parsed, sanitized);
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      const unformatted = formatNumber(currentValue ?? null, decimalSeparator, '', precision);
      setDisplayValue(unformatted);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      const parsed = parseSanitized(displayValue, decimalSeparator);
      if (parsed === null) {
        setDisplayValue('');
        if (currentValue !== null) {
          if (!isControlled) setInternalValue(null);
          onValueChange?.(null, '');
        }
      } else {
        const clamped = clampNumber(parsed, min, max);
        if (clamped !== currentValue) {
          if (!isControlled) setInternalValue(clamped);
          onValueChange?.(clamped, String(clamped));
        }
        setDisplayValue(formatNumber(clamped, decimalSeparator, thousandSeparator, precision));
      }
      onBlur?.(e);
    };

    const describedByParts: string[] = [];
    if (ariaDescribedBy) describedByParts.push(ariaDescribedBy);
    if (hasError) describedByParts.push(errorId);
    else if (helperText) describedByParts.push(descriptionId);
    const describedBy = describedByParts.length > 0 ? describedByParts.join(' ') : undefined;

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
              hasError ? 'text-error-focus' : 'text-base-content',
            )}
          >
            {label}
          </label>
        )}

        <div
          className={cn(
            inputVariants({ variant: finalVariant, size }),
            'items-center gap-2 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2',
            finalVariant === 'error'
              ? 'focus-within:ring-error focus-within:border-error'
              : 'focus-within:ring-primary focus-within:border-primary',
            disabled && 'cursor-not-allowed opacity-50',
            className,
          )}
        >
          {prefix !== undefined && prefix !== null && (
            <span className="shrink-0 select-none text-base-content/60" aria-hidden="true">
              {prefix}
            </span>
          )}

          <input
            {...props}
            id={inputId}
            ref={ref}
            type="text"
            inputMode={inputMode ?? (precision === 0 ? 'numeric' : 'decimal')}
            disabled={disabled}
            readOnly={readOnly}
            value={displayValue}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            aria-invalid={hasError || ariaInvalid || undefined}
            aria-describedby={describedBy}
            className="w-full min-w-0 bg-transparent text-base tabular-nums outline-none placeholder:text-base-content/50 disabled:cursor-not-allowed [-webkit-tap-highlight-color:transparent]"
          />

          {suffix !== undefined && suffix !== null && (
            <span className="shrink-0 select-none text-base-content/60" aria-hidden="true">
              {suffix}
            </span>
          )}
        </div>

        {hasError ? (
          <p id={errorId} className="text-xs text-error-focus font-medium">
            {error}
          </p>
        ) : helperText ? (
          <p id={descriptionId} className="text-xs text-base-content/65">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  },
);

NumberInput.displayName = 'NumberInput';

export { NumberInput };
