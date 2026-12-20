'use client';

import * as React from 'react';
import { CheckIcon, CopyIcon } from '@radix-ui/react-icons';
import { cn } from '../../utils/cn';
import { Button, type ButtonProps } from '../Button';

export interface CopyButtonProps extends Omit<ButtonProps, 'onClick' | 'value' | 'onCopy'> {
  /** Text written to the clipboard when clicked. */
  value: string;
  /** Optional text label shown in the idle state. */
  label?: React.ReactNode;
  /** Text label shown while copied. @default 'Copied' */
  copiedLabel?: React.ReactNode;
  /** Duration in milliseconds to display the copied feedback. @default 2000 */
  timeoutMs?: number;
  /** Callback fired after copying succeeds. */
  onCopy?: (value: string) => void;
  /** Callback fired if clipboard access fails. */
  onCopyError?: (error: unknown) => void;
}

/**
 * Button that copies `value` to the clipboard safely and shows transient
 * confirmation feedback (`CheckIcon` + `copiedLabel`).
 */
const CopyButton = React.forwardRef<HTMLButtonElement, CopyButtonProps>(
  (
    {
      value,
      label,
      copiedLabel = 'Copied',
      timeoutMs = 2000,
      onCopy,
      onCopyError,
      variant = 'outline',
      size = 'sm',
      className,
      'aria-label': ariaLabel,
      ...props
    },
    ref,
  ) => {
    const [copied, setCopied] = React.useState(false);
    const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    React.useEffect(() => {
      return () => {
        if (timerRef.current !== null) clearTimeout(timerRef.current);
      };
    }, []);

    const handleCopy = async () => {
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
        } else if (typeof document !== 'undefined') {
          const textarea = document.createElement('textarea');
          textarea.value = value;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        } else {
          throw new Error('Clipboard API unavailable');
        }

        setCopied(true);
        onCopy?.(value);
        if (timerRef.current !== null) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          setCopied(false);
          timerRef.current = null;
        }, timeoutMs);
      } catch (err) {
        onCopyError?.(err);
      }
    };

    const effectiveAriaLabel =
      ariaLabel ?? (label ? undefined : copied ? 'Copied' : 'Copy to clipboard');

    return (
      <Button
        ref={ref}
        type="button"
        variant={variant}
        size={size}
        onClick={handleCopy}
        aria-label={effectiveAriaLabel}
        className={cn('gap-1.5', className)}
        {...props}
      >
        {copied ? (
          <CheckIcon aria-hidden="true" className="h-4 w-4 text-success" />
        ) : (
          <CopyIcon aria-hidden="true" className="h-4 w-4" />
        )}
        {(copied || label) && (
          <span aria-live="polite">{copied ? copiedLabel : label}</span>
        )}
      </Button>
    );
  },
);

CopyButton.displayName = 'CopyButton';

export { CopyButton };
