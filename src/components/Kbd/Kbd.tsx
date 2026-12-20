import * as React from 'react';
import { cn } from '../../utils/cn';

const SIZE_CLASSES = {
  sm: 'min-w-5 px-1.5 py-0.5 text-[11px]',
  md: 'min-w-6 px-2 py-0.5 text-xs',
  lg: 'min-w-7 px-2.5 py-1 text-sm',
} as const;

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  /** Visual size of the keycap badge. @default 'md' */
  size?: keyof typeof SIZE_CLASSES;
}

/**
 * Semantic `<kbd>` badge styled with DS tokens for displaying keyboard shortcuts.
 * Server-safe: no hooks, no `'use client'`.
 */
const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ size = 'md', className, ...props }, ref) => (
    <kbd
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center rounded border border-base-300 bg-base-200 font-mono font-medium leading-none text-base-content shadow-[0_1px_0_0_var(--color-base-300)]',
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  ),
);

Kbd.displayName = 'Kbd';

export { Kbd };
