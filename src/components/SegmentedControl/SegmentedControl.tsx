'use client';

import * as React from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { cn } from '../../utils/cn';
import {
  segmentedControlItemVariants,
  segmentedControlVariants,
  type SegmentedControlSize,
  type SegmentedControlTone,
} from './segmentedControlVariants';

export interface SegmentedControlOption<T extends string = string> {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
  tone?: SegmentedControlTone;
  disabled?: boolean;
}

export interface SegmentedControlProps<T extends string = string> extends Omit<
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>,
  'value' | 'defaultValue' | 'onValueChange' | 'children'
> {
  /** Exclusive options to display (recommended: 2–5 items). */
  options: readonly SegmentedControlOption<T>[];
  /** Controlled selected value. */
  value?: T;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: T;
  /** Called when the selected option changes. Never emits an empty string. */
  onValueChange?: (value: T) => void;
  /** Control height (`sm` = 32px desktop / 44px mobile, `md` = 44px touch target). @default 'md' */
  size?: SegmentedControlSize;
  /** Default semantic tone for the active option. @default 'default' */
  tone?: SegmentedControlTone;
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
    tone = 'default',
    fullWidth = false,
    className,
    orientation = 'horizontal',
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
    <RadioGroupPrimitive.Root
      {...props}
      ref={ref}
      orientation={orientation}
      value={value}
      onValueChange={(next) => {
        if (next) setValue(next);
      }}
      className={cn(segmentedControlVariants({ fullWidth }), className)}
    >
      {options.map((option) => (
        <RadioGroupPrimitive.Item
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          className={segmentedControlItemVariants({
            size,
            tone: option.tone ?? tone,
            fullWidth,
          })}
        >
          {option.icon !== undefined && option.icon !== null && (
            <span aria-hidden="true" className="inline-flex shrink-0 items-center">
              {option.icon}
            </span>
          )}
          {option.label}
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  );
}

const SegmentedControl = React.forwardRef(SegmentedControlInner) as <T extends string = string>(
  props: SegmentedControlProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;

(SegmentedControl as React.ComponentType).displayName = 'SegmentedControl';

export { SegmentedControl };
