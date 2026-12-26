import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { SegmentedBar, SegmentedProgressBar } from './SegmentedBar';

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

export const ColorClassNameFormattedAndFootnote: Story = {
  render: () => (
    <SegmentedProgressBar
      aria-label="Expense breakdown"
      showLegend
      footnote="Montos expresados en USD"
      segments={[
        {
          id: 'ops',
          label: 'Operación',
          value: 70,
          colorClassName: 'bg-emerald-500',
          formattedValue: '$7,000',
        },
        {
          id: 'mkt',
          label: 'Marketing',
          value: 30,
          colorClassName: 'bg-amber-500',
          formattedValue: '$3,000',
        },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole('group', { name: 'Expense breakdown' })).toBeInTheDocument();
    expect(canvas.getByText('$7,000')).toBeInTheDocument();
    expect(canvas.getByText('$3,000')).toBeInTheDocument();
    expect(canvas.getByText('Montos expresados en USD')).toBeInTheDocument();
  },
};

export const EmptyState: Story = {
  args: {
    segments: [],
    emptyMessage: 'Sin datos para este periodo.',
    footnote: 'Agrega movimientos para ver la distribución.',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByText('Sin datos para este periodo.')).toBeInTheDocument();
    expect(canvas.getByText('Agrega movimientos para ver la distribución.')).toBeInTheDocument();
    expect(canvas.queryByRole('progressbar')).not.toBeInTheDocument();
  },
};
