'use client';

import * as React from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cn } from '../../utils/cn';

// Provider without styles of its own: it's mounted once at a high level of the
// consuming app's tree (same role as <Toast /> in the root layout).
const TooltipProvider = TooltipPrimitive.Provider;

const Tooltip = TooltipPrimitive.Root;
const TooltipTrigger = TooltipPrimitive.Trigger;

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, align = 'center', sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        'z-50 overflow-hidden rounded-btn bg-neutral px-3 py-1.5 text-xs text-neutral-content shadow-md outline-none',
        // Defensive layer: Radix already ignores touch taps in its open handler, so the
        // tooltip never opens on a coarse-pointer device. This also hides the content via
        // CSS on those devices. Tooltip is not for touch-critical info — use Popover there.
        'pointer-coarse:hidden',
        // Tooltip's data-state isn't "open"/"closed" like in Popover: Radix tells
        // "delayed-open" (hover) apart from "instant-open" (keyboard focus), besides "closed".
        'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
        'data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95',
        'data-[state=instant-open]:animate-in data-[state=instant-open]:fade-in-0 data-[state=instant-open]:zoom-in-95',
        'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
        className,
      )}
      {...props}
    >
      {props.children}
      <TooltipPrimitive.Arrow className="fill-neutral" />
    </TooltipPrimitive.Content>
  </TooltipPrimitive.Portal>
));
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

export interface ActionTooltipProps {
  /** Content rendered inside the tooltip bubble. When empty/falsy, renders `children` unwrapped. */
  content: React.ReactNode;
  /** Single focusable trigger element. */
  children: React.ReactElement;
  side?: React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>['side'];
  align?: React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>['align'];
  sideOffset?: number;
  delayDuration?: number;
  /** When `true`, skips rendering the tooltip wrapper. */
  disabled?: boolean;
  contentClassName?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * Declarative shortcut for `<Tooltip><TooltipTrigger asChild>…</TooltipTrigger><TooltipContent>…</TooltipContent></Tooltip>`.
 */
function ActionTooltip({
  content,
  children,
  side = 'top',
  align = 'center',
  sideOffset = 4,
  delayDuration,
  disabled = false,
  contentClassName,
  open,
  defaultOpen,
  onOpenChange,
}: ActionTooltipProps) {
  if (
    disabled ||
    content === null ||
    content === undefined ||
    content === false ||
    content === ''
  ) {
    return children;
  }

  return (
    <Tooltip
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      delayDuration={delayDuration}
    >
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={contentClassName}
      >
        {content}
      </TooltipContent>
    </Tooltip>
  );
}
ActionTooltip.displayName = 'ActionTooltip';

export type SimpleTooltipProps = ActionTooltipProps;
const SimpleTooltip = ActionTooltip;

export { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent, ActionTooltip, SimpleTooltip };
