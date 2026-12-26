'use client';

import * as React from 'react';

export interface UseKeyboardShortcutOptions {
  /** Key to match against `event.key` (case-insensitive). */
  key: string;
  /** Require `event.ctrlKey`. */
  ctrl?: boolean;
  /** Require `event.metaKey`. */
  meta?: boolean;
  /** Require `event.altKey`. */
  alt?: boolean;
  /** Require `event.shiftKey`. */
  shift?: boolean;
  /** Cross-platform primary modifier: matches `event.metaKey || event.ctrlKey`. */
  mod?: boolean;
  /** Whether the shortcut listener is active. @default true */
  enabled?: boolean;
  /** Call `event.preventDefault()` when the shortcut matches. @default true */
  preventDefault?: boolean;
  /** Allow firing when focus is inside an editable element. @default false */
  allowInEditable?: boolean;
  /** Allow firing when a modal dialog (`[role="dialog"][aria-modal="true"]`) is open. @default false */
  allowInModal?: boolean;
  /** Optional event target. Defaults to `window`. */
  target?: EventTarget | null;
}

function isEditableElement(node: EventTarget | null): boolean {
  if (!(node instanceof Element)) return false;
  const tag = node.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') {
    return true;
  }
  if (node instanceof HTMLElement && node.isContentEditable) {
    return true;
  }
  const contentEditable = node.getAttribute('contenteditable');
  return contentEditable !== null && contentEditable.toLowerCase() !== 'false';
}

function hasOpenModalDialog(): boolean {
  if (typeof document === 'undefined') return false;
  return Boolean(document.querySelector('[role="dialog"][aria-modal="true"]'));
}

export function useKeyboardShortcut(
  {
    key,
    ctrl,
    meta,
    alt,
    shift,
    mod,
    enabled = true,
    preventDefault = true,
    allowInEditable = false,
    allowInModal = false,
    target,
  }: UseKeyboardShortcutOptions,
  handler: (event: KeyboardEvent) => void,
): void {
  const handlerRef = React.useRef(handler);
  React.useEffect(() => {
    handlerRef.current = handler;
  });

  React.useEffect(() => {
    if (!enabled) return;

    const eventTarget: EventTarget | null =
      target !== undefined ? target : typeof window !== 'undefined' ? window : null;
    if (!eventTarget) return;

    const listener = (event: Event) => {
      if (!(event instanceof KeyboardEvent)) return;

      if (!allowInEditable) {
        if (
          isEditableElement(event.target) ||
          (typeof document !== 'undefined' && isEditableElement(document.activeElement))
        ) {
          return;
        }
      }

      if (!allowInModal && hasOpenModalDialog()) {
        return;
      }

      if (event.key.toLowerCase() !== key.toLowerCase()) {
        return;
      }

      if (mod) {
        if (!(event.metaKey || event.ctrlKey)) return;
      } else {
        if (ctrl !== undefined && event.ctrlKey !== ctrl) return;
        if (meta !== undefined && event.metaKey !== meta) return;
      }

      if (alt !== undefined && event.altKey !== alt) return;
      if (shift !== undefined && event.shiftKey !== shift) return;

      if (preventDefault) {
        event.preventDefault();
      }

      handlerRef.current(event);
    };

    eventTarget.addEventListener('keydown', listener);
    return () => {
      eventTarget.removeEventListener('keydown', listener);
    };
  }, [
    key,
    ctrl,
    meta,
    alt,
    shift,
    mod,
    enabled,
    preventDefault,
    allowInEditable,
    allowInModal,
    target,
  ]);
}
