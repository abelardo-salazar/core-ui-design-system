'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { Cross2Icon } from '@radix-ui/react-icons';
import { cn } from '../../utils/cn';
import { Button } from '../Button';

export type SpotlightPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface SpotlightTourStep {
  /** CSS selector or React ref pointing to the target element. */
  target: string | React.RefObject<HTMLElement | null>;
  /** Step title. */
  title: React.ReactNode;
  /** Step body content. */
  description: React.ReactNode;
  /** Preferred placement relative to the target. @default 'bottom' */
  placement?: SpotlightPlacement;
}

export interface SpotlightTourLabels {
  next?: string;
  prev?: string;
  finish?: string;
  skip?: string;
  close?: string;
  stepOf?: (current: number, total: number) => string;
}

export interface SpotlightTourProps {
  /** Ordered list of tour steps. */
  steps: SpotlightTourStep[];
  /** Whether the tour is open. */
  open: boolean;
  /** Called when open state changes (close, skip, or finish). */
  onOpenChange: (open: boolean) => void;
  /** Controlled active step index (0-based). */
  currentStep?: number;
  /** Called when the active step changes. */
  onStepChange?: (stepIndex: number) => void;
  /** Called when the user finishes the last step. */
  onComplete?: () => void;
  /** Padding around the highlighted target in px. @default 8 */
  spotlightPadding?: number;
  /** Accessible label for the tour dialog. @default 'Guided tour' */
  ariaLabel?: string;
  /** Customizable UI labels. */
  labels?: SpotlightTourLabels;
}

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const VIEWPORT_MARGIN = 12;
const TOOLTIP_GAP = 12;

function resolveTarget(target: SpotlightTourStep['target']): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  if (typeof target === 'string') {
    return document.querySelector<HTMLElement>(target);
  }
  return target.current;
}

function clamp(value: number, min: number, max: number): number {
  if (max < min) return min;
  return Math.min(Math.max(value, min), max);
}

function computeTooltipPosition(
  targetRect: Rect | null,
  cardSize: { width: number; height: number },
  preferred: SpotlightPlacement,
  pad: number,
): { top: number; left: number } {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 768;

  if (!targetRect) {
    return {
      top: clamp(
        (vh - cardSize.height) / 2,
        VIEWPORT_MARGIN,
        vh - cardSize.height - VIEWPORT_MARGIN,
      ),
      left: clamp(
        (vw - cardSize.width) / 2,
        VIEWPORT_MARGIN,
        vw - cardSize.width - VIEWPORT_MARGIN,
      ),
    };
  }

  const boxTop = targetRect.top - pad;
  const boxLeft = targetRect.left - pad;
  const boxRight = targetRect.left + targetRect.width + pad;
  const boxBottom = targetRect.top + targetRect.height + pad;
  const boxCenterX = targetRect.left + targetRect.width / 2;
  const boxCenterY = targetRect.top + targetRect.height / 2;

  const fitsBottom = boxBottom + TOOLTIP_GAP + cardSize.height + VIEWPORT_MARGIN <= vh;
  const fitsTop = boxTop - TOOLTIP_GAP - cardSize.height - VIEWPORT_MARGIN >= 0;
  const fitsRight = boxRight + TOOLTIP_GAP + cardSize.width + VIEWPORT_MARGIN <= vw;
  const fitsLeft = boxLeft - TOOLTIP_GAP - cardSize.width - VIEWPORT_MARGIN >= 0;

  const order: SpotlightPlacement[] =
    preferred === 'top'
      ? ['top', 'bottom', 'right', 'left']
      : preferred === 'left'
        ? ['left', 'right', 'bottom', 'top']
        : preferred === 'right'
          ? ['right', 'left', 'bottom', 'top']
          : ['bottom', 'top', 'right', 'left'];

  const chosen =
    order.find((p) => {
      if (p === 'bottom') return fitsBottom;
      if (p === 'top') return fitsTop;
      if (p === 'right') return fitsRight;
      return fitsLeft;
    }) ?? preferred;

  let top = 0;
  let left = 0;

  if (chosen === 'bottom') {
    top = boxBottom + TOOLTIP_GAP;
    left = boxCenterX - cardSize.width / 2;
  } else if (chosen === 'top') {
    top = boxTop - TOOLTIP_GAP - cardSize.height;
    left = boxCenterX - cardSize.width / 2;
  } else if (chosen === 'right') {
    top = boxCenterY - cardSize.height / 2;
    left = boxRight + TOOLTIP_GAP;
  } else {
    top = boxCenterY - cardSize.height / 2;
    left = boxLeft - TOOLTIP_GAP - cardSize.width;
  }

  return {
    top: clamp(top, VIEWPORT_MARGIN, vh - cardSize.height - VIEWPORT_MARGIN),
    left: clamp(left, VIEWPORT_MARGIN, vw - cardSize.width - VIEWPORT_MARGIN),
  };
}

