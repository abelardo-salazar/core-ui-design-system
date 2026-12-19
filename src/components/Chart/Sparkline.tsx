import * as React from 'react';
import { cn } from '../../utils/cn';

export type SparklineTone = 'primary' | 'success' | 'error' | 'warning' | 'neutral';
export type SparklineVariant = 'line' | 'area';

export interface SparklineProps extends Omit<React.SVGAttributes<SVGSVGElement>, 'children'> {
  /** Numeric series to plot. */
  data: number[];
  /** Semantic color tone. @default 'primary' */
  tone?: SparklineTone;
  /** Render as a line or a filled area. @default 'line' */
  variant?: SparklineVariant;
  /** Height of the SVG in pixels. @default 32 */
  height?: number;
  /** Stroke width in pixels. @default 2 */
  strokeWidth?: number;
  /** Accessible label. When omitted, the sparkline is treated as decorative (`aria-hidden="true"`). */
  'aria-label'?: string;
}

const TONE_CLASSES: Record<SparklineTone, string> = {
  primary: 'text-primary',
  success: 'text-success',
  error: 'text-error',
  warning: 'text-warning',
  neutral: 'text-base-content/70',
};

const VIEWBOX_WIDTH = 120;

const Sparkline = React.forwardRef<SVGSVGElement, SparklineProps>(
  (
    {
      data,
      tone = 'primary',
      variant = 'line',
      height = 32,
      strokeWidth = 2,
      className,
      'aria-label': ariaLabel,
      ...props
    },
    ref,
  ) => {
    const safeHeight = Math.max(8, height);
    const pad = Math.max(1, strokeWidth / 2);
    const innerWidth = VIEWBOX_WIDTH - pad * 2;
    const innerHeight = Math.max(1, safeHeight - pad * 2);

    const points = React.useMemo(() => {
      if (data.length === 0) return [];
      const min = Math.min(...data);
      const max = Math.max(...data);
      const range = max - min;

      if (data.length === 1) {
        const y = pad + innerHeight / 2;
        return [
          { x: pad, y },
          { x: VIEWBOX_WIDTH - pad, y },
        ];
      }

      return data.map((value, index) => {
        const x = pad + (index / (data.length - 1)) * innerWidth;
        const y =
          range === 0
            ? pad + innerHeight / 2
            : pad + innerHeight - ((value - min) / range) * innerHeight;
        return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) };
      });
    }, [data, innerHeight, innerWidth, pad]);

    const linePath =
      points.length > 0
        ? points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
        : '';

    const areaPath =
      variant === 'area' && points.length > 0
        ? `${linePath} L ${points[points.length - 1].x} ${safeHeight} L ${points[0].x} ${safeHeight} Z`
        : '';

    const a11yProps = ariaLabel
      ? { role: 'img' as const, 'aria-label': ariaLabel }
      : { 'aria-hidden': true as const };

    return (
      <svg
        ref={ref}
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${safeHeight}`}
        preserveAspectRatio="none"
        height={safeHeight}
        fill="none"
        className={cn('w-full overflow-visible', TONE_CLASSES[tone], className)}
        {...a11yProps}
        {...props}
      >
        {areaPath && <path d={areaPath} fill="currentColor" fillOpacity={0.16} stroke="none" />}
        {linePath && (
          <path
            d={linePath}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    );
  },
);
Sparkline.displayName = 'Sparkline';

export { Sparkline };
