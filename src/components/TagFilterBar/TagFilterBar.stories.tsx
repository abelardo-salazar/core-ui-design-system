import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { TagFilterBar, type TagFilterBarProps } from './TagFilterBar';
import type { TagOption } from '../TagChip';

const SAMPLE_TAGS: TagOption[] = [
  { id: 'food', label: 'Comida', color: '#f97316' },
  { id: 'transport', label: 'Transporte', color: '#3b82f6' },
  { id: 'health', label: 'Salud', color: '#10b981' },
  { id: 'leisure', label: 'Ocio', color: '#a855f7' },
];

const meta: Meta<typeof TagFilterBar> = {
  title: 'Navigation/TagFilterBar',
  component: TagFilterBar,
  tags: ['autodocs'],
  args: {
    tags: SAMPLE_TAGS,
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof TagFilterBar>;

function SingleSelectDemo(args: TagFilterBarProps) {
  const [value, setValue] = React.useState<string | string[] | null>(null);
  return (
    <TagFilterBar
      {...args}
      mode="single"
      value={value}
      onChange={(next) => {
        setValue(next);
        args.onChange?.(next);
      }}
    />
  );
}

function MultipleSelectDemo(args: TagFilterBarProps) {
  const [value, setValue] = React.useState<string | string[] | null>(['food']);
  return (
    <TagFilterBar
      {...args}
      mode="multiple"
      value={value}
      onChange={(next) => {
        setValue(next);
        args.onChange?.(next);
      }}
    />
  );
}

export const SingleSelect: Story = {
  render: (args) => <SingleSelectDemo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const allBtn = canvas.getByRole('button', { name: 'Todas' });
    const foodBtn = canvas.getByRole('button', { name: 'Comida' });

    expect(allBtn).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(foodBtn);
    expect(args.onChange).toHaveBeenLastCalledWith('food');
    expect(foodBtn).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(allBtn);
    expect(args.onChange).toHaveBeenLastCalledWith(null);
    expect(allBtn).toHaveAttribute('aria-pressed', 'true');
  },
};

export const MultipleSelect: Story = {
  render: (args) => <MultipleSelectDemo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Salud' }));
    expect(args.onChange).toHaveBeenLastCalledWith(['food', 'health']);
    await userEvent.click(canvas.getByRole('button', { name: 'Todas' }));
    expect(args.onChange).toHaveBeenLastCalledWith([]);
  },
};

export const WithoutAllOption: Story = {
  args: {
    showAllOption: false,
    value: 'transport',
  },
};
