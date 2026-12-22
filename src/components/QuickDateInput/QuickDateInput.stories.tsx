import type { Meta, StoryObj } from '@storybook/react';
import { expect, fireEvent, fn, userEvent, within } from 'storybook/test';
import { QuickDateInput, formatLocalDate, type QuickDatePreset } from './QuickDateInput';

const getToday = () => formatLocalDate(new Date());
const getDaysAgo = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return formatLocalDate(date);
};

const meta: Meta<typeof QuickDateInput> = {
  title: 'Components/QuickDateInput',
  component: QuickDateInput,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof QuickDateInput>;

export const Default: Story = {
  args: {
    label: 'Fecha del gasto',
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Fecha del gasto' });
    const todayBtn = within(group).getByRole('radio', { name: 'Hoy' });
    const yesterdayBtn = within(group).getByRole('radio', { name: 'Ayer' });
    const otherBtn = within(group).getByRole('radio', { name: 'Otra...' });

    await expect(group).toHaveAttribute('aria-labelledby');
    await expect(canvasElement.querySelector('input[type="date"]')).toBeNull();
    await expect(todayBtn).toHaveAttribute('aria-checked', 'false');
    await expect(otherBtn).toHaveAttribute('aria-checked', 'false');

    await userEvent.click(todayBtn);
    await expect(todayBtn).toHaveAttribute('aria-checked', 'true');
    await expect(args.onChange).toHaveBeenCalledWith(getToday());
    await expect(canvasElement.querySelector('input[type="date"]')).toBeNull();

    await userEvent.click(yesterdayBtn);
    await expect(yesterdayBtn).toHaveAttribute('aria-checked', 'true');
    await expect(todayBtn).toHaveAttribute('aria-checked', 'false');
    await expect(args.onChange).toHaveBeenCalledWith(getDaysAgo(1));
  },
};

export const SelectOtherShowsDateInput: Story = {
  args: {
    label: 'Fecha',
    defaultValue: getToday(),
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Fecha' });
    const todayBtn = within(group).getByRole('radio', { name: 'Hoy' });
    const otherBtn = within(group).getByRole('radio', { name: 'Otra...' });

    await expect(canvasElement.querySelector('input[type="date"]')).toBeNull();

    await userEvent.click(otherBtn);
    await expect(otherBtn).toHaveAttribute('aria-checked', 'true');

    const dateInput = canvasElement.querySelector('input[type="date"]') as HTMLInputElement | null;
    await expect(dateInput).not.toBeNull();

    fireEvent.change(dateInput!, { target: { value: '2026-03-14' } });
    await expect(args.onChange).toHaveBeenCalledWith('2026-03-14');
    await expect(dateInput!.value).toBe('2026-03-14');

    await userEvent.click(todayBtn);
    await expect(canvasElement.querySelector('input[type="date"]')).toBeNull();
    await expect(args.onChange).toHaveBeenCalledWith(getToday());
  },
};

export const InitialNonPresetValue: Story = {
  args: {
    label: 'Fecha inicial personalizada',
    defaultValue: '2025-01-15',
    onChange: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Fecha inicial personalizada' });
    const otherBtn = within(group).getByRole('radio', { name: 'Otra...' });
    const dateInput = canvasElement.querySelector('input[type="date"]') as HTMLInputElement | null;

    await expect(otherBtn).toHaveAttribute('aria-checked', 'true');
    await expect(dateInput).not.toBeNull();
    await expect(dateInput!.value).toBe('2025-01-15');
  },
};

const customPresets: QuickDatePreset[] = [
  { id: 'today', label: 'Hoy', value: () => getToday() },
  { id: 'week', label: 'Hace 7 días', value: () => getDaysAgo(7) },
  { id: 'month-start', label: 'Inicio de mes', value: '2026-01-01' },
];

export const CustomPresets: Story = {
  args: {
    label: 'Periodo',
    presets: customPresets,
    otherLabel: 'Elegir fecha',
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Periodo' });
    const monthStartBtn = within(group).getByRole('radio', { name: 'Inicio de mes' });
    const customBtn = within(group).getByRole('radio', { name: 'Elegir fecha' });

    await userEvent.click(monthStartBtn);
    await expect(monthStartBtn).toHaveAttribute('aria-checked', 'true');
    await expect(args.onChange).toHaveBeenCalledWith('2026-01-01');

    await userEvent.click(customBtn);
    await expect(customBtn).toHaveAttribute('aria-checked', 'true');
    await expect(canvasElement.querySelector('input[type="date"]')).not.toBeNull();
  },
};

export const KeyboardNavigation: Story = {
  args: {
    label: 'Navegación con teclado',
    presets: [
      { id: 'today', label: 'Hoy', value: () => getToday() },
      { id: 'disabled-opt', label: 'Bloqueada', value: '2026-01-02', disabled: true },
      { id: 'yesterday', label: 'Ayer', value: () => getDaysAgo(1) },
    ],
    defaultValue: getToday(),
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Navegación con teclado' });
    const todayBtn = within(group).getByRole('radio', { name: 'Hoy' });
    const disabledBtn = within(group).getByRole('radio', { name: 'Bloqueada' });
    const yesterdayBtn = within(group).getByRole('radio', { name: 'Ayer' });
    const otherBtn = within(group).getByRole('radio', { name: 'Otra...' });

    await expect(todayBtn).toHaveAttribute('tabindex', '0');
    await expect(disabledBtn).toHaveAttribute('tabindex', '-1');
    await expect(yesterdayBtn).toHaveAttribute('tabindex', '-1');

    todayBtn.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(yesterdayBtn).toHaveFocus();
    await expect(yesterdayBtn).toHaveAttribute('aria-checked', 'true');
    await expect(args.onChange).toHaveBeenCalledWith(getDaysAgo(1));

    await userEvent.keyboard('{End}');
    await expect(otherBtn).toHaveFocus();
    await expect(otherBtn).toHaveAttribute('aria-checked', 'true');

    await userEvent.keyboard('{Home}');
    await expect(todayBtn).toHaveFocus();
    await expect(todayBtn).toHaveAttribute('aria-checked', 'true');
  },
};

export const WithErrorAndDisabled: Story = {
  args: {
    label: 'Fecha de vencimiento',
    error: 'Selecciona una fecha válida.',
    disabled: true,
    defaultValue: '2025-05-01',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Fecha de vencimiento' });
    const todayBtn = within(group).getByRole('radio', { name: 'Hoy' });
    const dateInput = canvasElement.querySelector('input[type="date"]') as HTMLInputElement | null;

    await expect(group).toHaveAttribute('aria-invalid', 'true');
    await expect(canvas.getByText('Selecciona una fecha válida.')).toBeVisible();
    await expect(todayBtn).toBeDisabled();
    await expect(dateInput).toBeDisabled();
  },
};
