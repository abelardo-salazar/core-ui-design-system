import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import {
  HomeIcon,
  StarIcon,
  HeartIcon,
  RocketIcon,
  GearIcon,
  BellIcon,
  BookmarkIcon,
  CalendarIcon,
} from '@radix-ui/react-icons';
import { ColorIconPicker } from './ColorIconPicker';

const SAMPLE_ICONS = [
  { value: 'home', label: 'Home', icon: <HomeIcon /> },
  { value: 'star', label: 'Star', icon: <StarIcon /> },
  { value: 'heart', label: 'Heart', icon: <HeartIcon /> },
  { value: 'rocket', label: 'Rocket', icon: <RocketIcon /> },
];

const MANY_ICONS = [
  ...SAMPLE_ICONS,
  { value: 'gear', label: 'Gear', icon: <GearIcon /> },
  { value: 'bell', label: 'Bell', icon: <BellIcon /> },
  { value: 'bookmark', label: 'Bookmark', icon: <BookmarkIcon /> },
  { value: 'calendar', label: 'Calendar', icon: <CalendarIcon /> },
];

const meta: Meta<typeof ColorIconPicker> = {
  title: 'Forms/ColorIconPicker',
  component: ColorIconPicker,
  tags: ['autodocs'],
  args: {
    icons: SAMPLE_ICONS,
    defaultColor: 'primary',
    defaultIcon: 'home',
  },
};

export default meta;
type Story = StoryObj<typeof ColorIconPicker>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const starBtn = canvas.getByRole('button', { name: 'Star' });
    await userEvent.click(starBtn);
    expect(starBtn).toHaveAttribute('aria-pressed', 'true');

    const successBtn = canvas.getByRole('button', { name: 'Success' });
    await userEvent.click(successBtn);
    expect(successBtn).toHaveAttribute('aria-pressed', 'true');
  },
};

export const CollapsibleIcons: Story = {
  args: {
    icons: MANY_ICONS,
    defaultIcon: 'calendar',
    maxVisibleIcons: 4,
    labels: {
      showMore: (n) => `Ver más (+${n})`,
      showLess: 'Ver menos',
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Selected icon beyond maxVisibleIcons stays visible while collapsed
    const calendarBtn = canvas.getByRole('button', { name: 'Calendar' });
    expect(calendarBtn).toBeVisible();
    expect(calendarBtn).toHaveAttribute('aria-pressed', 'true');

    // Only 4 icons are shown initially and hidden ones are omitted
    expect(canvas.queryByRole('button', { name: 'Gear' })).not.toBeInTheDocument();
    const toggleBtn = canvas.getByRole('button', { name: 'Ver más (+4)' });
    expect(toggleBtn).toBeVisible();

    // Expand shows all icons
    await userEvent.click(toggleBtn);
    expect(canvas.getByRole('button', { name: 'Gear' })).toBeVisible();
    const collapseBtn = canvas.getByRole('button', { name: 'Ver menos' });
    expect(collapseBtn).toBeVisible();

    // Collapse hides unselected icons while keeping the selected icon visible
    await userEvent.click(collapseBtn);
    expect(canvas.queryByRole('button', { name: 'Gear' })).not.toBeInTheDocument();
    expect(canvas.getByRole('button', { name: 'Calendar' })).toBeVisible();
  },
};
