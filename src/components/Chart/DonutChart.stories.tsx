import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { DonutChart } from './DonutChart';

const meta: Meta<typeof DonutChart> = {
  title: 'Data Display/DonutChart',
  component: DonutChart,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Spending by category',
    centerValue: '$1,200',
    centerLabel: 'Total',
    formatValue: (v) => `$${v}`,
    data: [
      { id: 'housing', label: 'Housing', value: 600 },
      { id: 'food', label: 'Food', value: 360 },
      { id: 'transport', label: 'Transport', value: 240 },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof DonutChart>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByTestId('donut-center')).toHaveTextContent('$1,200');
    expect(canvas.getByTestId('donut-center')).toHaveTextContent('Total');
    expect(canvas.getByText('Housing')).toBeInTheDocument();
    expect(canvas.getByText('$600')).toBeInTheDocument();
  },
};
