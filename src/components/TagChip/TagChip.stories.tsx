import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { TagChip } from './TagChip';

const meta: Meta<typeof TagChip> = {
  title: 'Components/TagChip',
  component: TagChip,
  tags: ['autodocs'],
  args: {
    label: 'Design',
  },
};

export default meta;
type Story = StoryObj<typeof TagChip>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByText('Design')).toBeInTheDocument();
  },
};

export const WithColor: Story = {
  args: {
    label: 'Finance',
    color: '#10b981',
  },
};

export const Selected: Story = {
  args: {
    label: 'Urgent',
    color: '#ef4444',
    selected: true,
    onPressedChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('button', { name: 'Urgent' });
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(toggle);
    expect(args.onPressedChange).toHaveBeenCalledWith(false);
  },
};

export const Removable: Story = {
  args: {
    label: 'Travel',
    color: '#3b82f6',
    onRemove: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const removeButton = canvas.getByRole('button', { name: 'Remove Travel' });
    await userEvent.click(removeButton);
    expect(args.onRemove).toHaveBeenCalledTimes(1);
  },
};
