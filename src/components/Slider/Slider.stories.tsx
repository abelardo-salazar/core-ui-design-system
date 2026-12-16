import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';
import { Slider } from './Slider';

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = {
  args: {
    defaultValue: [50],
    max: 100,
    step: 1,
    className: 'w-[280px]',
    'aria-label': 'Volumen',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const sliders = canvas.getAllByRole('slider');
    await expect(sliders).toHaveLength(1);
    await expect(sliders[0]).toHaveAttribute('aria-valuenow', '50');
  },
};

export const Range: Story = {
  args: {
    defaultValue: [25, 75],
    max: 100,
    step: 5,
    className: 'w-[280px]',
    'aria-label': 'Rango de precios',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const sliders = canvas.getAllByRole('slider');
    await expect(sliders).toHaveLength(2);
    await expect(sliders[0]).toHaveAttribute('aria-valuenow', '25');
    await expect(sliders[1]).toHaveAttribute('aria-valuenow', '75');
  },
};
