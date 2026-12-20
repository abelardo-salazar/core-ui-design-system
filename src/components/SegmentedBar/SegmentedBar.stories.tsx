import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { SegmentedBar } from './SegmentedBar';

const meta: Meta<typeof SegmentedBar> = {
  title: 'Data Display/SegmentedBar',
  component: SegmentedBar,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Monthly budget allocation',
    segments: [
      { id: 'housing', label: 'Housing', value: 50, tone: 'primary' },
      { id: 'food', label: 'Food', value: 30, tone: 'success' },
      { id: 'savings', label: 'Savings', value: 20, tone: 'info' },
    ],
    showLegend: true,
  },
};

export default meta;
type Story = StoryObj<typeof SegmentedBar>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole('group', { name: 'Monthly budget allocation' })).toBeInTheDocument();
    expect(canvas.getAllByRole('progressbar')).toHaveLength(3);
    expect(canvas.getByText('Housing')).toBeInTheDocument();
    expect(canvas.getByText('50%')).toBeInTheDocument();
  },
};

export const CustomColorsAndFormatter: Story = {
  args: {
    formatValue: (val, pct) => `$${val} (${Math.round(pct)}%)`,
    segments: [
      { id: 'a', label: 'Fixed', value: 600, color: '#0ea5e9' },
      { id: 'b', label: 'Variable', value: 400, color: '#f59e0b' },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByText('$600 (60%)')).toBeInTheDocument();
    expect(canvas.getByText('$400 (40%)')).toBeInTheDocument();
  },
};
