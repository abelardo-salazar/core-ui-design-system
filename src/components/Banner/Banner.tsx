import * as React from 'react';
import {
  CheckCircledIcon,
  Cross2Icon,
  CrossCircledIcon,
  ExclamationTriangleIcon,
  InfoCircledIcon,
} from '@radix-ui/react-icons';
import { type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { Button } from '../Button';
import { bannerIconVariants, bannerVariants } from './bannerVariants';

type BannerVariant = NonNullable<VariantProps<typeof bannerVariants>['variant']>;

const ROLE_BY_VARIANT: Record<BannerVariant, 'alert' | 'status'> = {
  info: 'status',
  success: 'status',
  neutral: 'status',
  warning: 'alert',
  error: 'alert',
};

const ROLE_BY_LIVE = {
  assertive: 'alert',
  polite: 'status',
  off: undefined,
} as const;

const DEFAULT_ICON_BY_VARIANT: Record<
  BannerVariant,
  React.ComponentType<React.ComponentProps<typeof InfoCircledIcon>>
> = {
  info: InfoCircledIcon,
  success: CheckCircledIcon,
  warning: ExclamationTriangleIcon,
  error: CrossCircledIcon,
  neutral: InfoCircledIcon,
};

export interface BannerProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof bannerVariants> {
  /**
   * Replaces the variant's default icon. Pass `null` or `false` to hide the icon.
   */
  icon?: React.ReactNode;
  /** Optional action element (e.g. a `Button` or link) rendered on the right. */
  action?: React.ReactNode;
  /** When provided, renders a 44×44px dismiss button calling `onDismiss`. */
  onDismiss?: () => void;
  /** Accessible label for the dismiss button. @default 'Dismiss' */
  dismissLabel?: string;
  /**
   * Overrides how the banner is announced: `assertive` -> `role="alert"`,
   * `polite` -> `role="status"`, `off` -> no role.
   */
  live?: keyof typeof ROLE_BY_LIVE;
}

/**
 * Full-width dismissible banner for global notices and operational threshold alerts.
 * Server-safe: no hooks, no `'use client'`.
 */
const Banner = React.forwardRef<HTMLDivElement, BannerProps>(
  (
    {
      className,
      variant = 'info',
      icon,
      action,
      onDismiss,
      dismissLabel = 'Dismiss',
      live,
      children,
      ...props
    },
    ref,
  ) => {
    const resolvedVariant = variant ?? 'info';
    const role = live ? ROLE_BY_LIVE[live] : ROLE_BY_VARIANT[resolvedVariant];
    const DefaultIcon = DEFAULT_ICON_BY_VARIANT[resolvedVariant];

    const resolvedIcon =
      icon !== undefined ? (
        icon
      ) : (
        <DefaultIcon className={cn(bannerIconVariants({ variant: resolvedVariant }))} aria-hidden />
      );

    return (
      <div
        ref={ref}
        role={role}
        aria-live={role === 'status' ? 'polite' : undefined}
        className={cn(bannerVariants({ variant: resolvedVariant }), className)}
        {...props}
      >
        {resolvedIcon}
        <div className="min-w-0 flex-1">{children}</div>
        {(action !== undefined && action !== null) || onDismiss ? (
          <div className="flex shrink-0 items-center gap-2">
            {action}
            {onDismiss ? (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={dismissLabel}
                onClick={onDismiss}
              >
                <Cross2Icon aria-hidden="true" />
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  },
);
Banner.displayName = 'Banner';

export { Banner };
