import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Stepper, StepperContent, StepperItem } from './Stepper';

const meta: Meta<typeof Stepper> = {
  title: 'Components/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof Stepper>;

export const Horizontal: Story = {
  render: () => (
    <Stepper aria-label="Progreso del pedido">
      <StepperItem step={1} title="Cuenta" status="completed" />
      <StepperItem step={2} title="Envío" status="current" />
      <StepperItem step={3} title="Pago" status="upcoming" />
      <StepperItem step={4} title="Confirmación" status="upcoming" />
    </Stepper>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const items = canvas.getAllByRole('listitem');
    await expect(items).toHaveLength(4);
    await expect(items[1]).toHaveAttribute('aria-current', 'step');
  },
};

export const Vertical: Story = {
  render: () => (
    <Stepper orientation="vertical" aria-label="Configuración inicial">
      <StepperItem
        step={1}
        title="Crear organización"
        description="Nombre y dominio del espacio"
        status="completed"
      />
      <StepperItem
        step={2}
        title="Invitar equipo"
        description="Asigna roles y permisos"
        status="current"
      />
      <StepperItem
        step={3}
        title="Publicar"
        description="Revisa y activa el entorno"
        status="upcoming"
      />
    </Stepper>
  ),
};

export const WithError: Story = {
  render: () => (
    <Stepper aria-label="Verificación">
      <StepperItem step={1} title="Datos" status="completed" />
      <StepperItem step={2} title="Identidad" description="Documento ilegible" status="error" />
      <StepperItem step={3} title="Revisión" status="upcoming" />
    </Stepper>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const items = canvas.getAllByRole('listitem');
    await expect(items[1]).toHaveAttribute('data-status', 'error');
  },
};

export const ClickableSteps: Story = {
  args: {
    onStepClick: fn(),
  },
  render: (args) => (
    <Stepper aria-label="Pasos navegables" onStepClick={args.onStepClick}>
      <StepperItem step={1} title="Perfil" status="completed" />
      <StepperItem step={2} title="Plan" status="current" />
      <StepperItem step={3} title="Resumen" status="upcoming" disabled />
    </Stepper>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const step1 = canvas.getByRole('button', { name: /Perfil/i });
    await userEvent.click(step1);
    await expect(args.onStepClick).toHaveBeenCalledWith(1);

    const step3 = canvas.getByRole('button', { name: /Resumen/i });
    await expect(step3).toBeDisabled();
  },
};

export const WithContent: Story = {
  render: () => (
    <Stepper orientation="vertical" aria-label="Guía de despliegue">
      <StepperItem step={1} title="Instalar dependencias" status="completed" />
      <StepperItem step={2} title="Configurar variables" status="current">
        <StepperContent>
          <p>Agrega las credenciales de entorno antes de continuar.</p>
        </StepperContent>
      </StepperItem>
      <StepperItem step={3} title="Desplegar" status="upcoming" />
    </Stepper>
  ),
};
