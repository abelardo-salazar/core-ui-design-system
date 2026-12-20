import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within, fn } from 'storybook/test';
import { StateBoundary } from './StateBoundary';

const meta: Meta<typeof StateBoundary> = {
  title: 'Feedback/StateBoundary',
  component: StateBoundary,
  tags: ['autodocs'],
  args: {
    status: 'ready',
    children: <div className="rounded-md border border-base-300 p-4">Loaded content</div>,
  },
};

export default meta;
type Story = StoryObj<typeof StateBoundary>;

export const Ready: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByText('Loaded content')).toBeInTheDocument();
  },
};

export const Loading: Story = {
  args: {
    status: 'loading',
    skeletonCount: 3,
  },
  play: async ({ canvasElement }) => {
    const busy = canvasElement.querySelector('[aria-busy="true"]');
    expect(busy).toBeInTheDocument();
  },
};

export const Empty: Story = {
  args: {
    status: 'empty',
    emptyTitle: 'No transactions yet',
    emptyDescription: 'Add your first entry to see summaries here.',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByText('No transactions yet')).toBeInTheDocument();
  },
};

export const ErrorWithRetry: Story = {
  args: {
    status: 'error',
    errorTitle: 'Could not load balances',
    errorDescription: 'Please check your connection and try again.',
    onRetry: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByRole('alert')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Retry' }));
    expect(args.onRetry).toHaveBeenCalledTimes(1);
  },
};

export const Offline: Story = {
  args: {
    status: 'offline',
    offlineTitle: 'Working offline',
    offlineDescription: 'Showing cached data.',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.getByText('Working offline')).toBeInTheDocument();
    expect(canvas.getByText('Loaded content')).toBeInTheDocument();
  },
};
