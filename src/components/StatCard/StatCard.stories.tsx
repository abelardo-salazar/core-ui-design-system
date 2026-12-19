import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';
import { PersonIcon } from '@radix-ui/react-icons';
import { StatCard } from './StatCard';

const meta: Meta<typeof StatCard> = {
  title: 'Components/StatCard',
  component: StatCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof StatCard>;

export const Default: Story = {
  args: {
    label: 'Asistentes hoy',
    value: '148',
    delta: '+12% vs ayer',
    deltaTone: 'positive',
    icon: <PersonIcon />,
    className: 'w-72',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Asistentes hoy')).toBeInTheDocument();
    const valueEl = canvas.getByText('148');
    await expect(valueEl.className.split(' ')).toContain('tabular-nums');
    const deltaEl = canvas.getByText('+12% vs ayer');
    await expect(deltaEl.className.split(' ')).toContain('text-secondary');
  },
};

export const TonesAndSizes: Story = {
  render: () => (
    <div className="grid w-80 gap-4">
      <StatCard
        size="sm"
        label="Ingresos del día"
        value="$12,450"
        delta="+8.4%"
        deltaTone="positive"
      />
      <StatCard
        size="sm"
        label="Cancelaciones"
        value="7"
        delta="+2 vs semana pasada"
        deltaTone="negative"
      />
      <StatCard
        size="sm"
        label="Ocupación promedio"
        value="76%"
        delta="Sin cambios"
        deltaTone="neutral"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('+2 vs semana pasada').className.split(' ')).toContain(
      'text-error-focus',
    );
  },
};

export const InteractiveHref: Story = {
  args: {
    label: 'Pendientes de check-in',
    value: '19',
    delta: 'Ver listado',
    href: '#pendientes',
    className: 'w-72',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link');
    await expect(link).toHaveAttribute('href', '#pendientes');
  },
};

export const AsChildLink: Story = {
  render: () => (
    <StatCard label="Accesos activos" value="38" asChild className="w-72">
      <a href="#accesos" aria-label="Accesos activos" />
    </StatCard>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link');
    await expect(link).toHaveAttribute('href', '#accesos');
    await expect(canvas.getByText('38')).toBeInTheDocument();
  },
};
