'use client';

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../../utils/cn';

/**
 * Changes which content panel is shown. To change a value (a view, a filter), use
 * `ToggleGroup`.
 *
 * By default (`activationMode="automatic"`), moving focus with the arrows also shows the
 * panel. `activationMode="manual"` is better when showing a panel is expensive (it loads data or
 * renders a lot): the arrows only move focus and Space or Enter show the panel.
 */
const Tabs = TabsPrimitive.Root;

// -----------------------------------------------------------------------------
// List: segment/pill; bg-base-200 holding the triggers, same radius
// token as DropdownMenuContent (rounded-box). Meant for small groups (2-5
// options), not for a long row of dashboard tabs. Even so, 5 text tabs don't fit in a phone: it
// scrolls sideways, with no visible scrollbar.
// -----------------------------------------------------------------------------

// The list's p-1: exactly what the focus ring needs (ring-2 + ring-offset-2), and what keeps it
// from being clipped by the overflow. scroll-px-1 does the same when the browser scrolls on focus.
const TRIGGER_INSET = 4;

// Scrolls only the list. scrollIntoView, even with 'nearest', also scrolls the page when the list
// is off screen, as with a controlled value that changes from elsewhere.
function revealTrigger(list: HTMLElement, trigger: Element) {
  const listRect = list.getBoundingClientRect();
  const triggerRect = trigger.getBoundingClientRect();
  if (triggerRect.left - TRIGGER_INSET < listRect.left) {
    list.scrollLeft -= listRect.left - triggerRect.left + TRIGGER_INSET;
  } else if (triggerRect.right + TRIGGER_INSET > listRect.right) {
    list.scrollLeft += triggerRect.right + TRIGGER_INSET - listRect.right;
  }
}

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> & {
    /** Stretches the list to 100% width on mobile with `flex-1` and `min-h-[44px]` triggers, keeping compact width on `sm+`. @default false */
    fullWidthMobile?: boolean;
  }
>(({ className, fullWidthMobile = false, ...props }, ref) => {
  const listRef = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => listRef.current as HTMLDivElement);

  // Radix doesn't expose the value outside its context, and Tabs can be controlled or not: the
  // data-state of the triggers is the only signal that covers every case.
  // It also reveals again when the triggers' geometry changes for reasons the user didn't cause:
  // - fonts: with font-display: swap, the reveal on mount runs with the fallback font, and the web
  //   font widens the triggers later. fonts.ready covers the load in progress on mount, and
  //   loadingdone the later ones. A list that already overflows keeps its box, so the
  //   ResizeObserver doesn't see this.
  // - the list's own size (rotation, resizing).
  // Not on every content change of a trigger (e.g. a Badge counter): that would move the list
  // while the user scrolls it by hand.
  React.useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let disposed = false;
    const revealActive = () => {
      if (disposed) return;
      const active = list.querySelector('[role="tab"][data-state="active"]');
      if (active) revealTrigger(list, active);
    };
    revealActive();
    const observer = new MutationObserver(revealActive);
    observer.observe(list, { subtree: true, attributes: true, attributeFilter: ['data-state'] });

    const fonts = typeof document !== 'undefined' ? document.fonts : undefined;
    fonts?.ready.then(revealActive);
    fonts?.addEventListener('loadingdone', revealActive);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(revealActive) : undefined;
    resizeObserver?.observe(list);

    return () => {
      disposed = true;
      observer.disconnect();
      fonts?.removeEventListener('loadingdone', revealActive);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <TabsPrimitive.List
      ref={listRef}
      data-full-width-mobile={fullWidthMobile ? 'true' : undefined}
      className={cn(
        'group/tabs-list max-w-full items-center gap-1 overflow-x-auto overflow-y-hidden rounded-box bg-base-200 p-1 scroll-px-1',
        fullWidthMobile ? 'flex w-full sm:inline-flex sm:w-auto' : 'inline-flex',
        '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        className,
      )}
      {...props}
    />
  );
});
TabsList.displayName = TabsPrimitive.List.displayName;

// -----------------------------------------------------------------------------
// Trigger: the active state (data-state="active") uses bg-primary/text-primary-content,
// the same color criterion Chip applies to the "on" state (see chipVariants.ts:
// has-[[data-state=on]]:bg-primary). The has-* selector isn't needed here because
// data-state lives directly on the Trigger itself, not on a child.
// -----------------------------------------------------------------------------
const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      'inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-btn px-3 py-1.5 text-sm font-medium text-base-content/70 transition-colors select-none',
      // Pressed looks like hover. Not on the active tab, where data-[state=active] wins the hover.
      'hover:text-base-content enabled:not-data-[state=active]:active:text-base-content',
      '[-webkit-tap-highlight-color:transparent]',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
      'disabled:pointer-events-none disabled:opacity-50',
      'data-[state=active]:bg-primary data-[state=active]:text-primary-content',
      'group-data-[full-width-mobile=true]/tabs-list:flex-1 group-data-[full-width-mobile=true]/tabs-list:min-h-[44px]',
      'sm:group-data-[full-width-mobile=true]/tabs-list:flex-initial sm:group-data-[full-width-mobile=true]/tabs-list:min-h-0',
      className,
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

// -----------------------------------------------------------------------------
// Content: no Portal; unlike DropdownMenuContent/TooltipContent, a tab's
// content lives in the normal document flow.
// -----------------------------------------------------------------------------
const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
