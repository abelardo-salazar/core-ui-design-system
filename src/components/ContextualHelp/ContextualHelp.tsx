'use client';

import * as React from 'react';
import { QuestionMarkCircledIcon } from '@radix-ui/react-icons';
import { cn } from '../../utils/cn';
import { Popover, PopoverContent, PopoverTrigger } from '../Popover';

export interface ContextualHelpProps {
  /** Optional heading inside the help popover. */
  title?: React.ReactNode;
  /** Main explanation text or content. */
  description: React.ReactNode;
  /** Optional secondary tip or shortcut hint shown in a subtle callout. */
  tip?: React.ReactNode;
  /** Accessible label for the `?` trigger button. @default 'More information' */
  triggerLabel?: string;
  /** Preferred side of the trigger to render the popover. @default 'top' */
  side?: React.ComponentPropsWithoutRef<typeof PopoverContent>['side'];
  /** Preferred alignment against the trigger. @default 'center' */
  align?: React.ComponentPropsWithoutRef<typeof PopoverContent>['align'];
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean;
  /** Callback fired when open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Optional className applied to the PopoverContent. */
  className?: string;
  /** Optional className applied to the trigger button. */
  triggerClassName?: string;
}

const ContextualHelp = React.forwardRef<HTMLButtonElement, ContextualHelpProps>(
  (
    {
      title,
      description,
      tip,
      triggerLabel = 'More information',
      side = 'top',
      align = 'center',
      open,
      defaultOpen,
      onOpenChange,
      className,
      triggerClassName,
    },
    ref,
  ) => {
    return (
      <Popover open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <PopoverTrigger asChild>
          <button
            ref={ref}
            type="button"
            aria-label={triggerLabel}
            className={cn(
              'relative inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-base-content/70 transition-colors select-none [-webkit-tap-highlight-color:transparent]',
              'hover:bg-base-200 hover:text-base-content active:bg-base-200 active:text-base-content',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
              // Extend touch hit area to 44x44px without inflating inline layout
              "after:content-[''] after:absolute after:left-1/2 after:top-1/2 after:h-11 after:w-11 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full",
              triggerClassName,
            )}
          >
            <QuestionMarkCircledIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </PopoverTrigger>
        <PopoverContent side={side} align={align} className={cn('space-y-1.5', className)}>
          {title != null && <div className="text-sm font-semibold text-base-content">{title}</div>}
          <div className="text-sm text-base-content/80">{description}</div>
          {tip != null && (
            <div className="mt-2 rounded-btn bg-base-200 px-3 py-2 text-xs text-base-content/80">
              {tip}
            </div>
          )}
        </PopoverContent>
      </Popover>
    );
  },
);
ContextualHelp.displayName = 'ContextualHelp';

export { ContextualHelp };
