import * as React from 'react';
import { cn } from '../../utils/cn';

export type SegmentedBarTone =
  'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error' | 'neutral';

export interface SegmentedBarSegment {
  id: string;
  label: string;
  value: number;
  tone?: SegmentedBarTone;
  /** Custom CSS color override (e.g. hex or CSS var). */
  color?: string;
  /** Custom Tailwind background class override (e.g. `bg-emerald-500`). */
  colorClassName?: string;
  /** Pre-formatted value shown in tooltip and legend (takes precedence over `formatValue`). */
  formattedValue?: React.ReactNode;
}

const TONE_CLASSES: Record<SegmentedBarTone, string> = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  accent: 'bg-accent',
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
  neutral: 'bg-neutral',
};

const SIZE_CLASSES = {
  sm: 'h-2',
  md: 'h-3',
  lg: 'h-4',
} as const;

export interface SegmentedBarProps extends React.HTMLAttributes<HTMLDivElement> {
  segments: readonly SegmentedBarSegment[];
  /** Explicit denominator; defaults to the sum of all positive segment values. */
  total?: number;
  /** Bar thickness. @default 'md' */
  size?: keyof typeof SIZE_CLASSES;
  /** Displays an accessible legend below the bar. @default false */
  showLegend?: boolean;
  /** Formats values shown in tooltips and legend. */
  formatValue?: (value: number, percentage: number) => React.ReactNode;
  /** Optional message rendered when there are no positive segments or total is 0. */
  emptyMessage?: React.ReactNode;
  /** Optional muted footnote rendered below the bar and legend. */
  footnote?: React.ReactNode;
  /** Accessible name for the bar group. @default 'Segmented progress' */
  'aria-label'?: string;
}

/**
 * Horizontal multi-segment progress/distribution bar with optional legend,
 * empty state, footnote, and native tooltip titles.
 * Server-safe: no hooks, no `'use client'`.
 */
const SegmentedBar = React.forwardRef<HTMLDivElement, SegmentedBarProps>(
  (
    {
      segments,
      total: totalProp,
      size = 'md',
      showLegend = false,
      formatValue,
      emptyMessage,
      footnote,
      'aria-label': ariaLabel = 'Segmented progress',
      className,
      ...props
    },
    ref,
  ) => {
    const safeSegments = segments.filter((s) => Number.isFinite(s.value) && s.value > 0);
    const computedTotal =
      totalProp !== undefined && totalProp > 0
        ? totalProp
        : safeSegments.reduce((sum, seg) => sum + seg.value, 0);
    const isEmpty = safeSegments.length === 0 || computedTotal <= 0;

    const getColorClass = (seg: SegmentedBarSegment): string | undefined => {
      if (seg.color) return undefined;
      if (seg.colorClassName) return seg.colorClassName;
      return TONE_CLASSES[seg.tone ?? 'primary'];
    };

    const getValueText = (seg: SegmentedBarSegment, pct: number, roundedPct: number) => {
      if (seg.formattedValue !== undefined) return seg.formattedValue;
      if (formatValue) return formatValue(seg.value, pct);
      return `${roundedPct}%`;
    };

    return (
      <div ref={ref} className={cn('w-full space-y-2', className)} {...props}>
        {isEmpty && emptyMessage !== undefined && emptyMessage !== null ? (
          <p className="text-sm text-base-content/60">{emptyMessage}</p>
        ) : (
          <>
            <div
              role="group"
              aria-label={ariaLabel}
              className={cn(
                'flex w-full overflow-hidden rounded-full bg-base-200',
                SIZE_CLASSES[size],
              )}
            >
              {safeSegments.map((seg) => {
                const pct =
                  computedTotal > 0 ? Math.min(100, (seg.value / computedTotal) * 100) : 0;
                const roundedPct = Math.round(pct);
                const colorClass = getColorClass(seg);
                const valueText = getValueText(seg, pct, roundedPct);
                const titleText =
                  typeof valueText === 'string'
                    ? `${seg.label}: ${valueText}`
                    : `${seg.label}: ${roundedPct}%`;

                return (
                  <div
                    key={seg.id}
                    role="progressbar"
                    aria-label={seg.label}
                    aria-valuemin={0}
                    aria-valuemax={computedTotal}
                    aria-valuenow={seg.value}
                    title={titleText}
                    className={cn(
                      'h-full transition-[width] duration-300 first:rounded-l-full last:rounded-r-full',
                      colorClass,
                    )}
                    style={{
                      width: `${pct}%`,
                      ...(seg.color ? { backgroundColor: seg.color } : undefined),
                    }}
                  />
                );
              })}
            </div>

            {showLegend && safeSegments.length > 0 && (
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-base-content/80">
                {safeSegments.map((seg) => {
                  const pct = computedTotal > 0 ? (seg.value / computedTotal) * 100 : 0;
                  const roundedPct = Math.round(pct);
                  const colorClass = getColorClass(seg);
                  return (
                    <li key={seg.id} className="inline-flex items-center gap-1.5 tabular-nums">
                      <span
                        aria-hidden="true"
                        className={cn('h-2.5 w-2.5 shrink-0 rounded-full', colorClass)}
                        style={seg.color ? { backgroundColor: seg.color } : undefined}
                      />
                      <span className="font-medium text-base-content">{seg.label}</span>
                      <span className="text-base-content/65">
                        {getValueText(seg, pct, roundedPct)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}

        {footnote !== undefined && footnote !== null && (
          <p className="text-xs text-base-content/60">{footnote}</p>
        )}
      </div>
    );
  },
);

SegmentedBar.displayName = 'SegmentedBar';

/** Alias of `SegmentedBar` for semantic progress bar consumption. */
export const SegmentedProgressBar = SegmentedBar;
export type SegmentedProgressBarProps = SegmentedBarProps;
export type SegmentedProgressBarSegment = SegmentedBarSegment;
export type SegmentedProgressBarTone = SegmentedBarTone;

export { SegmentedBar };
