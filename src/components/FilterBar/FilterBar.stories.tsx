import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within, fn } from 'storybook/test';
import { FilterBar } from './FilterBar';

const meta: Meta<typeof FilterBar> = {
  title: 'Navigation/FilterBar',
  component: FilterBar,
  tags: ['autodocs'],
  args: {
    searchPlaceholder: 'Search transactions...',
    resultCount: 12,
    activeFilters: [
      { id: 'type', label: 'Type: Expense', onRemove: fn() },
      { id: 'month', label: 'Month: December', onRemove: fn() },
    ],
    onClearAll: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof FilterBar>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByText('12 results')).toBeInTheDocument();
    expect(canvas.getByText('Type: Expense')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Clear filters' }));
    expect(args.onClearAll).toHaveBeenCalledTimes(1);
  },
};
