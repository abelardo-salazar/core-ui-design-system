'use client';

import * as React from 'react';
import { CheckCircledIcon, Cross2Icon } from '@radix-ui/react-icons';
import { cn } from '../../utils/cn';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Card';
import { Progress } from '../Progress';
import { Button } from '../Button';

export interface ChecklistStep {
  /** Unique identifier for the step. */
  id: string;
  /** Step title. */
  title: React.ReactNode;
  /** Optional helper description. */
  description?: React.ReactNode;
  /** Whether the step is completed. */
  completed: boolean;
  /** Label for the step action button/link. */
  actionLabel?: string;
  /** Click handler for the step action. */
  onAction?: () => void;
  /** Optional link target for the step action. */
  href?: string;
  /** Disables the step action button/link. */
  disabled?: boolean;
}

export interface ChecklistCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Card title. */
  title: React.ReactNode;
  /** Optional subtitle or summary. */
  description?: React.ReactNode;
  /** Ordered list of checklist steps. */
  steps: ChecklistStep[];
  /** Shows a dismiss button in the header. @default false */
  dismissible?: boolean;
  /** Called when the dismiss button is clicked. */
  onDismiss?: () => void;
  /** Accessible label for the dismiss button. @default 'Dismiss checklist' */
  dismissLabel?: string;
  /** Accessible label for the progress bar. */
  progressLabel?: string;
  /** Heading tag for the card title. @default 'h3' */
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

const ChecklistCard = React.forwardRef<HTMLDivElement, ChecklistCardProps>(
  (
    {
      title,
      description,
      steps,
      dismissible = false,
      onDismiss,
      dismissLabel = 'Dismiss checklist',
      progressLabel,
      as = 'h3',
      className,
      ...props
    },
    ref,
  ) => {
    const total = steps.length;
    const completedCount = steps.filter((s) => s.completed).length;
    const percentage = total > 0 ? Math.round((completedCount / total) * 100) : 0;

    return (
      <Card ref={ref} className={cn('w-full', className)} {...props}>
        <CardHeader className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2.5">
                <CardTitle as={as}>{title}</CardTitle>
                <span className="shrink-0 text-sm font-medium tabular-nums text-base-content/70">
                  {completedCount} / {total}
                </span>
              </div>
              {description != null && <CardDescription>{description}</CardDescription>}
            </div>

            {dismissible && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={dismissLabel}
                onClick={onDismiss}
                className="-mr-2 -mt-2 shrink-0 text-base-content/70 hover:text-base-content"
              >
                <Cross2Icon className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </div>

          <Progress
            value={percentage}
            variant={completedCount === total && total > 0 ? 'success' : 'primary'}
            aria-label={progressLabel ?? `${completedCount} of ${total} steps completed`}
          />
        </CardHeader>

        <CardContent>
          <ul className="divide-y divide-base-300">
            {steps.map((step) => {
              const hasAction = Boolean(step.actionLabel && (step.onAction || step.href));
              return (
                <li
                  key={step.id}
                  data-completed={step.completed ? 'true' : 'false'}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    {step.completed ? (
                      <CheckCircledIcon
                        className="mt-0.5 h-5 w-5 shrink-0 text-success"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 border-base-300"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          'text-sm font-medium',
                          step.completed
                            ? 'text-base-content/70 line-through'
                            : 'text-base-content',
                        )}
                      >
                        {step.title}
                      </p>
                      {step.description != null && (
                        <p className="mt-0.5 text-xs text-base-content/70">{step.description}</p>
                      )}
                    </div>
                  </div>

                  {hasAction && !step.completed && (
                    <div className="shrink-0">
                      {step.href ? (
                        <Button asChild variant="outline" size="sm" disabled={step.disabled}>
                          <a href={step.href} onClick={step.onAction}>
                            {step.actionLabel}
                          </a>
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={step.disabled}
                          onClick={step.onAction}
                        >
                          {step.actionLabel}
                        </Button>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    );
  },
);
ChecklistCard.displayName = 'ChecklistCard';

export { ChecklistCard };
