'use client';

import * as React from 'react';
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { cn } from '../../utils/cn';
import {
  segmentedControlItemVariants,
  segmentedControlVariants,
  type SegmentedControlSize,
} from './segmentedControlVariants';

export interface SegmentedControlOption<T extends string = string> {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps<T extends string = string>
  extends Omit<
    React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>,
    'type' | 'value' | 'defaultValue' | 'onValueChange' | 'children'
  > {
  /** Exclusive options to display (recommended: 2–5 items). */
  options: readonly SegmentedControlOption<T>[];
  /** Controlled selected value. */
  value?: T;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: T;
  /** Called when the selected option changes. Never emits an empty string. */
  onValueChange?: (value: T) => void;
  /** Control height (`sm` = 32px, `md` = 44px touch target). @default 'md' */
  size?: SegmentedControlSize;
  /** Stretches the control and distributes options equally. @default false */
  fullWidth?: boolean;
}

function SegmentedControlInner<T extends string = string>(
  {
    options,
    value: valueProp,
    defaultValue,
    onValueChange,
    size = 'md',
    fullWidth = false,
    className,
    ...props
  }: SegmentedControlProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  const [value, setValue] = useControllableState<string>({
    prop: valueProp,
    defaultProp: defaultValue ?? '',
    onChange: (next) => {
      if (next) onValueChange?.(next as T);
    },
  });

  return (
    <ToggleGroupPrimitive.Root
      {...props}
      ref={ref}
      type="single"
      value={value}
      onValueChange={(next) => {
        if (next) setValue(next);
      }}
      className={cn(segmentedControlVariants({ fullWidth }), className)}
    >
      {options.map((option) => (
        <ToggleGroupPrimitive.Item
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          className={segmentedControlItemVariants({ size, fullWidth })}
        >
          {option.icon !== undefined && option.icon !== null && (
            <span aria-hidden="true" className="inline-flex shrink-0 items-center">
              {option.icon}
            </span>
          )}
          {option.label}
        </ToggleGroupPrimitive.Item>
      ))}
    </ToggleGroupPrimitive.Root>
  );
}

const SegmentedControl = React.forwardRef(SegmentedControlInner) as <T extends string = string>(
  props: SegmentedControlProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;

(SegmentedControl as React.ComponentType).displayName = 'SegmentedControl';

export { SegmentedControl };