const SpotlightTour: React.FC<SpotlightTourProps> = ({
  steps,
  open,
  onOpenChange,
  currentStep: controlledStep,
  onStepChange,
  onComplete,
  spotlightPadding = 8,
  ariaLabel = 'Guided tour',
  labels,
}) => {
  const [uncontrolledStep, setUncontrolledStep] = React.useState(0);
  const isControlled = controlledStep !== undefined;
  const activeIndex = clamp(
    isControlled ? controlledStep : uncontrolledStep,
    0,
    Math.max(0, steps.length - 1),
  );

  const cardRef = React.useRef<HTMLDivElement>(null);
  const previousFocusRef = React.useRef<HTMLElement | null>(null);
  const [targetRect, setTargetRect] = React.useState<Rect | null>(null);
  const [cardSize, setCardSize] = React.useState({ width: 320, height: 180 });

  const step = steps[activeIndex];

  const goToStep = React.useCallback(
    (nextIndex: number) => {
      const clamped = clamp(nextIndex, 0, steps.length - 1);
      if (!isControlled) {
        setUncontrolledStep(clamped);
      }
      onStepChange?.(clamped);
    },
    [isControlled, onStepChange, steps.length],
  );

  const handleClose = React.useCallback(() => {
    if (!isControlled) {
      setUncontrolledStep(0);
    }
    onOpenChange(false);
  }, [isControlled, onOpenChange]);

  const handleNext = React.useCallback(() => {
    if (activeIndex >= steps.length - 1) {
      if (!isControlled) {
        setUncontrolledStep(0);
      }
      onComplete?.();
      onOpenChange(false);
    } else {
      goToStep(activeIndex + 1);
    }
  }, [activeIndex, goToStep, isControlled, onComplete, onOpenChange, steps.length]);

  const handlePrev = React.useCallback(() => {
    if (activeIndex > 0) {
      goToStep(activeIndex - 1);
    }
  }, [activeIndex, goToStep]);

  // Focus management: save previous focus on open, focus dialog, restore on close
  React.useEffect(() => {
    if (!open) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const frame = requestAnimationFrame(() => {
      cardRef.current?.focus();
    });

    return () => {
      cancelAnimationFrame(frame);
      previousFocusRef.current?.focus();
    };
  }, [open]);

  // Measure target element & card size
  const measure = React.useCallback(() => {
    if (!open || !step) return;
    const el = resolveTarget(step.target);
    if (el) {
      const r = el.getBoundingClientRect();
      setTargetRect({ top: r.top, left: r.left, width: r.width, height: r.height });
    } else {
      setTargetRect(null);
    }
    if (cardRef.current) {
      setCardSize({
        width: cardRef.current.offsetWidth || 320,
        height: cardRef.current.offsetHeight || 180,
      });
    }
  }, [open, step]);

  React.useEffect(() => {
    if (!open || !step) return;
    const el = resolveTarget(step.target);
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    const frame = requestAnimationFrame(measure);

    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [open, step, measure]);

  // Keyboard navigation + focus trap
  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleClose();
      } else if (event.key === 'ArrowRight') {
        if (activeIndex < steps.length - 1) {
          event.preventDefault();
          goToStep(activeIndex + 1);
        }
      } else if (event.key === 'ArrowLeft') {
        if (activeIndex > 0) {
          event.preventDefault();
          goToStep(activeIndex - 1);
        }
      } else if (event.key === 'Tab' && cardRef.current) {
        const focusables = Array.from(
          cardRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, activeIndex, steps.length, goToStep, handleClose]);

  if (!open || !step || typeof document === 'undefined') {
    return null;
  }

  const pos = computeTooltipPosition(
    targetRect,
    cardSize,
    step.placement ?? 'bottom',
    spotlightPadding,
  );

  const isFirst = activeIndex === 0;
  const isLast = activeIndex === steps.length - 1;
  const stepText = labels?.stepOf
    ? labels.stepOf(activeIndex + 1, steps.length)
    : `${activeIndex + 1} / ${steps.length}`;

  return createPortal(
    <div className="fixed inset-0 z-50" aria-hidden={false}>
      {/* Interaction blocker */}
      <div className={cn('fixed inset-0', !targetRect && 'bg-neutral/60')} aria-hidden="true" />

      {/* Spotlight cutout */}
      {targetRect && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed rounded-box ring-2 ring-primary transition-all duration-200"
          style={{
            top: targetRect.top - spotlightPadding,
            left: targetRect.left - spotlightPadding,
            width: targetRect.width + spotlightPadding * 2,
            height: targetRect.height + spotlightPadding * 2,
            boxShadow: '0 0 0 9999px color-mix(in oklab, var(--color-neutral) 60%, transparent)',
          }}
        />
      )}

      {/* Tour popover card */}
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        tabIndex={-1}
        style={{ top: pos.top, left: pos.left }}
        className={cn(
          'fixed z-10 w-80 max-w-[calc(100vw-24px)] rounded-box border border-base-300 bg-base-100 p-4 text-base-content shadow-lg outline-none',
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="text-sm font-semibold text-base-content">{step.title}</div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={labels?.close ?? 'Close tour'}
            onClick={handleClose}
            className="-mr-2 -mt-2 h-8 w-8 shrink-0 text-base-content/70 hover:text-base-content"
          >
            <Cross2Icon className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-1.5 text-sm text-base-content/80">{step.description}</div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-xs font-medium tabular-nums text-base-content/70">{stepText}</span>

          <div className="flex items-center gap-1.5">
            {!isLast && (
              <Button type="button" variant="ghost" size="sm" onClick={handleClose}>
                {labels?.skip ?? 'Skip'}
              </Button>
            )}
            {!isFirst && (
              <Button type="button" variant="outline" size="sm" onClick={handlePrev}>
                {labels?.prev ?? 'Back'}
              </Button>
            )}
            <Button type="button" variant="primary" size="sm" onClick={handleNext}>
              {isLast ? (labels?.finish ?? 'Finish') : (labels?.next ?? 'Next')}
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
SpotlightTour.displayName = 'SpotlightTour';

export { SpotlightTour };
