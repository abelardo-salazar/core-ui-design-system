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

export const FullWidthInModal: Story = {
  args: {
    'aria-label': 'Color en modal',
    fullWidth: true,
    defaultValue: 'primary',
    onValueChange: fn(),
  },
  render: (args) => (
    <div className="w-[360px] rounded-lg border border-base-300 bg-base-100 p-4 shadow-sm">
      <div className="mb-3 text-sm font-medium text-base-content">Color de etiqueta</div>
      <ColorPicker {...args} />
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Color en modal' });
    const groupClasses = group.className.split(' ');
    const primary = within(group).getByRole('button', { name: 'Primary' });
    const success = within(group).getByRole('button', { name: 'Success' });

    await expect(groupClasses).toContain('grid');
    await expect(groupClasses).toContain('w-full');
    await expect(groupClasses).toContain('justify-items-center');
    await expect(groupClasses).toContain('grid-cols-[repeat(auto-fit,minmax(2.75rem,1fr))]');
    await expect(groupClasses).not.toContain('flex');

    for (const button of within(group).getAllByRole('button')) {
      const buttonClasses = button.className.split(' ');
      await expect(buttonClasses).toContain('h-11');
      await expect(buttonClasses).toContain('w-11');
    }

    await userEvent.click(success);
    await expect(success).toHaveAttribute('aria-pressed', 'true');
    await expect(primary).toHaveAttribute('aria-pressed', 'false');
    await expect(args.onValueChange).toHaveBeenCalledWith('success');
  },
};

export const FullWidthWithColumns: Story = {
  args: {
    'aria-label': 'Color con 4 columnas',
    fullWidth: true,
    columns: 4,
    defaultValue: 'info',
    onValueChange: fn(),
  },
  render: (args) => (
    <div className="w-[360px] rounded-lg border border-base-300 bg-base-100 p-4 shadow-sm">
      <div className="mb-3 text-sm font-medium text-base-content">Color (4 columnas)</div>
      <ColorPicker {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Color con 4 columnas' });
    const groupClasses = group.className.split(' ');

    await expect(groupClasses).toContain('grid');
    await expect(groupClasses).toContain('w-full');
    await expect(groupClasses).toContain('justify-items-center');
    await expect(groupClasses).toContain('grid-cols-4');

    for (const button of within(group).getAllByRole('button')) {
      const buttonClasses = button.className.split(' ');
      await expect(buttonClasses).toContain('h-11');
      await expect(buttonClasses).toContain('w-11');
    }
  },
};
