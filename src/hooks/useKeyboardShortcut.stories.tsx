import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { useKeyboardShortcut } from './useKeyboardShortcut';

function ShortcutHarness({
  shortcutKey = 'k',
  ctrl,
  shift,
  mod,
  enabled = true,
  allowInEditable = false,
  allowInModal = false,
  showModal = false,
}: {
  shortcutKey?: string;
  ctrl?: boolean;
  shift?: boolean;
  mod?: boolean;
  enabled?: boolean;
  allowInEditable?: boolean;
  allowInModal?: boolean;
  showModal?: boolean;
}) {
  const [count, setCount] = React.useState(0);

  useKeyboardShortcut(
    {
      key: shortcutKey,
      ctrl,
      shift,
      mod,
      enabled,
      allowInEditable,
      allowInModal,
    },
    () => {
      setCount((c) => c + 1);
    },
  );

  return (
    <div className="flex flex-col gap-3">
      <div data-testid="count">{String(count)}</div>
      <input aria-label="Text input" type="text" />
      <textarea aria-label="Text area" />
      <select aria-label="Select input">
        <option value="1">One</option>
      </select>
      <div aria-label="Editable div" contentEditable suppressContentEditableWarning>
        Editable
      </div>
      {showModal ? (
        <div role="dialog" aria-modal="true" aria-label="Test dialog">
          Modal content
        </div>
      ) : null}
    </div>
  );
}

const meta: Meta<typeof ShortcutHarness> = {
  title: 'Hooks/useKeyboardShortcut',
  component: ShortcutHarness,
};

export default meta;
type Story = StoryObj<typeof ShortcutHarness>;

export const KeyAndModifiers: Story = {
  args: {
    shortcutKey: 'k',
    ctrl: true,
    shift: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const count = canvas.getByTestId('count');

    await userEvent.keyboard('k');
    await expect(count).toHaveTextContent('0');

    window.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, shiftKey: false, bubbles: true }),
    );
    await expect(count).toHaveTextContent('0');

    window.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'K', ctrlKey: true, shiftKey: true, bubbles: true }),
    );
    await waitFor(() => expect(count).toHaveTextContent('1'));
  },
};

export const IgnoresEditableElements: Story = {
  args: {
    shortcutKey: 's',
    mod: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const count = canvas.getByTestId('count');

    const input = canvas.getByLabelText('Text input');
    input.focus();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 's', ctrlKey: true, bubbles: true }));
    await expect(count).toHaveTextContent('0');

    const textarea = canvas.getByLabelText('Text area');
    textarea.focus();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 's', metaKey: true, bubbles: true }));
    await expect(count).toHaveTextContent('0');

    const select = canvas.getByLabelText('Select input');
    select.focus();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 's', ctrlKey: true, bubbles: true }));
    await expect(count).toHaveTextContent('0');

    const editable = canvas.getByLabelText('Editable div');
    editable.focus();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 's', ctrlKey: true, bubbles: true }));
    await expect(count).toHaveTextContent('0');

    (document.activeElement as HTMLElement | null)?.blur?.();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 's', ctrlKey: true, bubbles: true }));
    await waitFor(() => expect(count).toHaveTextContent('1'));
  },
};

export const IgnoresWhenModalOpen: Story = {
  args: {
    shortcutKey: 'p',
    ctrl: true,
    showModal: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const count = canvas.getByTestId('count');

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'p', ctrlKey: true, bubbles: true }));
    await expect(count).toHaveTextContent('0');
  },
};

export const AllowInModalAndDisabled: Story = {
  render: () => (
    <div>
      <div data-testid="allowed">
        <ShortcutHarness shortcutKey="m" ctrl showModal allowInModal />
      </div>
      <div data-testid="disabled">
        <ShortcutHarness shortcutKey="m" ctrl enabled={false} allowInModal />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const allowed = within(within(canvasElement).getByTestId('allowed'));
    const disabled = within(within(canvasElement).getByTestId('disabled'));

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'm', ctrlKey: true, bubbles: true }));
    await waitFor(() => expect(allowed.getByTestId('count')).toHaveTextContent('1'));
    await expect(disabled.getByTestId('count')).toHaveTextContent('0');
  },
};
