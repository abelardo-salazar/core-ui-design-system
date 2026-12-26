'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { Button, type ButtonProps } from '../Button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../Dialog';

export type ConfirmDialogTone = 'destructive' | 'warning' | 'primary';

export interface ConfirmDialogSecondaryAction {
  /** Visible label for the secondary action button (e.g. "Archivar en su lugar"). */
  label: string;
  /** Click handler for the secondary action. */
  onClick: () => void;
  /** Visual variant for the secondary action button. @default 'ghost' */
  variant?: ButtonProps['variant'];
  /** Disables this action independently of `isPending`. */
  disabled?: boolean;
}

export interface ConfirmDialogProps {
  /** Controlled open state. */
  open: boolean;
  /** Called when the dialog requests to open or close. Blocked while `isPending` is `true`. */
  onOpenChange: (open: boolean) => void;
  /** Dialog heading. */
  title: string;
  /** Optional body description. */
  description?: string;
  /** Semantic tone for the confirm action. @default 'primary' */
  tone?: ConfirmDialogTone;
  /** Label for the confirm button. @default 'Confirmar' */
  confirmLabel?: string;
  /** Label for the cancel button. @default 'Cancelar' */
  cancelLabel?: string;
  /** Label shown on the confirm button while `isPending` is `true`. @default 'Procesando...' */
  pendingLabel?: string;
  /** Disables all actions and blocks accidental dismissal while an async action is running. @default false */
  isPending?: boolean;
  /** Inline error message rendered with `role="alert"`. */
  errorMessage?: string;
  /** Optional alternative action rendered alongside cancel/confirm (e.g. archive instead of delete). */
  secondaryAction?: ConfirmDialogSecondaryAction;
  /** Called when the user presses the confirm button. */
  onConfirm: () => void;
  /** Renders as a bottom-sheet on mobile (`< sm`) via `DialogContent`. @default false */
  adaptive?: boolean;
  /** Optional extra classes on `DialogContent`. */
  className?: string;
  /** Optional extra content rendered between description and error message. */
  children?: React.ReactNode;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  tone = 'primary',
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  pendingLabel = 'Procesando...',
  isPending = false,
  errorMessage,
  secondaryAction,
  onConfirm,
  adaptive = false,
  className,
  children,
}: ConfirmDialogProps) {
  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending && !nextOpen) {
      return;
    }
    onOpenChange(nextOpen);
  };

  const preventCloseWhilePending = (event: Event) => {
    if (isPending) {
      event.preventDefault();
    }
  };

  const confirmVariant: ButtonProps['variant'] = tone === 'destructive' ? 'destructive' : 'primary';
  const confirmClassName =
    tone === 'warning'
      ? 'bg-warning text-warning-content hover:bg-warning/90 focus-visible:ring-warning'
      : undefined;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        adaptive={adaptive}
        className={cn(className)}
        onEscapeKeyDown={preventCloseWhilePending}
        onPointerDownOutside={preventCloseWhilePending}
        onInteractOutside={preventCloseWhilePending}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? <DialogDescription>{description}</DialogDescription> : null}
        </DialogHeader>

        {children}

        {errorMessage ? (
          <div
            role="alert"
            className="rounded-md border border-error/40 bg-error/10 px-3 py-2 text-sm text-base-content"
          >
            {errorMessage}
          </div>
        ) : null}

        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)} disabled={isPending}>
            {cancelLabel}
          </Button>
          {secondaryAction ? (
            <Button
              variant={secondaryAction.variant ?? 'ghost'}
              onClick={secondaryAction.onClick}
              disabled={isPending || secondaryAction.disabled}
            >
              {secondaryAction.label}
            </Button>
          ) : null}
          <Button
            variant={confirmVariant}
            className={confirmClassName}
            onClick={onConfirm}
            disabled={isPending}
            aria-busy={isPending || undefined}
          >
            {isPending ? pendingLabel : confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
