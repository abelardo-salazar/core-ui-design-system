import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import {
  BellIcon,
  BookmarkIcon,
  CalendarIcon,
  HeartIcon,
  HomeIcon,
  LightningBoltIcon,
  RocketIcon,
  StarIcon,
} from '@radix-ui/react-icons';
import {
  VisualMultiSelectGroup,
  VisualRadioGroup,
  type VisualRadioGroupOption,
} from './VisualRadioGroup';

const sampleOptions: VisualRadioGroupOption[] = [
  { value: 'home', label: 'Hogar', icon: <HomeIcon />, color: '#3b82f6' },
  { value: 'star', label: 'Favoritos', icon: <StarIcon />, color: '#eab308' },
  { value: 'heart', label: 'Salud', icon: <HeartIcon />, color: '#ef4444' },
  { value: 'bell', label: 'Alertas', icon: <BellIcon />, color: '#8b5cf6' },
  { value: 'calendar', label: 'Eventos', icon: <CalendarIcon />, color: '#22c55e' },
  { value: 'bookmark', label: 'Lectura', icon: <BookmarkIcon />, color: '#f97316' },
  { value: 'bolt', label: 'Energía', icon: <LightningBoltIcon />, color: '#06b6d4' },
  { value: 'rocket', label: 'Metas', icon: <RocketIcon />, color: '#ec4899' },
];

