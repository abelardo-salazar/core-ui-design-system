import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { DashboardIcon, ListBulletIcon, ReaderIcon } from '@radix-ui/react-icons';
import { SegmentedControl } from './SegmentedControl';

const meta: Meta<typeof SegmentedControl> = {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof SegmentedControl>;

export const Default: Story = {
  args: {
    'aria-label': 'Período',
    defaultValue: 'day',
    options: [
      { value: 'day', label: 'Día' },
      { value: 'week', label: 'Semana' },
      { value: 'month', label: 'Mes' },
    ],
    onValueChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const day = canvas.getByRole('radio', { name: 'Día' });
    const week = canvas.getByRole('radio', { name: 'Semana' });

    await expect(day).toBeChecked();
    await userEvent.click(week);
    await expect(week).toBeChecked();
    await expect(args.onValueChange).toHaveBeenCalledWith('week');

    // Clicking the active option must not deselect it.
    await userEvent.click(week);
    await expect(week).toBeChecked();
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
  },
};

export const WithIcons: Story = {
  args: {
    'aria-label': 'Vista',
    defaultValue: 'grid',
    options: [
      { value: 'grid', label: 'Cuadrícula', icon: <DashboardIcon /> },
      { value: 'list', label: 'Lista', icon: <ListBulletIcon /> },
      { value: 'detail', label: 'Detalle', icon: <ReaderIcon /> },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('radio', { name: 'Lista' });
    await userEvent.click(list);
    await expect(list).toBeChecked();
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <SegmentedControl
        size="sm"
        aria-label="Tamaño pequeño"
        defaultValue="a"
        options={[
          { value: 'a', label: 'Opción A' },
          { value: 'b', label: 'Opción B' },
        ]}
      />
      <SegmentedControl
        size="md"
        aria-label="Tamaño mediano"
        defaultValue="a"
        options={[
          { value: 'a', label: 'Opción A' },
          { value: 'b', label: 'Opción B' },
        ]}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const mdGroup = canvas.getByRole('radiogroup', { name: 'Tamaño mediano' });
    const firstRadio = within(mdGroup).getByRole('radio', { name: 'Opción A' });
    await expect(firstRadio.className.split(' ')).toContain('h-11');
  },
};

export const FullWidth: Story = {
  render: () => (
    <div className="w-80">
      <SegmentedControl
        fullWidth
        aria-label="Filtro de estado"
        defaultValue="active"
        options={[
          { value: 'active', label: 'Activos' },
          { value: 'archived', label: 'Archivados' },
        ]}
      />
    </div>
  ),
};

export const DisabledOption: Story = {
  args: {
    'aria-label': 'Plan',
    defaultValue: 'free',
    options: [
      { value: 'free', label: 'Gratis' },
      { value: 'pro', label: 'Pro' },
      { value: 'enterprise', label: 'Empresa', disabled: true },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const disabledRadio = canvas.getByRole('radio', { name: 'Empresa' });
    await expect(disabledRadio).toBeDisabled();
  },
};

export const SemanticTones: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <SegmentedControl
        tone="primary"
        aria-label="Modo primary"
        defaultValue="a"
        options={[
          { value: 'a', label: 'Mensual' },
          { value: 'b', label: 'Anual' },
        ]}
      />
      <SegmentedControl
        aria-label="Tipo de movimiento"
        defaultValue="income"
        options={[
          { value: 'income', label: 'Ingreso', tone: 'success' },
          { value: 'expense', label: 'Gasto', tone: 'error' },
        ]}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Tipo de movimiento' });
    const income = within(group).getByRole('radio', { name: 'Ingreso' });
    const expense = within(group).getByRole('radio', { name: 'Gasto' });

    await expect(income).toBeChecked();
    await expect(income.className).toContain('data-[state=checked]:bg-success');
    await userEvent.click(expense);
    await expect(expense).toBeChecked();
    await expect(expense.className).toContain('data-[state=checked]:bg-error');
  },
};
