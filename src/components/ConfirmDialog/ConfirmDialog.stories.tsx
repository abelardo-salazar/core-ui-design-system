import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ConfirmDialog } from './ConfirmDialog';

const meta: Meta<typeof ConfirmDialog> = {
  title: 'Components/ConfirmDialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof ConfirmDialog>;

export const DestructiveWithSecondary: Story = {
  args: {
    open: true,
    onOpenChange: fn(),
    title: 'Eliminar proyecto',
    description: 'Esta acción no se puede deshacer. Puedes archivarlo si solo quieres ocultarlo.',
    tone: 'destructive',
    confirmLabel: 'Eliminar',
    cancelLabel: 'Cancelar',
    secondaryAction: {
      label: 'Archivar',
      onClick: fn(),
    },
    onConfirm: fn(),
  },
  play: async ({ args }) => {
    const dialog = within(document.body).getByRole('dialog');
    const confirmBtn = within(dialog).getByRole('button', { name: 'Eliminar' });
    const archiveBtn = within(dialog).getByRole('button', { name: 'Archivar' });
    const cancelBtn = within(dialog).getByRole('button', { name: 'Cancelar' });

    await expect(confirmBtn).toBeEnabled();
    await userEvent.click(archiveBtn);
    await expect(args.secondaryAction?.onClick).toHaveBeenCalledTimes(1);

    await userEvent.click(confirmBtn);
    await expect(args.onConfirm).toHaveBeenCalledTimes(1);

    await userEvent.click(cancelBtn);
    await expect(args.onOpenChange).toHaveBeenCalledWith(false);
  },
};

export const WarningTone: Story = {
  args: {
    open: true,
    onOpenChange: fn(),
    title: 'Cambiar plan',
    description: 'Perderás acceso a las funciones avanzadas al final del ciclo.',
    tone: 'warning',
    confirmLabel: 'Continuar',
    onConfirm: fn(),
  },
  play: async () => {
    const dialog = within(document.body).getByRole('dialog');
    await expect(within(dialog).getByRole('button', { name: 'Continuar' })).toBeInTheDocument();
  },
};

export const PendingBlocksDismiss: Story = {
  args: {
    open: true,
    onOpenChange: fn(),
    title: 'Eliminando cuenta',
    description: 'Por favor espera mientras completamos la solicitud.',
    tone: 'destructive',
    confirmLabel: 'Eliminar',
    pendingLabel: 'Eliminando...',
    isPending: true,
    onConfirm: fn(),
  },
  play: async ({ args }) => {
    const dialog = within(document.body).getByRole('dialog');
    const confirmBtn = within(dialog).getByRole('button', { name: 'Eliminando...' });
    const cancelBtn = within(dialog).getByRole('button', { name: 'Cancelar' });

    await expect(confirmBtn).toBeDisabled();
    await expect(confirmBtn).toHaveAttribute('aria-busy', 'true');
    await expect(cancelBtn).toBeDisabled();

    await userEvent.keyboard('{Escape}');
    await expect(args.onOpenChange).not.toHaveBeenCalled();
  },
};

export const WithErrorMessage: Story = {
  args: {
    open: true,
    onOpenChange: fn(),
    title: 'Guardar cambios',
    description: 'Confirma para aplicar la nueva configuración.',
    tone: 'primary',
    errorMessage: 'No se pudo completar la operación. Inténtalo de nuevo.',
    onConfirm: fn(),
  },
  play: async () => {
    const dialog = within(document.body).getByRole('dialog');
    const alert = within(dialog).getByRole('alert');
    await expect(alert).toHaveTextContent('No se pudo completar la operación. Inténtalo de nuevo.');
  },
};
