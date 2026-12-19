'use client';

import * as React from 'react';
import { MagnifyingGlassIcon } from '@radix-ui/react-icons';
import { Input, type InputBaseProps } from '../Input';

export interface SearchBarProps extends Omit<InputBaseProps, 'type' | 'startIcon'> {
  /** Shows a clear button while the field has a value. @default true */
  clearable?: boolean;
  /** Accessible label for the clear button. @default 'Clear search' */
  clearLabel?: string;
  /** Called after clearing the field. */
  onClear?: () => void;
  /** Delay in milliseconds before invoking `onSearch` after typing. @default 0 */
  debounceMs?: number;
  /** Called immediately on every input change with the raw string value. */
  onValueChange?: (value: string) => void;
  /** Called with the search query (debounced when `debounceMs > 0`, immediate on Enter or clear). */
  onSearch?: (value: string) => void;
  /** Displays a loading spinner instead of the search icon and sets `aria-busy`. @default false */
  loading?: boolean;
}

const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  (
    {
      clearable = true,
      clearLabel = 'Clear search',
      onClear,
      debounceMs = 0,
      onValueChange,
      onSearch,
      onChange,
      onKeyDown,
      loading = false,
      ...props
    },
    ref,
  ) => {
    const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    const cancelTimer = React.useCallback(() => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    }, []);

    React.useEffect(() => cancelTimer, [cancelTimer]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const nextValue = event.target.value;
      onChange?.(event);
      onValueChange?.(nextValue);

      if (onSearch) {
        cancelTimer();
        if (debounceMs > 0) {
          timerRef.current = setTimeout(() => {
            timerRef.current = null;
            onSearch(nextValue);
          }, debounceMs);
        } else {
          onSearch(nextValue);
        }
      }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event);
      if (event.key === 'Enter' && onSearch) {
        cancelTimer();
        onSearch(event.currentTarget.value);
      }
    };

    const handleClear = () => {
      cancelTimer();
      if (debounceMs > 0) {
        onSearch?.('');
      }
      onClear?.();
    };

    const startIcon = loading ? (
      <span
        className="inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        aria-hidden="true"
      />
    ) : (
      <MagnifyingGlassIcon aria-hidden="true" />
    );

    return (
      <Input
        ref={ref}
        type="search"
        clearable={clearable}
        clearLabel={clearLabel}
        onClear={handleClear}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        startIcon={startIcon}
        aria-busy={loading || undefined}
        {...props}
      />
    );
  },
);

SearchBar.displayName = 'SearchBar';

export { SearchBar };
