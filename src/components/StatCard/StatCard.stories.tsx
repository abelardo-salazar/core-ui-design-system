import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';
import { PersonIcon } from '@radix-ui/react-icons';
import { StatCard } from './StatCard';
import { SummaryStatCard } from './SummaryStatCard';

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

export const WithHintAndNonTabular: Story = {
  args: {
    label: 'Estado del servicio',
    value: 'Óptimo',
    hint: 'Actualizado hace 2 minutos',
    tabular: false,
    className: 'w-72',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const valueEl = canvas.getByText('Óptimo');
    await expect(valueEl.className.split(' ')).not.toContain('tabular-nums');
    await expect(canvas.getByText('Actualizado hace 2 minutos')).toBeInTheDocument();
  },
};

export const SummaryTotals: Story = {
  render: () => (
    <div className="grid w-80 gap-3">
      <SummaryStatCard label="Balance del mes" value="$4,250.00" tone="primary" />
      <SummaryStatCard
        label="Ingresos"
        value="+$6,100.00"
        subtitle="12 movimientos"
        tone="success"
      />
      <SummaryStatCard label="Gastos" value="-$1,850.00" tone="error" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const balance = canvas.getByText('$4,250.00');
    await expect(balance.className).toContain('tabular-nums');
    await expect(canvas.getByText('12 movimientos')).toBeInTheDocument();
  },
};
