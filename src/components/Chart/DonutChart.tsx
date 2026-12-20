'use client';

import * as React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../../utils/cn';

export interface DonutChartDatum {
  id: string;
  label: string;
  value: number;
  color?: string;
}

const DEFAULT_PALETTE = [
  'var(--color-primary, #2563eb)',
  'var(--color-success, #16a34a)',
  'var(--color-warning, #d97706)',
  'var(--color-info, #0284c7)',
  'var(--color-secondary, #7c3aed)',
  'var(--color-accent, #0d9488)',
  'var(--color-error, #dc2626)',
];

export interface DonutChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: readonly DonutChartDatum[];
  /** Primary metric displayed in the center overlay. */
  centerValue?: React.ReactNode;
  /** Secondary caption displayed beneath `centerValue`. */
  centerLabel?: React.ReactNode;
  /** Full custom center overlay (overrides `centerValue` and `centerLabel`). */
  centerContent?: React.ReactNode;
  /** Outer diameter of the chart box in pixels. @default 220 */
  size?: number;
  /** Recharts innerRadius. @default '64%' */
  innerRadius?: number | string;
  /** Recharts outerRadius. @default '88%' */
  outerRadius?: number | string;
  /** Gap angle between slices. @default 2 */
  paddingAngle?: number;
  /** Displays an integrated accessible legend. @default true */
  showLegend?: boolean;
  /** Custom value formatter for tooltips and legend. */
  formatValue?: (value: number) => string;
  /** Accessible label for the chart region. @default 'Donut chart' */
  'aria-label'?: string;
}

/**
 * High-level Recharts donut chart with a real DOM center overlay (avoiding the
 * `<Label position="center">` bug in `recharts@3.10.1`) and integrated legend.
 */
const DonutChart = React.forwardRef<HTMLDivElement, DonutChartProps>(
  (
    {
      data,
      centerValue,
      centerLabel,
      centerContent,
      size = 220,
      innerRadius = '64%',
      outerRadius = '88%',
      paddingAngle = 2,
      showLegend = true,
      formatValue = (v) => String(v),
      'aria-label': ariaLabel = 'Donut chart',
      className,
      ...props
    },
    ref,
  ) => {
    const safeData = data.filter((d) => Number.isFinite(d.value) && d.value > 0);
    const total = safeData.reduce((sum, item) => sum + item.value, 0);

    const chartData = safeData.map((item, idx) => ({
      ...item,
      resolvedColor: item.color ?? DEFAULT_PALETTE[idx % DEFAULT_PALETTE.length],
    }));

    return (
      <div
        ref={ref}
        role="figure"
        aria-label={ariaLabel}
        className={cn('flex flex-col items-center gap-4', className)}
        {...props}
      >
        <div
          className="relative shrink-0"
          style={{ width: size, height: size }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="label"
                cx="50%"
                cy="50%"
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                paddingAngle={paddingAngle}
                stroke="none"
                isAnimationActive={false}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.id} fill={entry.resolvedColor} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => formatValue(Number(value))}
                contentStyle={{
                  borderRadius: '0.5rem',
                  border: '1px solid var(--color-base-300, #e5e7eb)',
                  backgroundColor: 'var(--color-base-100, #ffffff)',
                  color: 'var(--color-base-content, #111827)',
                  fontSize: '0.75rem',
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          {(centerContent || centerValue !== undefined || centerLabel !== undefined) && (
            <div
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
              data-testid="donut-center"
            >
              {centerContent ?? (
                <>
                  {centerValue !== undefined && (
                    <span className="text-xl font-semibold text-base-content tabular-nums">
                      {centerValue}
                    </span>
                  )}
                  {centerLabel !== undefined && (
                    <span className="text-xs text-base-content/65">{centerLabel}</span>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {showLegend && chartData.length > 0 && (
          <ul className="flex w-full max-w-sm flex-col gap-1.5 text-sm">
            {chartData.map((entry) => {
              const pct = total > 0 ? Math.round((entry.value / total) * 100) : 0;
              return (
                <li
                  key={entry.id}
                  className="flex items-center justify-between gap-3 text-base-content/85"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: entry.resolvedColor }}
                    />
                    <span className="truncate">{entry.label}</span>
                  </span>
                  <span className="shrink-0 font-medium text-base-content tabular-nums">
                    {formatValue(entry.value)}{' '}
                    <span className="font-normal text-base-content/60">({pct}%)</span>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  },
);

DonutChart.displayName = 'DonutChart';

export { DonutChart };