const meta: Meta<typeof VisualRadioGroup> = {
  title: 'Components/VisualRadioGroup',
  component: VisualRadioGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof VisualRadioGroup>;

export const GridDefault: Story = {
  args: {
    label: 'Categoría',
    options: sampleOptions.slice(0, 5),
    variant: 'grid',
    defaultValue: 'home',
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Categoría' });
    const home = within(group).getByRole('radio', { name: 'Hogar' });
    const star = within(group).getByRole('radio', { name: 'Favoritos' });

    await expect(group).toHaveAttribute('aria-labelledby');
    await expect(home).toHaveAttribute('aria-checked', 'true');
    await expect(star).toHaveAttribute('aria-checked', 'false');
    await expect(home.style.borderColor).toBeTruthy();

    await userEvent.click(star);
    await expect(star).toHaveAttribute('aria-checked', 'true');
    await expect(home).toHaveAttribute('aria-checked', 'false');
    await expect(args.onChange).toHaveBeenCalledWith('star');
  },
};

export const PillsVariant: Story = {
  args: {
    label: 'Etiqueta',
    options: [
      { value: 'work', label: 'Trabajo', color: '#3b82f6' },
      { value: 'personal', label: 'Personal', color: '#22c55e' },
      { value: 'urgent', label: 'Urgente', icon: <LightningBoltIcon />, color: '#ef4444' },
      { value: 'idea', label: 'Ideas', color: '#eab308' },
    ],
    variant: 'pills',
    fullWidth: true,
    defaultValue: 'personal',
    onChange: fn(),
  },
  render: (args) => (
    <div className="w-[360px]">
      <VisualRadioGroup {...args} />
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Etiqueta' });
    const personal = within(group).getByRole('radio', { name: 'Personal' });
    const urgent = within(group).getByRole('radio', { name: 'Urgente' });

    await expect(group.className.split(' ')).toContain('w-full');
    await expect(personal).toHaveAttribute('aria-checked', 'true');

    await userEvent.click(urgent);
    await expect(urgent).toHaveAttribute('aria-checked', 'true');
    await expect(args.onChange).toHaveBeenCalledWith('urgent');
  },
};

export const KeyboardNavigation: Story = {
  args: {
    label: 'Navegación con teclado',
    options: [
      { value: 'a', label: 'Opción A', icon: <HomeIcon /> },
      { value: 'b', label: 'Opción B', icon: <StarIcon />, disabled: true },
      { value: 'c', label: 'Opción C', icon: <HeartIcon /> },
      { value: 'd', label: 'Opción D', icon: <BellIcon /> },
    ],
    variant: 'grid',
    defaultValue: 'a',
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Navegación con teclado' });
    const optA = within(group).getByRole('radio', { name: 'Opción A' });
    const optB = within(group).getByRole('radio', { name: 'Opción B' });
    const optC = within(group).getByRole('radio', { name: 'Opción C' });
    const optD = within(group).getByRole('radio', { name: 'Opción D' });

    await expect(optA).toHaveAttribute('tabindex', '0');
    await expect(optB).toHaveAttribute('tabindex', '-1');
    await expect(optC).toHaveAttribute('tabindex', '-1');
    await expect(optB).toBeDisabled();

    optA.focus();
    await userEvent.keyboard('{ArrowRight}');
    // Should skip disabled Opción B and move to Opción C
    await expect(optC).toHaveFocus();
    await expect(optC).toHaveAttribute('aria-checked', 'true');
    await expect(optC).toHaveAttribute('tabindex', '0');
    await expect(args.onChange).toHaveBeenLastCalledWith('c');

    await userEvent.keyboard('{End}');
    await expect(optD).toHaveFocus();
    await expect(optD).toHaveAttribute('aria-checked', 'true');

    await userEvent.keyboard('{ArrowRight}');
    // Wrap around to Opción A
    await expect(optA).toHaveFocus();
    await expect(optA).toHaveAttribute('aria-checked', 'true');

    await userEvent.keyboard('{ArrowLeft}');
    // Wrap back to Opción D
    await expect(optD).toHaveFocus();
    await expect(optD).toHaveAttribute('aria-checked', 'true');

    await userEvent.keyboard('{Home}');
    await expect(optA).toHaveFocus();
    await expect(optA).toHaveAttribute('aria-checked', 'true');
  },
};

export const MaxVisibleCollapsible: Story = {
  args: {
    label: 'Categorías frecuentes',
    options: sampleOptions,
    variant: 'pills',
    maxVisible: 4,
    defaultValue: 'bolt',
    onChange: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Categorías frecuentes' });

    // Selected option ('bolt' -> Energía) is at index 6, so it must stay visible
    await expect(within(group).getAllByRole('radio')).toHaveLength(4);
    await expect(within(group).getByRole('radio', { name: 'Energía' })).toHaveAttribute(
      'aria-checked',
      'true',
    );

    const toggleButton = canvas.getByRole('button', { name: 'Ver más (+4)' });
    await userEvent.click(toggleButton);

    await expect(within(group).getAllByRole('radio')).toHaveLength(8);
    const collapseButton = canvas.getByRole('button', { name: 'Ver menos' });
    await userEvent.click(collapseButton);

    await expect(within(group).getAllByRole('radio')).toHaveLength(4);
    await expect(within(group).getByRole('radio', { name: 'Energía' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
  },
};

export const DisabledOptions: Story = {
  args: {
    label: 'Estado',
    options: [
      { value: 'active', label: 'Activo', color: '#22c55e' },
      { value: 'paused', label: 'Pausado', color: '#eab308', disabled: true },
      { value: 'archived', label: 'Archivado', color: '#6b7280' },
    ],
    variant: 'pills',
    defaultValue: 'active',
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Estado' });
    const active = within(group).getByRole('radio', { name: 'Activo' });
    const paused = within(group).getByRole('radio', { name: 'Pausado' });

    await expect(paused).toBeDisabled();
    await userEvent.click(paused);
    await expect(active).toHaveAttribute('aria-checked', 'true');
    await expect(args.onChange).not.toHaveBeenCalled();
  },
};

export const AllowDeselect: Story = {
  args: {
    label: 'Filtro opcional',
    options: sampleOptions.slice(0, 4),
    variant: 'pills',
    allowDeselect: true,
    defaultValue: 'home',
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Filtro opcional' });
    const home = within(group).getByRole('radio', { name: 'Hogar' });

    await expect(home).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(home);
    await expect(home).toHaveAttribute('aria-checked', 'false');
    await expect(args.onChange).toHaveBeenCalledWith(undefined);
  },
};

export const MultipleMode: Story = {
  render: () => (
    <VisualRadioGroup
      label="Intereses"
      mode="multiple"
      options={sampleOptions.slice(0, 5)}
      variant="pills"
      defaultValue={['home', 'heart']}
      onChange={fn()}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Intereses' });
    const home = within(group).getByRole('checkbox', { name: 'Hogar' });
    const star = within(group).getByRole('checkbox', { name: 'Favoritos' });
    const heart = within(group).getByRole('checkbox', { name: 'Salud' });

    await expect(home).toHaveAttribute('aria-checked', 'true');
    await expect(star).toHaveAttribute('aria-checked', 'false');
    await expect(heart).toHaveAttribute('aria-checked', 'true');

    await userEvent.click(star);
    await expect(star).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(home);
    await expect(home).toHaveAttribute('aria-checked', 'false');
  },
};

export const MultipleCollapsible: Story = {
  render: () => (
    <VisualMultiSelectGroup
      label="Categorías seleccionadas"
      options={sampleOptions}
      variant="pills"
      maxVisible={3}
      defaultValue={['bolt', 'rocket']}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Categorías seleccionadas' });

    await expect(within(group).getAllByRole('checkbox')).toHaveLength(3);
    await expect(within(group).getByRole('checkbox', { name: 'Energía' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    await expect(within(group).getByRole('checkbox', { name: 'Metas' })).toHaveAttribute(
      'aria-checked',
      'true',
    );

    await userEvent.click(canvas.getByRole('button', { name: 'Ver más (+5)' }));
    await expect(within(group).getAllByRole('checkbox')).toHaveLength(8);
  },
};
