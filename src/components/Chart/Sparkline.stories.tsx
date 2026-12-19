import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';
import { Sparkline } from './Sparkline';

const meta: Meta<typeof Sparkline> = {
  title: 'Components/Chart/Sparkline',
  component: Sparkline,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-48">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Sparkline>;

export const Default: Story = {
  args: {
    data: [12, 18, 15, 24, 21, 30, 28, 36],
    'aria-label': 'Tendencia de ingresos semanales',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const svg = canvas.getByRole('img', { name: 'Tendencia de ingresos semanales' });
    await expect(svg).toBeInTheDocument();
    const paths = svg.querySelectorAll('path');
    await expect(paths).toHaveLength(1);
  },
};

export const AreaVariant: Story = {
  args: {
    data: [10, 14, 13, 19, 25, 22, 29, 34],
    variant: 'area',
    tone: 'success',
    'aria-label': 'Crecimiento mensual',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const svg = canvas.getByRole('img', { name: 'Crecimiento mensual' });
    const paths = svg.querySelectorAll('path');
    await expect(paths).toHaveLength(2);
  },
};

export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Sparkline data={[10, 15, 13, 22, 28]} tone="primary" aria-label="Primary" />
      <Sparkline data={[10, 14, 18, 22, 26]} tone="success" variant="area" aria-label="Success" />
      <Sparkline data={[26, 22, 18, 14, 10]} tone="error" variant="area" aria-label="Error" />
      <Sparkline data={[15, 20, 12, 18, 16]} tone="warning" aria-label="Warning" />
      <Sparkline data={[10, 10, 10, 10]} tone="neutral" aria-label="Flat neutral" />
    </div>
  ),
};

export const DecorativeAndEmpty: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Sparkline data={[4, 8, 6, 12]} data-testid="decorative-sparkline" />
      <Sparkline data={[]} data-testid="empty-sparkline" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const decorative = canvasElement.querySelector('[data-testid="decorative-sparkline"]');
    await expect(decorative).toHaveAttribute('aria-hidden', 'true');

    const empty = canvasElement.querySelector('[data-testid="empty-sparkline"]');
    await expect(empty?.querySelectorAll('path')).toHaveLength(0);
  },
};
