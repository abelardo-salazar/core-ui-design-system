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
    await expect(home.className.split(' ')).toContain('h-11');
    await expect(home.className.split(' ')).toContain('w-11');
    await expect(rocket).toBeDisabled();

    await userEvent.click(star);
    await expect(star).toHaveAttribute('aria-pressed', 'true');
    await expect(home).toHaveAttribute('aria-pressed', 'false');
    await expect(args.onValueChange).toHaveBeenCalledWith('star');
  },
};
