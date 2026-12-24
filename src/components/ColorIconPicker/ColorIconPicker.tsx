'use client';

import * as React from 'react';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { cn } from '../../utils/cn';
import { ColorPicker, DEFAULT_COLOR_SWATCHES, type ColorPickerOption } from '../ColorPicker';
import { IconPicker, type IconPickerColumns, type IconPickerOption } from '../IconPicker';

export interface ColorIconPickerProps extends React.HTMLAttributes<HTMLDivElement> {
  colors?: readonly ColorPickerOption[];
  icons: readonly IconPickerOption[];
  color?: string;
  defaultColor?: string;
  onColorChange?: (color: string) => void;
  icon?: string;
  defaultIcon?: string;
  onIconChange?: (icon: string) => void;
  columns?: IconPickerColumns;
  fullWidth?: boolean;
  scrollable?: boolean;
  colorLabel?: string;
  iconLabel?: string;
  showPreview?: boolean;
  disabled?: boolean;
}

/**
 * Composite picker combining `ColorPicker` and `IconPicker` with an optional
 * live badge preview (parity with `@abelardo-salazar/core-ui-native`).
 */
const ColorIconPicker = React.forwardRef<HTMLDivElement, ColorIconPickerProps>(
  (
    {
      colors = DEFAULT_COLOR_SWATCHES,
      icons,
      color: colorProp,
      defaultColor,
      onColorChange,
      icon: iconProp,
      defaultIcon,
      onIconChange,
      columns = 4,
      fullWidth = false,
      scrollable = false,
      colorLabel = 'Color',
      iconLabel = 'Icon',
      showPreview = true,
      disabled = false,
      className,
      ...props
    },
    ref,
  ) => {
    const [color, setColor] = useControllableState<string>({
      prop: colorProp,
      defaultProp: defaultColor ?? colors[0]?.value ?? '',
      onChange: onColorChange,
    });

    const [icon, setIcon] = useControllableState<string>({
      prop: iconProp,
      defaultProp: defaultIcon ?? icons[0]?.value ?? '',
      onChange: onIconChange,
    });

    const activeColor = colors.find((c) => c.value === color) ?? colors[0];
    const activeIcon = icons.find((i) => i.value === icon) ?? icons[0];

    return (
      <div ref={ref} className={cn('flex flex-col gap-4', className)} {...props}>
        {showPreview && (
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className={cn(
                'inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-sm [&_svg]:h-6 [&_svg]:w-6',
                activeColor?.swatchClassName ?? 'bg-base-200 text-base-content',
              )}
            >
              {activeIcon?.icon}
            </div>
            <div className="text-sm">
              <div className="font-medium text-base-content">{activeIcon?.label ?? 'Preview'}</div>
              <div className="text-xs text-base-content/65">{activeColor?.label}</div>
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <div className="text-xs font-medium text-base-content/80">{colorLabel}</div>
          <ColorPicker
            colors={colors}
            value={color}
            onValueChange={setColor}
            fullWidth={fullWidth}
            scrollable={scrollable}
            aria-label={colorLabel}
            disabled={disabled}
          />
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-medium text-base-content/80">{iconLabel}</div>
          <IconPicker
            icons={icons}
            value={icon}
            onValueChange={setIcon}
            columns={columns}
            fullWidth={fullWidth}
            scrollable={scrollable}
            aria-label={iconLabel}
            disabled={disabled}
          />
        </div>
      </div>
    );
  },
);

ColorIconPicker.displayName = 'ColorIconPicker';

export { ColorIconPicker };
