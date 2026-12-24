import * as React from 'react';
import { cn } from '../../utils/cn';

export type SummaryStatCardTone = 'neutral' | 'primary' | 'success' | 'warning' | 'error';

const toneClasses: Record<SummaryStatCardTone, string> = {
  neutral: 'border-base-300 bg-base-100 text-base-content',
  primary: 'border-primary/25 bg-primary/10 text-base-content',
  success: 'border-success/25 bg-success/10 text-base-content',
  warning: 'border-warning/30 bg-warning/10 text-base-content',
  error: 'border-error/25 bg-error/10 text-base-content',
};

const valueToneClasses: Record<SummaryStatCardTone, string> = {
  neutral: 'text-base-content',
  primary: 'text-primary',
  success: 'text-base-content',
  warning: 'text-base-content',
  error: 'text-error-focus',
};

export interface SummaryStatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Short label describing the total or metric. */
  label: React.ReactNode;
  /** Prominent formatted value (rendered with `tabular-nums`). */
  value: React.ReactNode;
  /** Optional supporting line below the label. */
  subtitle?: React.ReactNode;
  /** Optional decorative icon rendered beside the label. */
  icon?: React.ReactNode;
  /** Semantic surface tone. @default 'neutral' */
  tone?: SummaryStatCardTone;
}

/**
 * Compact highlighted summary card for totals and key amounts as an accessible
 * alternative to using `Badge` for financial or numeric totals.
 * Server-safe: no hooks, no `'use client'`.
 */
const SummaryStatCard = React.forwardRef<HTMLDivElement, SummaryStatCardProps>(
  ({ label, value, subtitle, icon, tone = 'neutral', className, ...props }, ref) => (
    <div
      ref={ref}
      data-tone={tone}
      className={cn(
        'flex items-center justify-between gap-3 rounded-box border px-4 py-3',
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        {icon !== undefined && icon !== null && (
          <div
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-btn bg-base-200 text-base-content/75 [&_svg]:size-4"
          >
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-base-content/70">{label}</p>
          {subtitle !== undefined && subtitle !== null && (
            <p className="truncate text-xs text-base-content/70">{subtitle}</p>
          )}
        </div>
      </div>
      <p
        className={cn(
          'shrink-0 text-lg font-bold tracking-tight tabular-nums',
          valueToneClasses[tone],
        )}
      >
        {value}
      </p>
    </div>
  ),
);
SummaryStatCard.displayName = 'SummaryStatCard';

export { SummaryStatCard };
