import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { OfflineBanner } from './OfflineBanner';

const meta: Meta<typeof OfflineBanner> = {
  title: 'Components/OfflineBanner',
  component: OfflineBanner,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof OfflineBanner>;

export const DefaultOffline: Story = {
  args: {
    tone: 'offline',
    title: 'Sin conexión a internet',
    description: 'Los registros se sincronizarán al recuperar la red.',
    onRetry: fn(),
    retryLabel: 'Reintentar',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const status = canvas.getByRole('status');
    await expect(status).toHaveAttribute('aria-live', 'polite');
    await expect(status).toHaveTextContent('Sin conexión a internet');

    const retryBtn = canvas.getByRole('button', { name: 'Reintentar' });
    await userEvent.click(retryBtn);
    await expect(args.onRetry).toHaveBeenCalledOnce();
  },
};

export const Tones: Story = {
  render: () => (
    <div className="flex flex-col">
      <OfflineBanner
        tone="offline"
        title="Sin conexión"
        description="Modo local activo."
      />
      <OfflineBanner
        tone="cached"
        title="Mostrando datos en caché"
        description="Última actualización hace 5 min."
      />
      <OfflineBanner
        tone="degraded"
        title="Lector QR desconectado"
        description="Verifica el cable USB o reinicia el servicio."
        onRetry={() => {}}
        retryLabel="Reconectar"
      />
    </div>
  ),
};

export const Hidden: Story = {
  args: {
    visible: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument();
  },
};
