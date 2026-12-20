import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Kbd } from './Kbd';

const meta: Meta<typeof Kbd> = {
  title: 'Typography/Kbd',
  component: Kbd,
  tags: ['autodocs'],
  args: {
    children: 'Ctrl',
  },
};

export default meta;
type Story = StoryObj<typeof Kbd>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const el = canvas.getByText('Ctrl');
    expect(el.tagName).toBe('KBD');
  },
};
