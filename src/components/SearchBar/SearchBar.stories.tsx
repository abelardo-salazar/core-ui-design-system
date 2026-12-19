import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { SearchBar } from './SearchBar';

const meta: Meta<typeof SearchBar> = {
  title: 'Components/SearchBar',
  component: SearchBar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    placeholder: 'Buscar...',
    className: 'w-72',
  },
};

export default meta;
type Story = StoryObj<typeof SearchBar>;

export const Default: Story = {
  args: {
    'aria-label': 'Buscar elementos',
    onValueChange: fn(),
    onSearch: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('searchbox', { name: 'Buscar elementos' });
    await userEvent.type(input, 'cafe');
    await expect(args.onValueChange).toHaveBeenLastCalledWith('cafe');
    await expect(args.onSearch).toHaveBeenLastCalledWith('cafe');
  },
};

export const Clearable: Story = {
  args: {
    'aria-label': 'Buscar productos',
    defaultValue: 'Espresso',
    onClear: fn(),
    onSearch: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('searchbox', { name: 'Buscar productos' });
    const clearButton = canvas.getByRole('button', { name: 'Clear search' });
    await userEvent.click(clearButton);
    await expect(input).toHaveValue('');
    await expect(input).toHaveFocus();
    await expect(args.onClear).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenLastCalledWith('');
  },
};

export const Debounced: Story = {
  args: {
    'aria-label': 'Buscar con debounce',
    debounceMs: 120,
    onValueChange: fn(),
    onSearch: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('searchbox', { name: 'Buscar con debounce' });
    await userEvent.type(input, 'abc');
    await expect(args.onValueChange).toHaveBeenLastCalledWith('abc');
    await waitFor(() => expect(args.onSearch).toHaveBeenCalledWith('abc'));
  },
};

export const Loading: Story = {
  args: {
    'aria-label': 'Buscando resultados',
    defaultValue: 'Matcha',
    loading: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('searchbox', { name: 'Buscando resultados' });
    await expect(input).toHaveAttribute('aria-busy', 'true');
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-3">
      <SearchBar size="sm" aria-label="Pequeño" placeholder="Small (32px)" />
      <SearchBar size="md" aria-label="Mediano" placeholder="Medium (44px)" />
      <SearchBar size="lg" aria-label="Grande" placeholder="Large (48px)" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const mdInput = canvas.getByRole('searchbox', { name: 'Mediano' });
    await expect(mdInput.className.split(' ')).toContain('h-11');
  },
};
