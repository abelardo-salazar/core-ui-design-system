import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';
import { Input } from '../Input';
import { FormField } from './FormField';

const meta: Meta<typeof FormField> = {
  title: 'Components/FormField',
  component: FormField,
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof FormField>;

export const Default: Story = {
  render: () => (
    <FormField
      label="Correo electrónico"
      htmlFor="email-field"
      description="Usaremos este correo para enviarte notificaciones."
      className="w-[320px]"
    >
      <Input id="email-field" type="email" placeholder="nombre@ejemplo.com" />
    </FormField>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Correo electrónico');
    await expect(input).toBeInTheDocument();
    await expect(
      canvas.getByText('Usaremos este correo para enviarte notificaciones.'),
    ).toBeInTheDocument();
  },
};

export const WithError: Story = {
  render: () => (
    <FormField
      label="Nombre completo"
      htmlFor="name-field"
      description="Este texto no debería mostrarse cuando hay error."
      error="El nombre es obligatorio."
      required
      className="w-[320px]"
    >
      <Input id="name-field" aria-invalid="true" />
    </FormField>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const alert = canvas.getByRole('alert');
    await expect(alert).toHaveTextContent('El nombre es obligatorio.');
    await expect(
      canvas.queryByText('Este texto no debería mostrarse cuando hay error.'),
    ).not.toBeInTheDocument();
    await expect(canvas.getByText('*')).toBeInTheDocument();
  },
};
