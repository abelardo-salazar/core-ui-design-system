'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { useCollapsibleSelection } from '../../hooks/useCollapsibleSelection';
import { Button } from '../Button';
import { SearchBar } from '../SearchBar';
import { TagChip, type TagOption } from '../TagChip';

export interface TagSelectorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Available tags. */
  tags: readonly TagOption[];
  /** Currently selected tag IDs. */
  selectedIds: readonly string[];
  /** Called with the updated list of selected tag IDs. */
  onChange: (nextSelectedIds: string[]) => void;
  /** Selection mode. @default 'multiple' */
  mode?: 'single' | 'multiple';
  /** Automatically shows a quick search input when `tags.length > searchThreshold`. @default 8 */
  searchThreshold?: number;
  /** Placeholder text for the quick search input. @default 'Buscar etiquetas...' */
  searchPlaceholder?: string;
  /** Maximum visible tags when collapsed (selected tags always stay visible). */
  maxVisible?: number;
  /** Initial expanded state when collapsible. @default false */
  defaultExpanded?: boolean;
  /** Label formatter for the expand button. */
  expandLabel?: (hiddenCount: number) => string;
  /** Label for the collapse button. @default 'Ver menos' */
  collapseLabel?: string;
  /** Optional inline tag creation callback invoked when query has no exact match. */
  onCreateTag?: (label: string) => void | Promise<void>;
  /** Label formatter for the inline create button. */
  createTagLabel?: (query: string) => string;
  /** Text shown when no tags match and creation is unavailable. @default 'Sin etiquetas' */
  emptyLabel?: string;
  /** Chip size. @default 'sm' */
  size?: 'sm' | 'md';
  /** Disables all interactions. */
  disabled?: boolean;
}

const defaultExpandLabel = (hiddenCount: number) => `Ver ${hiddenCount} más`;
const defaultCreateTagLabel = (query: string) => `Crear "${query}"`;

/**
 * Tag selector with automatic quick search above a threshold, collapsible display keeping
 * selected tags always visible via `useCollapsibleSelection`, and optional inline tag creation.
 */
const TagSelector = React.forwardRef<HTMLDivElement, TagSelectorProps>(
  (
    {
      tags,
      selectedIds,
      onChange,
      mode = 'multiple',
      searchThreshold = 8,
      searchPlaceholder = 'Buscar etiquetas...',
      maxVisible,
      defaultExpanded = false,
      expandLabel = defaultExpandLabel,
      collapseLabel = 'Ver menos',
      onCreateTag,
      createTagLabel = defaultCreateTagLabel,
      emptyLabel = 'Sin etiquetas',
      size = 'sm',
      disabled = false,
      className,
      ...props
    },
    ref,
  ) => {
    const [query, setQuery] = React.useState('');
    const trimmedQuery = query.trim();
    const isSearching = trimmedQuery.length > 0;
    const showSearch = tags.length > searchThreshold;

    const selectedSet = React.useMemo(() => new Set(selectedIds), [selectedIds]);

    const filteredTags = React.useMemo(() => {
      if (!isSearching) return tags;
      const lower = trimmedQuery.toLowerCase();
      return tags.filter((tag) => tag.label.toLowerCase().includes(lower));
    }, [tags, isSearching, trimmedQuery]);

    const hasExactMatch = React.useMemo(() => {
      if (!isSearching) return false;
      const lower = trimmedQuery.toLowerCase();
      return tags.some((tag) => tag.label.trim().toLowerCase() === lower);
    }, [tags, isSearching, trimmedQuery]);

    const { visibleItems, hiddenCount, isCollapsible, expanded, toggleExpanded } =
      useCollapsibleSelection({
        items: filteredTags,
        selectedKeys: selectedSet,
        getKey: (tag) => tag.id,
        maxVisible: isSearching ? undefined : maxVisible,
        defaultExpanded,
      });

    const handleToggle = (id: string, pressed: boolean) => {
      if (disabled) return;
      if (mode === 'single') {
        onChange(pressed ? [id] : []);
        return;
      }
      const next = new Set(selectedSet);
      if (pressed) {
        next.add(id);
      } else {
        next.delete(id);
      }
      onChange(Array.from(next));
    };

    const handleCreate = () => {
      if (!onCreateTag || !isSearching || hasExactMatch || disabled) return;
      void onCreateTag(trimmedQuery);
      setQuery('');
    };

    const canCreate = Boolean(onCreateTag) && isSearching && !hasExactMatch;

    return (
      <div ref={ref} className={cn('flex w-full flex-col gap-2.5', className)} {...props}>
        {showSearch && (
          <SearchBar
            value={query}
            onValueChange={setQuery}
            onClear={() => setQuery('')}
            placeholder={searchPlaceholder}
            disabled={disabled}
          />
        )}

        <div className="flex flex-wrap items-center gap-1.5">
          {visibleItems.map((tag) => (
            <TagChip
              key={tag.id}
              label={tag.label}
              color={tag.color}
              size={size}
              disabled={disabled || tag.disabled}
              selected={selectedSet.has(tag.id)}
              onPressedChange={(pressed) => handleToggle(tag.id, pressed)}
            />
          ))}

          {!isSearching && isCollapsible && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={disabled}
              onClick={toggleExpanded}
            >
              {expanded ? collapseLabel : expandLabel(hiddenCount)}
            </Button>
          )}
        </div>

        {canCreate && (
          <div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={disabled}
              onClick={handleCreate}
            >
              {createTagLabel(trimmedQuery)}
            </Button>
          </div>
        )}

        {visibleItems.length === 0 && !canCreate && (
          <p className="text-sm text-base-content/60">{emptyLabel}</p>
        )}
      </div>
    );
  },
);

TagSelector.displayName = 'TagSelector';

export { TagSelector };
