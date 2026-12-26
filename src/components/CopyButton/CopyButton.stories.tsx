import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { CopyButton } from './CopyButton';

const meta: Meta<typeof CopyButton> = {
  title: 'Actions/CopyButton',
  component: CopyButton,
  tags: ['autodocs'],
  args: {
    value: 'ACC-0012-3456',
    label: 'Copy',
    copiedLabel: 'Copied',
  },
};

export default meta;
type Story = StoryObj<typeof CopyButton>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const originalClipboard = navigator.clipboard;
    let copiedText = '';
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          copiedText = text;
        },
      },
    });
    try {
      const canvas = within(canvasElement);
      const btn = canvas.getByRole('button', { name: 'Copy' });
      expect(btn.className).toContain('pointer-coarse:after:min-h-11');
      expect(btn.className).toContain('pointer-coarse:after:min-w-11');
      await userEvent.click(btn);
      expect(await canvas.findByText('Copied')).toBeInTheDocument();
      expect(copiedText).toBe('ACC-0012-3456');
    } finally {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: originalClipboard,
      });
    }
  },
};
