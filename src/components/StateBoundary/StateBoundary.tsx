import * as React from 'react';
import { cn } from '../../utils/cn';
import { Skeleton } from '../Skeleton';
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '../EmptyState';
import { Alert, AlertDescription, AlertTitle } from '../Alert';
import { Button } from '../Button';
import { OfflineBanner, type OfflineBannerTone } from '../OfflineBanner';

export type StateBoundaryStatus = 'ready' | 'loading' | 'empty' | 'error' | 'offline';

export interface StateBoundaryProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current view state. */
  status: StateBoundaryStatus;
  /** Content rendered when `status === 'ready'` (and also below `OfflineBanner` when `showChildrenWhenOffline` is true). */
  children: React.ReactNode;
  /** Custom fallback for `status === 'loading'`. */
  loadingFallback?: React.ReactNode;
  /** Number of skeleton rows rendered by default when loading. @default 3 */
  skeletonCount?: number;
  /** Custom fallback for `status === 'empty'`. */
  emptyFallback?: React.ReactNode;
  emptyIcon?: React.ReactNode;
  emptyTitle?: React.ReactNode;
  emptyDescription?: React.ReactNode;
  emptyAction?: React.ReactNode;
  emptySize?: 'sm' | 'md';
  /** Custom fallback for `status === 'error'`. */
  errorFallback?: React.ReactNode;
  errorTitle?: React.ReactNode;
  errorDescription?: React.ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  isRetrying?: boolean;
  /** Custom fallback for `status === 'offline'`. */
  offlineFallback?: React.ReactNode;
  offlineTone?: OfflineBannerTone;
  offlineTitle?: React.ReactNode;
  offlineDescription?: React.ReactNode;
  /** Whether to keep rendering `children` underneath the `OfflineBanner`. @default true */
  showChildrenWhenOffline?: boolean;
}

/**
 * Domain-agnostic view-state wrapper composing `Skeleton`, `EmptyState`, `Alert`,
 * and `OfflineBanner`. Server-safe: no hooks, no `'use client'`.
 */
const StateBoundary = React.forwardRef<HTMLDivElement, StateBoundaryProps>(
  (
    {
      status,
      children,
      loadingFallback,
      skeletonCount = 3,
      emptyFallback,
      emptyIcon,
      emptyTitle = 'No data available',
      emptyDescription,
      emptyAction,
      emptySize = 'md',
      errorFallback,
      errorTitle = 'Something went wrong',
      errorDescription,
      onRetry,
      retryLabel = 'Retry',
      isRetrying = false,
      offlineFallback,
      offlineTone = 'offline',
      offlineTitle,
      offlineDescription,
      showChildrenWhenOffline = true,
      className,
      ...props
    },
    ref,
  ) => {
    if (status === 'loading') {
      return (
        <div
          ref={ref}
          aria-busy="true"
          aria-live="polite"
          className={cn('w-full space-y-3', className)}
          {...props}
        >
          {loadingFallback ??
            Array.from({ length: skeletonCount }).map((_, idx) => (
              <Skeleton
                key={idx}
                className={cn('h-10 w-full', idx === skeletonCount - 1 && 'w-2/3')}
              />
            ))}
        </div>
      );
    }

    if (status === 'empty') {
      return (
        <div ref={ref} className={cn('w-full', className)} {...props}>
          {emptyFallback ?? (
            <EmptyState size={emptySize}>
              {emptyIcon && <EmptyStateIcon>{emptyIcon}</EmptyStateIcon>}
              <EmptyStateTitle>{emptyTitle}</EmptyStateTitle>
              {emptyDescription && (
                <EmptyStateDescription>{emptyDescription}</EmptyStateDescription>
              )}
              {emptyAction && <EmptyStateActions>{emptyAction}</EmptyStateActions>}
            </EmptyState>
          )}
        </div>
      );
    }

    if (status === 'error') {
      return (
        <div ref={ref} className={cn('w-full', className)} {...props}>
          {errorFallback ?? (
            <Alert variant="error">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <AlertTitle>{errorTitle}</AlertTitle>
                  {errorDescription && <AlertDescription>{errorDescription}</AlertDescription>}
                </div>
                {onRetry && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={onRetry}
                    isLoading={isRetrying}
                  >
                    {retryLabel}
                  </Button>
                )}
              </div>
            </Alert>
          )}
        </div>
      );
    }

    if (status === 'offline') {
      return (
        <div ref={ref} className={cn('w-full space-y-4', className)} {...props}>
          {offlineFallback ?? (
            <OfflineBanner
              tone={offlineTone}
              title={offlineTitle}
              description={offlineDescription}
              onRetry={onRetry}
              retryLabel={retryLabel}
              isRetrying={isRetrying}
            />
          )}
          {showChildrenWhenOffline && children}
        </div>
      );
    }

    return (
      <div ref={ref} className={cn('w-full', className)} {...props}>
        {children}
      </div>
    );
  },
);

StateBoundary.displayName = 'StateBoundary';

export { StateBoundary };
