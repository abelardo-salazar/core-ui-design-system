'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { SearchBar } from '../SearchBar';
import { Chip } from '../Chip';
import { Button } from '../Button';

export interface FilterBarActiveFilter {
  id: string;
  label: string;
  onRemove?: () => void;
}

export interface FilterBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Whether to render the search input. @default true */
  showSearch?: boolean;
  searchValue?: string;
  defaultSearchValue?: string;
  onSearchChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  searchPlaceholder?: string;
  searchDebounceMs?: number;
  /** Slot for filter dropdowns, selects, date pickers, etc. */
  filters?: React.ReactNode;
  /** Currently active filters rendered as removable chips. */
  activeFilters?: readonly FilterBarActiveFilter[];
  /** Callback to clear all active filters. */
  onClearAll?: () => void;
  /** Label for the clear-all button. @default 'Clear filters' */
  clearLabel?: string;
  /** Optional count of matching results. */
  resultCount?: number;
  /** Custom formatter for `resultCount`. */
  resultCountLabel?: string | ((count: number) => string);
}

/**
 * Reusable search + filter slot + active filter chips + clear action bar.
 */
const FilterBar = React.forwardRef<HTMLDivElement, FilterBarProps>(
  (
    {
      showSearch = true,
      searchValue,
      defaultSearchValue,
      onSearchChange,
      onSearch,
      searchPlaceholder = 'Search...',
      searchDebounceMs = 0,
      filters,
      activeFilters = [],
      onClearAll,
      clearLabel = 'Clear filters',
      resultCount,
      resultCountLabel,
      className,
      ...props
    },
    ref,
  ) => {
    const hasActiveFilters = activeFilters.length > 0;
    const formattedCount =
      resultCount !== undefined
        ? typeof resultCountLabel === 'function'
          ? resultCountLabel(resultCount)
          : `${resultCount} ${resultCountLabel ?? (resultCount === 1 ? 'result' : 'results')}`
        : null;

    return (
      <div ref={ref} className={cn('flex w-full flex-col gap-3', className)} {...props}>
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center">
            {showSearch && (
              <div className="w-full sm:max-w-xs">
                <SearchBar
                  value={searchValue}
                  defaultValue={defaultSearchValue}
                  onValueChange={onSearchChange}
                  onSearch={onSearch}
                  placeholder={searchPlaceholder}
                  debounceMs={searchDebounceMs}
                />
              </div>
            )}
            {filters && <div className="flex flex-wrap items-center gap-2">{filters}</div>}
          </div>

          {(formattedCount || (hasActiveFilters && onClearAll)) && (
            <div className="flex items-center gap-3 self-end sm:self-auto">
              {formattedCount && (
                <span className="text-xs text-base-content/70 tabular-nums" aria-live="polite">
                  {formattedCount}
                </span>
              )}
              {hasActiveFilters && onClearAll && (
                <Button type="button" variant="ghost" size="sm" onClick={onClearAll}>
                  {clearLabel}
                </Button>
              )}
            </div>
          )}
        </div>

        {hasActiveFilters && (
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="list"
            aria-label="Active filters"
          >
            {activeFilters.map((filter) => (
              <div key={filter.id} role="listitem">
                <Chip
                  variant="secondary"
                  size="sm"
                  onRemove={filter.onRemove}
                  removeLabel={`Remove ${filter.label}`}
                >
                  {filter.label}
                </Chip>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  },
);

FilterBar.displayName = 'FilterBar';

export { FilterBar };
