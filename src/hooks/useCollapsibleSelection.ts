'use client';

import * as React from 'react';

export interface UseCollapsibleSelectionOptions<T> {
  /** Full list of items to display or collapse. */
  items: readonly T[];
  /** Keys of currently selected items that must stay visible when collapsed. */
  selectedKeys: readonly string[] | ReadonlySet<string>;
  /** Extracts the unique string key for an item. */
  getKey: (item: T) => string;
  /** Maximum number of visible items when collapsed (selected items are always kept visible). */
  maxVisible?: number;
  /** Initial expanded state. @default false */
  defaultExpanded?: boolean;
}

export interface UseCollapsibleSelectionResult<T> {
  /** Items currently visible (either collapsed subset or full list). */
  visibleItems: readonly T[];
  /** Number of items currently hidden while collapsed. */
  hiddenCount: number;
  /** Whether the list can be collapsed given `maxVisible` and `selectedKeys`. */
  isCollapsible: boolean;
  /** Current expanded state. */
  expanded: boolean;
  /** Toggles between expanded and collapsed states. */
  toggleExpanded: () => void;
  /** Imperatively sets the expanded state. */
  setExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}

export function useCollapsibleSelection<T>({
  items,
  selectedKeys,
  getKey,
  maxVisible,
  defaultExpanded = false,
}: UseCollapsibleSelectionOptions<T>): UseCollapsibleSelectionResult<T> {
  const [expanded, setExpanded] = React.useState(defaultExpanded);

  const collapsedItems = React.useMemo(() => {
    if (maxVisible === undefined || maxVisible <= 0 || items.length <= maxVisible) {
      return items;
    }

    const selectedSet = selectedKeys instanceof Set ? selectedKeys : new Set<string>(selectedKeys);

    const includedIndices = new Set<number>();

    for (let i = 0; i < items.length; i += 1) {
      if (selectedSet.has(getKey(items[i]))) {
        includedIndices.add(i);
      }
    }

    let remaining = Math.max(0, maxVisible - includedIndices.size);
    if (remaining > 0) {
      for (let i = 0; i < items.length && remaining > 0; i += 1) {
        if (!includedIndices.has(i)) {
          includedIndices.add(i);
          remaining -= 1;
        }
      }
    }

    return items.filter((_, idx) => includedIndices.has(idx));
  }, [items, selectedKeys, getKey, maxVisible]);

  const isCollapsible =
    maxVisible !== undefined && maxVisible > 0 && collapsedItems.length < items.length;

  const visibleItems = !isCollapsible || expanded ? items : collapsedItems;
  const hiddenCount = Math.max(0, items.length - visibleItems.length);

  const toggleExpanded = React.useCallback(() => {
    setExpanded((prev) => !prev);
  }, []);

  return {
    visibleItems,
    hiddenCount,
    isCollapsible,
    expanded,
    toggleExpanded,
    setExpanded,
  };
}
