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
import { IconPicker } from './IconPicker';

const sampleIcons = [
  { value: 'home', label: 'Inicio', icon: <HomeIcon /> },
  { value: 'star', label: 'Estrella', icon: <StarIcon /> },
  { value: 'heart', label: 'Favorito', icon: <HeartIcon /> },
  { value: 'bell', label: 'Alerta', icon: <BellIcon /> },
  { value: 'calendar', label: 'Calendario', icon: <CalendarIcon /> },
  { value: 'bookmark', label: 'Marcador', icon: <BookmarkIcon /> },
  { value: 'bolt', label: 'Rápido', icon: <LightningBoltIcon /> },
  { value: 'rocket', label: 'Lanzamiento', icon: <RocketIcon />, disabled: true },
];

const meta: Meta<typeof IconPicker> = {
  title: 'Components/IconPicker',
  component: IconPicker,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof IconPicker>;

export const Default: Story = {
  args: {
    'aria-label': 'Seleccionar ícono',
    icons: sampleIcons,
    defaultValue: 'home',
    onValueChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Seleccionar ícono' });
    const home = within(group).getByRole('button', { name: 'Inicio' });
    const star = within(group).getByRole('button', { name: 'Estrella' });
    const rocket = within(group).getByRole('button', { name: 'Lanzamiento' });

    await expect(home).toHaveAttribute('aria-pressed', 'true');
    await expect(group.className.split(' ')).toContain('inline-grid');
    await expect(group.className.split(' ')).not.toContain('w-full');
    await expect(home.className.split(' ')).toContain('h-11');
    await expect(home.className.split(' ')).toContain('w-11');
    await expect(rocket).toBeDisabled();

    await userEvent.click(star);
    await expect(star).toHaveAttribute('aria-pressed', 'true');
    await expect(home).toHaveAttribute('aria-pressed', 'false');
    await expect(args.onValueChange).toHaveBeenCalledWith('star');
  },
};

export const FullWidthInModal: Story = {
  args: {
    'aria-label': 'Seleccionar ícono en modal',
    icons: sampleIcons,
    columns: 4,
    fullWidth: true,
    defaultValue: 'home',
    onValueChange: fn(),
  },
  render: (args) => (
    <div className="w-[360px] rounded-lg border border-base-300 bg-base-100 p-4 shadow-sm">
      <div className="mb-3 text-sm font-medium text-base-content">Ícono de categoría</div>
      <IconPicker {...args} />
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Seleccionar ícono en modal' });
    const home = within(group).getByRole('button', { name: 'Inicio' });
    const star = within(group).getByRole('button', { name: 'Estrella' });

    const groupClasses = group.className.split(' ');
    await expect(groupClasses).toContain('grid');
    await expect(groupClasses).toContain('w-full');
    await expect(groupClasses).toContain('grid-cols-4');
    await expect(groupClasses).not.toContain('inline-grid');

    for (const button of within(group).getAllByRole('button')) {
      const buttonClasses = button.className.split(' ');
      await expect(buttonClasses).toContain('w-full');
      await expect(buttonClasses).toContain('h-11');
      await expect(buttonClasses).not.toContain('w-11');
    }

    await userEvent.click(star);
    await expect(star).toHaveAttribute('aria-pressed', 'true');
    await expect(home).toHaveAttribute('aria-pressed', 'false');
    await expect(args.onValueChange).toHaveBeenCalledWith('star');
  },
};

const manySampleIcons = [
  ...sampleIcons,
  ...sampleIcons.map((item) => ({
    ...item,
    value: `${item.value}-alt`,
    label: `${item.label} (alt)`,
    disabled: false,
  })),
];

export const FullWidthScrollable: Story = {
  args: {
    'aria-label': 'Seleccionar ícono con scroll',
    icons: manySampleIcons,
    columns: 4,
    fullWidth: true,
    defaultValue: 'home',
    className: 'max-h-32 overflow-y-auto pr-1',
  },
  render: (args) => (
    <div className="w-[320px] rounded-lg border border-base-300 bg-base-100 p-4 shadow-sm">
      <div className="mb-3 text-sm font-medium text-base-content">Más íconos</div>
      <IconPicker {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('group', { name: 'Seleccionar ícono con scroll' });
    const groupClasses = group.className.split(' ');

    await expect(groupClasses).toContain('grid');
    await expect(groupClasses).toContain('w-full');
    await expect(groupClasses).toContain('grid-cols-4');
    await expect(groupClasses).toContain('max-h-32');
    await expect(groupClasses).toContain('overflow-y-auto');

    for (const button of within(group).getAllByRole('button')) {
      const buttonClasses = button.className.split(' ');
      await expect(buttonClasses).toContain('w-full');
      await expect(buttonClasses).toContain('h-11');
    }
  },
};
