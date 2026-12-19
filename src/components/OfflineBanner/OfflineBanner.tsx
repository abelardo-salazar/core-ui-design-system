import * as React from 'react';
import { cn } from '../../utils/cn';
import { Banner, type BannerProps } from '../Banner';
import { Button } from '../Button';

export type OfflineBannerTone = 'offline' | 'cached' | 'degraded';

const VARIANT_BY_TONE: Record<OfflineBannerTone, NonNullable<BannerProps['variant']>> = {
  offline: 'warning',
  cached: 'info',
  degraded: 'error',
};

const DEFAULT_TITLE_BY_TONE: Record<OfflineBannerTone, string> = {
  offline: 'You are offline',
  cached: 'Showing cached data',
  degraded: 'Connection degraded',
};

export interface OfflineBannerProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'title'
> {
  /** Operational state tone. @default 'offline' */
  tone?: OfflineBannerTone;
  /** Primary status message. Defaults to a tone-specific message. */
  title?: React.ReactNode;
  /** Optional secondary detail (e.g. last sync time or affected device). */
  description?: React.ReactNode;
  /** Controls visibility. When `false`, renders `null`. @default true */
  visible?: boolean;
  /** Optional retry callback; renders a retry button when provided. */
  onRetry?: () => void;
  /** Label for the retry button. @default 'Retry' */
  retryLabel?: string;
  /** Shows loading spinner on the retry button. @default false */
  isRetrying?: boolean;
  /** Custom action slot rendered alongside or instead of the default retry button. */
  action?: React.ReactNode;
  /** Replaces the default tone icon. Pass `null` or `false` to hide it. */
  icon?: React.ReactNode;
  /** Live region politeness. @default 'polite' */
  live?: 'polite' | 'assertive' | 'off';
}

/**
 * Accessible status banner for offline, cached/partial data, or degraded hardware/service
 * connectivity, with parity to `@abelardo-salazar/core-ui-native`.
 * Server-safe: no hooks, no `'use client'`.
 */
const OfflineBanner = React.forwardRef<HTMLDivElement, OfflineBannerProps>(
  (
    {
      tone = 'offline',
      title,
      description,
      visible = true,
      onRetry,
      retryLabel = 'Retry',
      isRetrying = false,
      action,
      icon,
      live = 'polite',
      className,
      ...props
    },
    ref,
  ) => {
    if (!visible) return null;

    const resolvedTitle = title ?? DEFAULT_TITLE_BY_TONE[tone];
    const resolvedAction =
      action !== undefined ? (
        action
      ) : onRetry ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          isLoading={isRetrying}
          onClick={onRetry}
        >
          {retryLabel}
        </Button>
      ) : undefined;

    return (
      <Banner
        ref={ref}
        variant={VARIANT_BY_TONE[tone]}
        live={live}
        icon={icon}
        action={resolvedAction}
        className={cn(className)}
        {...props}
      >
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2">
          <span className="font-medium text-base-content">{resolvedTitle}</span>
          {description !== undefined && description !== null && (
            <span className="text-base-content/75">{description}</span>
          )}
        </div>
      </Banner>
    );
  },
);
OfflineBanner.displayName = 'OfflineBanner';

export { OfflineBanner };
