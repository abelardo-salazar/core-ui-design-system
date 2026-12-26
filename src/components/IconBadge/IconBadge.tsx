import * as React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { getAccessibleContrastColor } from '../../utils/contrast';
import { iconBadgeVariants } from './iconBadgeVariants';

export interface IconBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof iconBadgeVariants> {
  /** Shorthand to render a solid background (`true` -> `variant="solid"`, `false` -> `variant="soft"`). */
  solid?: boolean;
  /** Optional custom CSS color (e.g. `#facc15` or `rgb(...)`). In solid mode, computes an accessible WCAG AA foreground color automatically. */
  color?: string;
  /** Accessible label for meaningful icons. When omitted, the badge is marked `aria-hidden="true"`. */
  label?: string;
}

const IconBadge = React.forwardRef<HTMLSpanElement, IconBadgeProps>(
  (
    { className, variant, solid, color, tone, size, shape, label, style, children, ...props },
    ref,
  ) => {
    const resolvedVariant = solid !== undefined ? (solid ? 'solid' : 'soft') : variant;
    const isSolid = resolvedVariant === 'solid';

    const customStyle: React.CSSProperties | undefined = color
      ? isSolid
        ? {
            backgroundColor: color,
            color: getAccessibleContrastColor(color),
          }
        : {
            backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)`,
            color,
          }
      : undefined;

    return (
      <span
        ref={ref}
        role={label ? 'img' : undefined}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        className={cn(
          iconBadgeVariants({
            variant: resolvedVariant,
            tone: color ? undefined : tone,
            size,
            shape,
          }),
          className,
        )}
        style={customStyle ? { ...customStyle, ...style } : style}
        {...props}
      >
        {children}
      </span>
    );
  },
);
IconBadge.displayName = 'IconBadge';

export { IconBadge };
