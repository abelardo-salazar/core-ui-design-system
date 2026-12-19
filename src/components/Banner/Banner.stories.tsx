import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Button } from '../Button';
import { Banner } from './Banner';

const meta: Meta<typeof Banner> = {
  title: 'Components/Banner',
  component: Banner,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof Banner>;

export const Default: Story = {
  args: {
    variant: 'info',
    children: 'Mantenimiento programado hoy a las 23:00 h.',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const banner = canvas.getByRole('status');
    await expect(banner).toHaveTextContent('Mantenimiento programado hoy a las 23:00 h.');
  },
};

export const WarningDismissibleWithAction: Story = {
  args: {
    variant: 'warning',
    children: 'Aforo al 92 % de capacidad en Sala Principal.',
    action: (
      <Button variant="outline" size="sm">
        Ver sala
      </Button>
    ),
    onDismiss: fn(),
    dismissLabel: 'Cerrar aviso',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('alert')).toBeInTheDocument();
    const dismissBtn = canvas.getByRole('button', { name: 'Cerrar aviso' });
    await expect(dismissBtn.className.split(' ')).toEqual(expect.arrayContaining(['h-11', 'w-11']));
    await userEvent.click(dismissBtn);
    await expect(args.onDismiss).toHaveBeenCalledOnce();
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col">
      <Banner variant="info">Aviso informativo del sistema.</Banner>
      <Banner variant="success">Sincronización completada correctamente.</Banner>
      <Banner variant="warning">Umbral de ocupación cercano al límite.</Banner>
      <Banner variant="error">Error al conectar con el lector de códigos.</Banner>
      <Banner variant="neutral">Modo de solo lectura activado.</Banner>
    </div>
  ),
};
