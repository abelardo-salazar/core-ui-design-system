'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { ScrollRow, ScrollRowItem } from '../ScrollRow';
import { TagChip, type TagOption } from '../TagChip';

export interface TagFilterBarProps {
  /** Available tags to render as filter chips. */
  tags: readonly TagOption[];
  /** Selection mode. @default 'single' */
  mode?: 'single' | 'multiple';
  /** Controlled selected tag id (single) or ids (multiple). */
  value?: string | readonly string[] | null;
  /** Called with the next selection value. */
  onChange?: (next: string | string[] | null) => void;
  /** Renders an optional "Todas" reset chip at the beginning. @default true */
  showAllOption?: boolean;
  /** Label for the reset chip. @default 'Todas' */
  allLabel?: string;
  /** Accessible label for the scrollable region. @default 'Filtrar por etiquetas' */
  'aria-label'?: string;
  /** Forwarded to `ScrollRow` to show previous/next buttons on fine pointers. */
  controls?: boolean;
  /** Chip size. @default 'sm' */
  size?: 'sm' | 'md';
  /** Optional className for the outer `ScrollRow`. */
  className?: string;
}

function toSelectedSet(value: TagFilterBarProps['value']): Set<string> {
  if (value === undefined || value === null) return new Set();
  if (typeof value === 'string') return value ? new Set([value]) : new Set();
  return new Set(value);
}

/**
 * Horizontal filter bar built on `ScrollRow` rendering interactive `TagChip` items.
 * Supports optional "Todas" reset option and single or multiple filtering.
 */
const TagFilterBar = React.forwardRef<HTMLDivElement, TagFilterBarProps>(
  (
    {
      tags,
      mode = 'single',
      value,
      onChange,
      showAllOption = true,
      allLabel = 'Todas',
      'aria-label': ariaLabel = 'Filtrar por etiquetas',
      controls = false,
      size = 'sm',
      className,
    },
    ref,
  ) => {
    const selectedSet = React.useMemo(() => toSelectedSet(value), [value]);
    const isAllSelected = selectedSet.size === 0;

    const handleAllClick = () => {
      if (!onChange) return;
      onChange(mode === 'multiple' ? [] : null);
    };

    const handleTagToggle = (id: string, pressed: boolean) => {
      if (!onChange) return;
      if (mode === 'single') {
        onChange(pressed ? id : null);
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

    return (
      <ScrollRow ref={ref} aria-label={ariaLabel} controls={controls} className={cn(className)}>
        {showAllOption && (
          <ScrollRowItem>
            <TagChip
              label={allLabel}
              size={size}
              selected={isAllSelected}
              onPressedChange={handleAllClick}
            />
          </ScrollRowItem>
        )}
        {tags.map((tag) => (
          <ScrollRowItem key={tag.id}>
            <TagChip
              label={tag.label}
              color={tag.color}
              size={size}
              disabled={tag.disabled}
              selected={selectedSet.has(tag.id)}
              onPressedChange={(pressed) => handleTagToggle(tag.id, pressed)}
            />
          </ScrollRowItem>
        ))}
      </ScrollRow>
    );
  },
);

TagFilterBar.displayName = 'TagFilterBar';

export { TagFilterBar };
