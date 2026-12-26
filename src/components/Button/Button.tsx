'use client';

import * as React from 'react';
import { Slot, Slottable } from '@radix-ui/react-slot';
import { ReloadIcon } from '@radix-ui/react-icons'; // Import the icon
import { type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { buttonVariants } from './buttonVariants';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** Puts the button in a busy, disabled state with a spinner (consistent with `DataTable` and `SearchBar`). */
  loading?: boolean;
  /** @deprecated Use `loading` instead. Kept for backwards compatibility until v1.0.0. */
  isLoading?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      shape,
      fullWidth,
      asChild = false,
      loading = false,
      isLoading = false,
      startIcon,
      endIcon,
      children,
      disabled,
      onClick,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button';
    // `classes` is computed ONCE and feeds both branches below (native and asChild), which is
    // why it's enough to destructure `shape` up here and pass it here: if it isn't destructured,
    // it spreads into `...props` and ends up as an HTML attribute `shape="pill"` in the DOM
    // instead of applying the class (same risk that already happened with `size` in Badge).
    const classes = cn(buttonVariants({ variant, size, shape, fullWidth, className }));
    const isBusy = Boolean(loading || isLoading);
    const isDisabled = isBusy || disabled;
    const spinnerClassName = cn(
      'h-4 w-4 animate-spin',
      size !== 'icon' && children != null && 'mr-2',
    );

    if (asChild) {
      const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        if (isDisabled) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        onClick?.(event);
      };

      return (
        <Comp
          className={cn(classes, isDisabled && 'pointer-events-none')}
          ref={ref}
          aria-disabled={isDisabled}
          aria-busy={isBusy || undefined}
          data-loading={isBusy || undefined}
          onClick={handleClick}
          {...props}
        >
          {isBusy && <ReloadIcon aria-hidden="true" className={spinnerClassName} />}
          {!isBusy && startIcon && (
            <span aria-hidden="true" className="mr-2">
              {startIcon}
            </span>
          )}
          <Slottable>{children}</Slottable>
          {!isBusy && endIcon && (
            <span aria-hidden="true" className="ml-2">
              {endIcon}
            </span>
          )}
        </Comp>
      );
    }

    return (
      <button
        className={classes}
        disabled={isDisabled}
        aria-busy={isBusy || undefined}
        data-loading={isBusy || undefined}
        onClick={onClick}
        ref={ref}
        {...props}
      >
        {isBusy && <ReloadIcon aria-hidden="true" className={spinnerClassName} />}
        {!isBusy && startIcon && (
          <span aria-hidden="true" className="mr-2">
            {startIcon}
          </span>
        )}
        {children}
        {!isBusy && endIcon && (
          <span aria-hidden="true" className="ml-2">
            {endIcon}
          </span>
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';

export { Button };
