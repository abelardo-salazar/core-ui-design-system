import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { TagSelector, type TagSelectorProps } from './TagSelector';
import type { TagOption } from '../TagChip';

const MANY_TAGS: TagOption[] = [
  { id: '1', label: 'Comida', color: '#f97316' },
  { id: '2', label: 'Transporte', color: '#3b82f6' },
  { id: '3', label: 'Salud', color: '#10b981' },
  { id: '4', label: 'Educación', color: '#6366f1' },
  { id: '5', label: 'Hogar', color: '#8b5cf6' },
  { id: '6', label: 'Ocio', color: '#ec4899' },
  { id: '7', label: 'Viajes', color: '#14b8a6' },
  { id: '8', label: 'Tecnología', color: '#0ea5e9' },
  { id: '9', label: 'Ropa', color: '#f43f5e' },
  { id: '10', label: 'Mascotas', color: '#eab308' },
];

const FEW_TAGS = MANY_TAGS.slice(0, 4);

const meta: Meta<typeof TagSelector> = {
  title: 'Components/TagSelector',
  component: TagSelector,
  tags: ['autodocs'],
  args: {
    tags: MANY_TAGS,
    selectedIds: [],
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof TagSelector>;

function CollapsibleDemo(args: TagSelectorProps) {
  const [selectedIds, setSelectedIds] = React.useState<string[]>(['8']);
  return (
    <TagSelector
      {...args}
      tags={MANY_TAGS}
      maxVisible={4}
      selectedIds={selectedIds}
      onChange={(next) => {
        setSelectedIds(next);
        args.onChange?.(next);
      }}
    />
  );
}

function SearchAndCreateDemo(args: TagSelectorProps) {
  const [tags, setTags] = React.useState<TagOption[]>(MANY_TAGS);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  return (
    <TagSelector
      {...args}
      tags={tags}
      selectedIds={selectedIds}
      onChange={setSelectedIds}
      onCreateTag={(label) => {
        const newId = label.toLowerCase();
        setTags((prev) => [...prev, { id: newId, label }]);
        setSelectedIds((prev) => [...prev, newId]);
        args.onCreateTag?.(label);
      }}
    />
  );
}

export const CollapsibleWithSelectedVisible: Story = {
  render: (args) => <CollapsibleDemo {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Selected tag at index 7 must remain visible while collapsed.
    expect(canvas.getByRole('button', { name: 'Tecnología' })).toBeInTheDocument();
    expect(canvas.queryByRole('button', { name: 'Mascotas' })).not.toBeInTheDocument();

    const expandButton = canvas.getByRole('button', { name: 'Ver 6 más' });
    await userEvent.click(expandButton);
    expect(canvas.getByRole('button', { name: 'Mascotas' })).toBeInTheDocument();
    expect(canvas.getByRole('button', { name: 'Ver menos' })).toBeInTheDocument();
  },
};

export const SearchAndInlineCreate: Story = {
  args: {
    tags: MANY_TAGS,
    searchThreshold: 5,
    onCreateTag: fn(),
  },
  render: (args) => <SearchAndCreateDemo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText('Buscar etiquetas...');
    await userEvent.type(input, 'Inversiones');

    const createBtn = canvas.getByRole('button', { name: 'Crear "Inversiones"' });
    await userEvent.click(createBtn);
    expect(args.onCreateTag).toHaveBeenCalledWith('Inversiones');
    expect(canvas.getByRole('button', { name: 'Inversiones' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  },
};

export const BelowSearchThreshold: Story = {
  args: {
    tags: FEW_TAGS,
    searchThreshold: 8,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.queryByPlaceholderText('Buscar etiquetas...')).not.toBeInTheDocument();
  },
};
