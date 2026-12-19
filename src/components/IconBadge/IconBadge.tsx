import * as React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { iconBadgeVariants } from './iconBadgeVariants';

export interface IconBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof iconBadgeVariants> {
  /** Accessible label for meaningful icons. When omitted, the badge is marked `aria-hidden="true"`. */
  label?: string;
}

const IconBadge = React.forwardRef<HTMLSpanElement, IconBadgeProps>(
  ({ className, variant, tone, size, shape, label, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        role={label ? 'img' : undefined}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        className={cn(iconBadgeVariants({ variant, tone, size, shape }), className)}
        {...props}
      >
        {children}
      </span>
    );
  },
);
IconBadge.displayName = 'IconBadge';

export { IconBadge };
