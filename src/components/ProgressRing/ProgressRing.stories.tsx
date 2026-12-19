import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';
import { ProgressRing } from './ProgressRing';

const meta: Meta<typeof ProgressRing> = {
  title: 'Components/ProgressRing',
  component: ProgressRing,
  parameters: {
    layout: 'centered',
  },
  args: {
    value: 50,
  },
};

export default meta;
type Story = StoryObj<typeof ProgressRing>;

// 1. Default (primary variant, no label)
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const ring = canvas.getByRole('progressbar');

    await expect(ring).toHaveAttribute('aria-valuenow', '50');
    await expect(ring).toHaveAttribute('aria-valuemax', '100');
    // role="progressbar" requiere nombre accesible (axe: aria-progressbar-name).
    await expect(ring).toHaveAttribute('aria-label', 'Progress');
    await expect(canvas.queryByText('50%')).not.toBeInTheDocument();

    const valueCircle = ring.querySelectorAll('circle')[1];
    await expect(valueCircle.getAttribute('class')?.split(' ')).toContain('stroke-primary');
  },
};

// 2. With centered label (opt-in)
export const WithLabel: Story = {
  args: { value: 72, showValueLabel: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('72%')).toBeInTheDocument();
  },
};

// 3. Success
export const Success: Story = {
  args: { value: 90, variant: 'success' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const ring = canvas.getByRole('progressbar');
    const valueCircle = ring.querySelectorAll('circle')[1];
    await expect(valueCircle.getAttribute('class')?.split(' ')).toContain('stroke-success');
  },
};

// 4. Warning
export const Warning: Story = {
  args: { value: 55, variant: 'warning' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const ring = canvas.getByRole('progressbar');
    const valueCircle = ring.querySelectorAll('circle')[1];
    await expect(valueCircle.getAttribute('class')?.split(' ')).toContain('stroke-warning');
  },
};

// 5. Error
export const ErrorVariant: Story = {
  args: { value: 20, variant: 'error' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const ring = canvas.getByRole('progressbar');
    const valueCircle = ring.querySelectorAll('circle')[1];
    await expect(valueCircle.getAttribute('class')?.split(' ')).toContain('stroke-error');
  },
};

// 6. Custom size and thickness
export const CustomSize: Story = {
  args: { value: 40, size: 120, strokeWidth: 10, showValueLabel: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const ring = canvas.getByRole('progressbar');
    await expect(ring).toHaveStyle({ width: '120px', height: '120px' });
  },
};

// 7. Value above the maximum (clamping)
export const ClampedOverflow: Story = {
  args: { value: 150, max: 100, showValueLabel: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const ring = canvas.getByRole('progressbar');
    await expect(ring).toHaveAttribute('aria-valuenow', '100');
    await expect(canvas.getByText('100%')).toBeInTheDocument();
  },
};

// 8. Custom children (composite metric, takes precedence over showValueLabel)
export const CustomChildren: Story = {
  args: {
    value: 38,
    max: 50,
    size: 120,
    strokeWidth: 8,
    showValueLabel: true,
    'aria-label': 'Aforo actual',
    children: (
      <div className="flex flex-col items-center leading-tight">
        <span className="text-lg font-bold tabular-nums text-base-content">38 / 50</span>
        <span className="text-xs text-base-content/65">lugares</span>
      </div>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('38 / 50')).toBeInTheDocument();
    await expect(canvas.getByText('lugares')).toBeInTheDocument();
    await expect(canvas.queryByText('76%')).not.toBeInTheDocument();
  },
};

// 9. Kiosk timer display
export const KioskTimer: Story = {
  args: {
    value: 90,
    max: 120,
    size: 140,
    strokeWidth: 10,
    variant: 'warning',
    'aria-label': 'Tiempo restante',
    children: <span className="text-2xl font-bold tabular-nums text-base-content">01:30</span>,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('01:30')).toBeInTheDocument();
  },
};
