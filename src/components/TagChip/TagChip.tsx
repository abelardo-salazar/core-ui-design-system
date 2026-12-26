'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { Chip, type ChipProps } from '../Chip';

export interface TagOption {
  /** Unique tag identifier. */
  id: string;
  /** Visible tag label. */
  label: string;
  /** Optional CSS color string rendered as a subtle dot indicator. */
  color?: string;
  /** Disables interaction for this tag. */
  disabled?: boolean;
}

export interface TagChipProps extends Omit<ChipProps, 'children' | 'pressed' | 'defaultPressed'> {
  /** Visible tag label. */
  label: string;
  /** Optional CSS color string for the leading dot indicator. */
  color?: string;
  /** Selected/active state for interactive or display tag chips. */
  selected?: boolean;
  /** Alias for `selected`. */
  active?: boolean;
  /** Accessible label for the remove button. Defaults to `Remove ${label}`. */
  removeLabel?: string;
}

/**
 * Reusable tag chip built on top of `Chip`.
 * Supports optional color indicator, selected/active state, accessible remove button,
 * and compact sizing with 44px touch target support on coarse pointers.
 */
const TagChip = React.forwardRef<HTMLSpanElement, TagChipProps>(
  (
    {
      label,
      color,
      selected,
      active,
      onPressedChange,
      onRemove,
      removeLabel,
      size = 'sm',
      variant,
      className,
      ...props
    },
    ref,
  ) => {
    const isSelected = selected ?? active;
    const isInteractive = onPressedChange !== undefined;
    const resolvedVariant = variant ?? (isSelected ? 'default' : 'outline');
    const resolvedRemoveLabel = removeLabel ?? `Remove ${label}`;

    return (
      <Chip
        ref={ref}
        size={size}
        variant={resolvedVariant}
        pressed={isInteractive ? Boolean(isSelected) : undefined}
        onPressedChange={onPressedChange}
        onRemove={onRemove}
        removeLabel={resolvedRemoveLabel}
        className={cn(className)}
        {...props}
      >
        <span className="inline-flex items-center gap-1.5">
          {color ? (
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: color }}
            />
          ) : null}
          <span>{label}</span>
        </span>
      </Chip>
    );
  },
);

TagChip.displayName = 'TagChip';

export { TagChip };
