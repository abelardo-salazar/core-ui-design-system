import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { ContextualHelp } from './ContextualHelp';

const meta: Meta<typeof ContextualHelp> = {
  title: 'Components/ContextualHelp',
  component: ContextualHelp,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof ContextualHelp>;

export const Default: Story = {
  args: {
    title: 'Comisión por transacción',
    description: 'Incluye el costo de procesamiento de tarjeta y la tarifa de la plataforma.',
    tip: 'Puedes cambiar el esquema de cobro desde Configuración > Facturación.',
    triggerLabel: 'Información sobre comisión',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Información sobre comisión' });
    await expect(trigger).toBeInTheDocument();

    await userEvent.click(trigger);

    const body = within(document.body);
    await expect(await body.findByText('Comisión por transacción')).toBeInTheDocument();
    await expect(
      body.getByText('Incluye el costo de procesamiento de tarjeta y la tarifa de la plataforma.'),
    ).toBeInTheDocument();
    await expect(
      body.getByText('Puedes cambiar el esquema de cobro desde Configuración > Facturación.'),
    ).toBeInTheDocument();

    await userEvent.keyboard('{Escape}');
  },
};

export const DescriptionOnly: Story = {
  args: {
    description: 'Este campo es visible para todos los miembros del equipo.',
    side: 'right',
    align: 'start',
  },
};
