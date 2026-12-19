import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ColorPicker } from './ColorPicker';

const meta: Meta<typeof ColorPicker> = {
  title: 'Components/ColorPicker',
  component: ColorPicker,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof ColorPicker>;

export const Default: Story = {
  args: {
    'aria-label': 'Etiqueta de color',
    defaultValue: 'primary',
    onValueChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Etiqueta de color' });
    const primary = within(group).getByRole('button', { name: 'Primary' });
    const success = within(group).getByRole('button', { name: 'Success' });

    await expect(primary).toHaveAttribute('aria-pressed', 'true');
    await expect(primary.className.split(' ')).toContain('h-11');
    await expect(primary.className.split(' ')).toContain('w-11');

    await userEvent.click(success);
    await expect(success).toHaveAttribute('aria-pressed', 'true');
    await expect(primary).toHaveAttribute('aria-pressed', 'false');
    await expect(args.onValueChange).toHaveBeenCalledWith('success');
  },
};

export const Disabled: Story = {
  args: {
    'aria-label': 'Color deshabilitado',
    defaultValue: 'accent',
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole('button');
    for (const button of buttons) {
      await expect(button).toBeDisabled();
    }
  },
};
