import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { HomeIcon, StarIcon, HeartIcon, RocketIcon } from '@radix-ui/react-icons';
import { ColorIconPicker } from './ColorIconPicker';

const SAMPLE_ICONS = [
  { value: 'home', label: 'Home', icon: <HomeIcon /> },
  { value: 'star', label: 'Star', icon: <StarIcon /> },
  { value: 'heart', label: 'Heart', icon: <HeartIcon /> },
  { value: 'rocket', label: 'Rocket', icon: <RocketIcon /> },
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
