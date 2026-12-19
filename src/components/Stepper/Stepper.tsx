'use client';

import * as React from 'react';
import { CheckIcon, Cross2Icon } from '@radix-ui/react-icons';
import { cn } from '../../utils/cn';

export type StepperOrientation = 'horizontal' | 'vertical';
export type StepperItemStatus = 'completed' | 'current' | 'upcoming' | 'error';

interface StepperContextValue {
  orientation: StepperOrientation;
  onStepClick?: (step: number) => void;
}

const StepperContext = React.createContext<StepperContextValue>({
  orientation: 'horizontal',
});

function useStepper() {
  return React.useContext(StepperContext);
}

export interface StepperProps extends React.OlHTMLAttributes<HTMLOListElement> {
  /** Layout direction of the step sequence. @default 'horizontal' */
  orientation?: StepperOrientation;
  /** Optional handler invoked with the step number when a step is clicked. */
  onStepClick?: (step: number) => void;
}

/**
 * Multi-step progress indicator supporting horizontal and vertical layouts,
 * status markers (`completed`, `current`, `upcoming`, `error`), and optional clickable steps.
 */
const Stepper = React.forwardRef<HTMLOListElement, StepperProps>(
  ({ orientation = 'horizontal', onStepClick, className, children, ...props }, ref) => {
    const contextValue = React.useMemo(
      () => ({ orientation, onStepClick }),
      [orientation, onStepClick],
    );

    return (
      <StepperContext.Provider value={contextValue}>
        <ol
          ref={ref}
          data-orientation={orientation}
          className={cn(
            'flex',
            orientation === 'horizontal' ? 'w-full flex-row items-start' : 'flex-col gap-0',
            className,
          )}
          {...props}
        >
          {children}
        </ol>
      </StepperContext.Provider>
    );
  },
);
Stepper.displayName = 'Stepper';

export interface StepperItemProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> {
  /** 1-based step index or label number. */
  step: number;
  /** Short title describing the step. */
  title: React.ReactNode;
  /** Optional helper description below the title. */
  description?: React.ReactNode;
  /** Visual and semantic state of the step. @default 'upcoming' */
  status?: StepperItemStatus;
  /** Optional custom icon replacing the default indicator. */
  icon?: React.ReactNode;
  /** Per-item click handler (overrides parent `Stepper` `onStepClick`). */
  onStepClick?: () => void;
  /** Disables clicking for this step. @default false */
  disabled?: boolean;
}

const indicatorStatusClasses: Record<StepperItemStatus, string> = {
  completed: 'border-success bg-success text-success-content',
  current: 'border-primary bg-primary text-primary-content',
  upcoming: 'border-base-300 bg-base-100 text-base-content/70',
  error: 'border-error bg-error text-error-content',
};

const StepperItem = React.forwardRef<HTMLLIElement, StepperItemProps>(
  (
    {
      step,
      title,
      description,
      status = 'upcoming',
      icon,
      onStepClick: itemOnStepClick,
      disabled = false,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const { orientation, onStepClick: parentOnStepClick } = useStepper();
    const isHorizontal = orientation === 'horizontal';
    const isClickable = Boolean(itemOnStepClick || parentOnStepClick);

    const handleClick = () => {
      if (disabled) return;
      if (itemOnStepClick) {
        itemOnStepClick();
      } else {
        parentOnStepClick?.(step);
      }
    };

    const indicatorContent =
      icon !== undefined && icon !== null ? (
        icon
      ) : status === 'completed' ? (
        <CheckIcon aria-hidden="true" className="h-4 w-4" />
      ) : status === 'error' ? (
        <Cross2Icon aria-hidden="true" className="h-4 w-4" />
      ) : (
        <span className="text-xs font-semibold tabular-nums">{step}</span>
      );

    const headerBody = (
      <>
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
            indicatorStatusClasses[status],
          )}
        >
          {indicatorContent}
        </span>
        <span
          className={cn(
            'flex min-w-0 flex-col',
            isHorizontal ? 'items-center text-center' : 'text-left',
          )}
        >
          <span
            className={cn(
              'text-sm font-medium',
              status === 'current'
                ? 'text-primary'
                : status === 'error'
                  ? 'text-error'
                  : status === 'completed'
                    ? 'text-base-content'
                    : 'text-base-content/70',
            )}
          >
            {title}
          </span>
          {description !== undefined && description !== null && (
            <span className="text-xs text-base-content/70">{description}</span>
          )}
        </span>
      </>
    );

    return (
      <li
        ref={ref}
        data-status={status}
        aria-current={status === 'current' ? 'step' : undefined}
        className={cn(
          'relative flex',
          isHorizontal
            ? 'flex-1 flex-col items-center px-2 last:after:hidden after:absolute after:top-4 after:left-[calc(50%+1.25rem)] after:right-[calc(-50%+1.25rem)] after:h-0.5 after:content-[""]'
            : 'flex-col pb-6 last:pb-0 last:after:hidden after:absolute after:top-9 after:bottom-0 after:left-4 after:w-0.5 after:-translate-x-1/2 after:content-[""]',
          status === 'completed' ? 'after:bg-success' : 'after:bg-base-300',
          className,
        )}
        {...props}
      >
        {isClickable ? (
          <button
            type="button"
            disabled={disabled}
            onClick={handleClick}
            className={cn(
              'group relative z-10 flex min-h-11 cursor-pointer select-none items-center gap-3 rounded-md px-2 py-1 transition-colors [-webkit-tap-highlight-color:transparent] hover:bg-base-200 enabled:active:bg-base-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50',
              isHorizontal ? 'flex-col gap-2' : 'w-full flex-row text-left',
            )}
          >
            {headerBody}
          </button>
        ) : (
          <div
            className={cn(
              'relative z-10 flex min-h-11 items-center gap-3',
              isHorizontal ? 'flex-col gap-2' : 'flex-row',
            )}
          >
            {headerBody}
          </div>
        )}
        {children}
      </li>
    );
  },
);
StepperItem.displayName = 'StepperItem';

export type StepperContentProps = React.HTMLAttributes<HTMLDivElement>;

const StepperContent = React.forwardRef<HTMLDivElement, StepperContentProps>(
  ({ className, ...props }, ref) => {
    const { orientation } = useStepper();

    return (
      <div
        ref={ref}
        className={cn(
          'text-sm text-base-content/80',
          orientation === 'vertical' ? 'mt-2 ml-11' : 'mt-2 w-full text-center',
          className,
        )}
        {...props}
      />
    );
  },
);
StepperContent.displayName = 'StepperContent';

export { Stepper, StepperItem, StepperContent };
