import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { BellIcon, ChevronRightIcon, GearIcon, PersonIcon } from '@radix-ui/react-icons';
import { ListItem } from './ListItem';

const meta: Meta<typeof ListItem> = {
  title: 'Components/ListItem',
  component: ListItem,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof ListItem>;

export const Static: Story = {
  render: () => (
    <div className="w-80 rounded-box border border-base-300 bg-base-100">
      <ListItem
        leading={<PersonIcon aria-hidden="true" />}
        title="Abelardo Salazar"
        subtitle="Administrador"
        trailing={<span className="text-xs">Activo</span>}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Abelardo Salazar')).toBeInTheDocument();
    await expect(canvas.getByText('Administrador')).toBeInTheDocument();
  },
};

export const InteractiveButton: Story = {
  render: () => {
    const handleClick = fn();
    return (
      <div className="w-80 rounded-box border border-base-300 bg-base-100">
        <ListItem
          interactive
          onClick={handleClick}
          leading={<BellIcon aria-hidden="true" />}
          title="Notificaciones"
          subtitle="Push y correo habilitados"
          trailing={<ChevronRightIcon aria-hidden="true" />}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: /Notificaciones/i });
    await expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    await userEvent.click(button);
  },
};

export const InteractiveLink: Story = {
  render: () => (
    <div className="w-80 rounded-box border border-base-300 bg-base-100">
      <ListItem
        href="#configuracion"
        leading={<GearIcon aria-hidden="true" />}
        title="Configuración"
        subtitle="Preferencias de la cuenta"
        trailing={<ChevronRightIcon aria-hidden="true" />}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link', { name: /Configuración/i });
    await expect(link).toHaveAttribute('href', '#configuracion');
    await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  },
};

export const DenseAndDividers: Story = {
  render: () => (
    <div className="w-80 overflow-hidden rounded-box border border-base-300 bg-base-100">
      <ListItem dense divider title="Perfil" trailing={<ChevronRightIcon aria-hidden="true" />} />
      <ListItem
        dense
        divider
        title="Seguridad"
        trailing={<ChevronRightIcon aria-hidden="true" />}
      />
      <ListItem dense title="Facturación" trailing={<ChevronRightIcon aria-hidden="true" />} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const perfil = canvas.getByText('Perfil').closest('div');
    await expect(perfil?.className.split(' ')).toContain('min-h-11');
  },
};

export const Disabled: Story = {
  render: () => (
    <div className="w-80 overflow-hidden rounded-box border border-base-300 bg-base-100">
      <ListItem
        interactive
        disabled
        divider
        onClick={fn()}
        title="Botón deshabilitado"
        subtitle="No disponible"
      />
      <ListItem
        href="#deshabilitado"
        disabled
        title="Enlace deshabilitado"
        subtitle="Sin permisos"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: /Botón deshabilitado/i });
    await expect(button).toBeDisabled();
    const linkText = canvas.getByText('Enlace deshabilitado').closest('a');
    await expect(linkText).toHaveAttribute('aria-disabled', 'true');
    await expect(linkText).not.toHaveAttribute('href');
  },
};
