import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';
import {
  CheckCircledIcon,
  ExclamationTriangleIcon,
  InfoCircledIcon,
  CrossCircledIcon,
  StarIcon,
  LightningBoltIcon,
  RocketIcon,
  GearIcon,
} from '@radix-ui/react-icons';
import { IconBadge } from './IconBadge';

const meta: Meta<typeof IconBadge> = {
  title: 'Components/IconBadge',
  component: IconBadge,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof IconBadge>;

const tones = [
  { tone: 'primary' as const, Icon: RocketIcon },
  { tone: 'secondary' as const, Icon: StarIcon },
  { tone: 'accent' as const, Icon: LightningBoltIcon },
  { tone: 'neutral' as const, Icon: GearIcon },
  { tone: 'info' as const, Icon: InfoCircledIcon },
  { tone: 'success' as const, Icon: CheckCircledIcon },
  { tone: 'warning' as const, Icon: ExclamationTriangleIcon },
  { tone: 'error' as const, Icon: CrossCircledIcon },
];

export const SoftTones: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {tones.map(({ tone, Icon }) => (
        <IconBadge key={tone} variant="soft" tone={tone} label={tone}>
          <Icon />
        </IconBadge>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const { tone } of tones) {
      const el = canvas.getByRole('img', { name: tone });
      await expect(el).toBeInTheDocument();
    }
  },
};

export const SolidTones: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {tones.map(({ tone, Icon }) => (
        <IconBadge key={tone} variant="solid" tone={tone} label={`${tone} solid`}>
          <Icon />
        </IconBadge>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const primary = canvas.getByRole('img', { name: 'primary solid' });
    await expect(primary.className.split(' ')).toContain('bg-primary');
    await expect(primary.className.split(' ')).toContain('text-primary-content');
  },
};

export const SizesAndShapes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <IconBadge size="sm" shape="rounded" label="small rounded">
        <StarIcon />
      </IconBadge>
      <IconBadge size="md" shape="circle" label="medium circle">
        <StarIcon />
      </IconBadge>
      <IconBadge size="lg" shape="rounded" label="large rounded">
        <StarIcon />
      </IconBadge>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const sm = canvas.getByRole('img', { name: 'small rounded' });
    const md = canvas.getByRole('img', { name: 'medium circle' });
    const lg = canvas.getByRole('img', { name: 'large rounded' });

    await expect(sm.className.split(' ')).toContain('size-8');
    await expect(sm.className.split(' ')).toContain('rounded-btn');
    await expect(md.className.split(' ')).toContain('size-10');
    await expect(md.className.split(' ')).toContain('rounded-full');
    await expect(lg.className.split(' ')).toContain('size-12');
  },
};

export const DecorativeDefault: Story = {
  render: () => (
    <IconBadge data-testid="decorative">
      <InfoCircledIcon />
    </IconBadge>
  ),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector('[data-testid="decorative"]');
    await expect(el).toHaveAttribute('aria-hidden', 'true');
    await expect(el).not.toHaveAttribute('role');
    await expect(el).not.toHaveAttribute('aria-label');
  },
};

export const SolidPropAndCustomColors: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <IconBadge solid tone="primary" label="solid primary bool">
        <RocketIcon />
      </IconBadge>
      <IconBadge solid color="#facc15" label="custom light solid">
        <LightningBoltIcon />
      </IconBadge>
      <IconBadge solid color="#1e3a8a" label="custom dark solid">
        <StarIcon />
      </IconBadge>
      <IconBadge solid={false} color="#1e3a8a" label="custom soft">
        <InfoCircledIcon />
      </IconBadge>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const semantic = canvas.getByRole('img', { name: 'solid primary bool' });
    await expect(semantic.className.split(' ')).toContain('bg-primary');
    await expect(semantic.className.split(' ')).toContain('text-primary-content');

    const light = canvas.getByRole('img', { name: 'custom light solid' });
    await expect(light.style.backgroundColor).toBe('rgb(250, 204, 21)');
    await expect(light.style.color).toBe('rgb(17, 24, 39)');

    const dark = canvas.getByRole('img', { name: 'custom dark solid' });
    await expect(dark.style.backgroundColor).toBe('rgb(30, 58, 138)');
    await expect(dark.style.color).toBe('rgb(255, 255, 255)');
  },
};
