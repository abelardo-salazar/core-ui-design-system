import * as React from 'react';
import { cn } from '../../utils/cn';

export interface PageHeaderProps extends React.HTMLAttributes<HTMLElement> {
  /** Adds a bottom border (`border-b border-base-300 pb-4`). @default false */
  bordered?: boolean;
}

/**
 * Standard admin view header container (`<header>`). Composes `Breadcrumb`, `PageHeaderRow`,
 * `PageHeaderHeading`, `PageHeaderTitle`, `PageHeaderDescription`, and `PageHeaderActions`.
 * Server-safe: no hooks, no `'use client'`.
 */
const PageHeader = React.forwardRef<HTMLElement, PageHeaderProps>(
  ({ className, bordered = false, ...props }, ref) => (
    <header
      ref={ref}
      className={cn('flex flex-col gap-3', bordered && 'border-b border-base-300 pb-4', className)}
      {...props}
    />
  ),
);
PageHeader.displayName = 'PageHeader';

const PageHeaderRow = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
      {...props}
    />
  ),
);
PageHeaderRow.displayName = 'PageHeaderRow';

const PageHeaderHeading = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('min-w-0 flex-1 space-y-1', className)} {...props} />
  ),
);
PageHeaderHeading.displayName = 'PageHeaderHeading';

export interface PageHeaderTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Heading level. @default 'h1' */
  as?: 'h1' | 'h2' | 'h3';
}

const PageHeaderTitle = React.forwardRef<HTMLHeadingElement, PageHeaderTitleProps>(
  ({ className, as: Component = 'h1', ...props }, ref) => (
    <Component
      ref={ref}
      className={cn('text-2xl font-bold tracking-tight text-base-content sm:text-3xl', className)}
      {...props}
    />
  ),
);
PageHeaderTitle.displayName = 'PageHeaderTitle';

const PageHeaderDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('text-sm text-base-content/70', className)} {...props} />
));
PageHeaderDescription.displayName = 'PageHeaderDescription';

export interface PageHeaderActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Expands action controls to full width on mobile (`< sm`) and resets to compact width on `sm+`. @default false */
  fullWidthMobile?: boolean;
}

const PageHeaderActions = React.forwardRef<HTMLDivElement, PageHeaderActionsProps>(
  ({ className, fullWidthMobile = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex shrink-0 flex-wrap items-center gap-2',
        fullWidthMobile && 'w-full sm:w-auto [&>*]:w-full sm:[&>*]:w-auto',
        className,
      )}
      {...props}
    />
  ),
);
PageHeaderActions.displayName = 'PageHeaderActions';

const PageHeaderInlineActions = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('inline-flex shrink-0 items-center gap-1', className)} {...props} />
));
PageHeaderInlineActions.displayName = 'PageHeaderInlineActions';

export {
  PageHeader,
  PageHeaderRow,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderDescription,
  PageHeaderActions,
  PageHeaderInlineActions,
};
