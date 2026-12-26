'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Cross2Icon } from '@radix-ui/react-icons'; // Standard close icon
import { cn } from '../../utils/cn';

// 1. Root & Trigger
const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

// 2. Overlay
const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-50 bg-black/80 backdrop-blur-sm [-webkit-tap-highlight-color:transparent]',
      'data-[state=open]:animate-in data-[state=closed]:animate-out',
      'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

// 3. Content
const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    /** Accessible name of the ✕ button. @default 'Close' */
    closeLabel?: string;
    /** Renders as a bottom-sheet on mobile (`< sm`) with sticky footer and safe-area padding, keeping a centered modal on `sm+`. @default false */
    adaptive?: boolean;
  }
>(({ className, children, closeLabel = 'Close', adaptive = false, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      data-adaptive={adaptive ? 'true' : undefined}
      className={cn(
        'group/dialog',
        adaptive
          ? [
              'fixed inset-x-0 bottom-0 top-auto left-0 z-50 flex w-full max-h-[90dvh] flex-col overflow-y-auto [scrollbar-gutter:stable] gap-4',
              'rounded-t-box rounded-b-none border-t border-x border-base-300 bg-base-100 p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] has-[[data-slot=dialog-footer]]:pb-0 shadow-lg duration-200',
              'data-[state=open]:animate-in data-[state=closed]:animate-out',
              'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
              'data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
              'sm:inset-auto sm:left-[50%] sm:top-[50%] sm:bottom-auto sm:grid sm:max-w-lg sm:max-h-[85dvh] sm:translate-x-[-50%] sm:translate-y-[-50%]',
              'sm:rounded-box sm:border sm:p-6 sm:has-[[data-slot=dialog-footer]]:pb-6',
              'sm:data-[state=closed]:zoom-out-95 sm:data-[state=open]:zoom-in-95',
              'sm:data-[state=closed]:slide-out-to-left-1/2 sm:data-[state=closed]:slide-out-to-top-[48%]',
              'sm:data-[state=open]:slide-in-from-left-1/2 sm:data-[state=open]:slide-in-from-top-[48%]',
            ]
          : [
              'fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4',
              'border border-base-300 bg-base-100 p-6 shadow-lg duration-200 sm:rounded-box',
              'data-[state=open]:animate-in data-[state=closed]:animate-out',
              'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
              'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
              'data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]',
              'data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]',
            ],
        className,
      )}
      {...props}
    >
      {children}

      {/* 44x44 touch area (Apple HIG) without moving the icon: p-3.5 (14px) enlarges the hit box,
          right-0.5/top-0.5 (16px - 14px) compensates the offset so the icon ends up in the
          same visual spot as with right-4/top-4 without padding. */}
      <DialogPrimitive.Close className="absolute right-0.5 top-0.5 rounded-sm p-3.5 opacity-70 transition-opacity hover:opacity-100 enabled:active:opacity-100 [-webkit-tap-highlight-color:transparent] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary disabled:pointer-events-none data-[state=open]:bg-base-200 data-[state=open]:text-base-content/70">
        <Cross2Icon className="h-4 w-4" />
        <span className="sr-only">{closeLabel}</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

// 4. Semantic Header/Footer wrappers
const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex flex-col space-y-1.5 text-center sm:text-left', className)} {...props} />
);
DialogHeader.displayName = 'DialogHeader';

/**
 * Footer wrapper for dialog actions.
 * When rendered inside a `<form>` child of an adaptive `DialogContent`, give the `<form>`
 * vertical spacing (e.g. `flex flex-col gap-4`) so scrollable fields keep clear space above
 * the sticky footer. Alternatively, place `DialogFooter` as a direct child of `DialogContent`
 * and associate the submit button with `form="<id>"`.
 */
const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    data-slot="dialog-footer"
    className={cn(
      'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-0 sm:space-x-2',
      'group-data-[adaptive=true]/dialog:sticky group-data-[adaptive=true]/dialog:bottom-0 group-data-[adaptive=true]/dialog:z-10 group-data-[adaptive=true]/dialog:mt-auto group-data-[adaptive=true]/dialog:shrink-0',
      'group-data-[adaptive=true]/dialog:-mx-6 group-data-[adaptive=true]/dialog:border-t group-data-[adaptive=true]/dialog:border-base-300',
      'group-data-[adaptive=true]/dialog:bg-base-100 group-data-[adaptive=true]/dialog:px-6 group-data-[adaptive=true]/dialog:pt-4 group-data-[adaptive=true]/dialog:pb-[calc(1rem+env(safe-area-inset-bottom))]',
      'sm:group-data-[adaptive=true]/dialog:static sm:group-data-[adaptive=true]/dialog:z-auto sm:group-data-[adaptive=true]/dialog:mx-0 sm:group-data-[adaptive=true]/dialog:mb-0',
      'sm:group-data-[adaptive=true]/dialog:border-t-0 sm:group-data-[adaptive=true]/dialog:bg-transparent sm:group-data-[adaptive=true]/dialog:p-0',
      className,
    )}
    {...props}
  />
);
DialogFooter.displayName = 'DialogFooter';

// 5. Title & Description
const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('text-lg font-semibold leading-none tracking-tight', className)}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-sm text-base-content', className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
