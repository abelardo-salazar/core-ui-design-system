import * as React from 'react';
import { cn } from '../../utils/cn';

export type SectionCardHeaderActionsLayout = 'responsive' | 'inline';

export interface SectionCardHeaderProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'title'
> {
  /** Primary heading content for the section card. */
  title: React.ReactNode;
  /** Optional supporting description shown below the title. */
  description?: React.ReactNode;
  /** Optional trailing action controls. */
  actions?: React.ReactNode;
  /** Controls whether actions stack below on mobile (`responsive`) or stay inline (`inline`). @default 'responsive' */
  actionsLayout?: SectionCardHeaderActionsLayout;
  /** Heading tag level for semantic hierarchy. @default 'h3' */
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

/**
 * Header layout for section cards combining title, optional description, and optional actions.
 * Server-safe: no hooks, no `'use client'`.
 */
const SectionCardHeader = React.forwardRef<HTMLDivElement, SectionCardHeaderProps>(
  (
    {
      title,
      description,
      actions,
      actionsLayout = 'responsive',
      as: Component = 'h3',
      className,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn(
        'flex gap-3',
        actionsLayout === 'inline'
          ? 'flex-row items-start justify-between'
          : 'flex-col sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
      {...props}
    >
      <div className="min-w-0 flex-1 space-y-1">
        <Component className="text-base font-semibold leading-none tracking-tight text-base-content">
          {title}
        </Component>
        {description !== undefined && description !== null && (
          <p className="text-sm text-base-content/70">{description}</p>
        )}
      </div>
      {actions !== undefined && actions !== null && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
  ),
);
SectionCardHeader.displayName = 'SectionCardHeader';

export { SectionCardHeader };
