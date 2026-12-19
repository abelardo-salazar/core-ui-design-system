import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ChecklistCard } from './ChecklistCard';

const meta: Meta<typeof ChecklistCard> = {
  title: 'Components/ChecklistCard',
  component: ChecklistCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ChecklistCard>;

export const Default: Story = {
  args: {
    title: 'Configura tu espacio',
    description: 'Completa estos pasos para comenzar a operar.',
    dismissible: true,
    onDismiss: fn(),
    steps: [
      {
        id: 'org',
        title: 'Crear organización',
        description: 'Define el nombre y la zona horaria.',
        completed: true,
      },
      {
        id: 'billing',
        title: 'Conectar método de pago',
        description: 'Necesario para activar la facturación automática.',
        completed: false,
        actionLabel: 'Configurar',
        onAction: fn(),
      },
      {
        id: 'team',
        title: 'Invitar al equipo',
        completed: false,
        actionLabel: 'Invitar',
        href: '#invitar',
      },
    ],
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('1 / 3')).toBeInTheDocument();

    const progress = canvas.getByRole('progressbar');
    await expect(progress).toHaveAttribute('aria-valuenow', '33');

    const actionButton = canvas.getByRole('button', { name: 'Configurar' });
    await userEvent.click(actionButton);
    await expect(args.steps[1].onAction).toHaveBeenCalledTimes(1);

    const link = canvas.getByRole('link', { name: 'Invitar' });
    await expect(link).toHaveAttribute('href', '#invitar');

    const dismissBtn = canvas.getByRole('button', { name: 'Dismiss checklist' });
    await userEvent.click(dismissBtn);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AllCompleted: Story = {
  args: {
    title: 'Configuración lista',
    steps: [
      { id: '1', title: 'Cuenta verificada', completed: true },
      { id: '2', title: 'Primer proyecto creado', completed: true },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('2 / 2')).toBeInTheDocument();
    const progress = canvas.getByRole('progressbar');
    await expect(progress).toHaveAttribute('aria-valuenow', '100');
  },
};
