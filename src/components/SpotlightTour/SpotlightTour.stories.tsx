import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../Button';
import { SpotlightTour } from './SpotlightTour';

const meta: Meta<typeof SpotlightTour> = {
  title: 'Components/SpotlightTour',
  component: SpotlightTour,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof SpotlightTour>;

function TourDemo({ onComplete }: { onComplete?: () => void }) {
  const [open, setOpen] = React.useState(true);
  const step1Ref = React.useRef<HTMLButtonElement>(null);
  const step2Ref = React.useRef<HTMLButtonElement>(null);

  return (
    <div className="flex min-h-[260px] flex-col items-start justify-between gap-8 p-6">
      <div className="flex w-full items-center justify-between">
        <Button ref={step1Ref} variant="primary">
          Crear proyecto
        </Button>
        <Button ref={step2Ref} variant="outline">
          Invitar equipo
        </Button>
      </div>

      <Button variant="ghost" size="sm" onClick={() => setOpen(true)}>
        Reiniciar tour
      </Button>

      <SpotlightTour
        open={open}
        onOpenChange={setOpen}
        onComplete={onComplete}
        steps={[
          {
            target: step1Ref,
            title: 'Paso 1: Crea tu proyecto',
            description: 'Haz clic aquí para iniciar un nuevo espacio de trabajo.',
            placement: 'bottom',
          },
          {
            target: step2Ref,
            title: 'Paso 2: Invita a tu equipo',
            description: 'Colabora con tu equipo asignando roles y permisos.',
            placement: 'bottom',
          },
        ]}
      />
    </div>
  );
}

export const Default: Story = {
  args: {
    onComplete: fn(),
  },
  render: (args) => <TourDemo onComplete={args.onComplete} />,
  play: async ({ args }) => {
    const body = within(document.body);
    const dialog = await body.findByRole('dialog', { name: 'Guided tour' });
    await expect(dialog).toBeInTheDocument();
    await expect(within(dialog).getByText('Paso 1: Crea tu proyecto')).toBeInTheDocument();
    await expect(within(dialog).getByText('1 / 2')).toBeInTheDocument();

    // Spotlight cutout uses fixed dark backdrop (not var(--color-neutral)) so it stays dark in dark mode
    const overlay = dialog.parentElement;
    await waitFor(async () => {
      const cutout = overlay?.querySelector<HTMLElement>('[style*="9999px"]');
      await expect(cutout).toBeInTheDocument();
      const inlineShadow = cutout?.getAttribute('style') ?? '';
      await expect(inlineShadow).not.toContain('var(--color-neutral)');
      await expect(inlineShadow).toContain('rgba(0, 0, 0, 0.6)');
      await expect(inlineShadow).toContain('9999px');
    });

    // Navigate forward with ArrowRight
    await userEvent.keyboard('{ArrowRight}');
    await expect(within(dialog).getByText('Paso 2: Invita a tu equipo')).toBeInTheDocument();
    await expect(within(dialog).getByText('2 / 2')).toBeInTheDocument();

    // Navigate back with ArrowLeft
    await userEvent.keyboard('{ArrowLeft}');
    await expect(within(dialog).getByText('Paso 1: Crea tu proyecto')).toBeInTheDocument();

    // Click Next then Finish
    await userEvent.click(within(dialog).getByRole('button', { name: 'Next' }));
    await userEvent.click(within(dialog).getByRole('button', { name: 'Finish' }));
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(body.queryByRole('dialog', { name: 'Guided tour' })).not.toBeInTheDocument();
  },
};

export const EscapeClosesTour: Story = {
  render: () => <TourDemo />,
  play: async () => {
    const body = within(document.body);
    await body.findByRole('dialog', { name: 'Guided tour' });
    await userEvent.keyboard('{Escape}');
    await expect(body.queryByRole('dialog', { name: 'Guided tour' })).not.toBeInTheDocument();
  },
};

export const DarkModeBackdrop: Story = {
  render: () => (
    <div className="dark">
      <TourDemo />
    </div>
  ),
  play: async () => {
    const body = within(document.body);
    await body.findByRole('dialog', { name: 'Guided tour' });
    await waitFor(() => {
      const cutout = document.querySelector<HTMLElement>('[style*="9999px"]');
      expect(cutout).toBeInTheDocument();
      const boxShadow = window.getComputedStyle(cutout!).boxShadow;
      expect(boxShadow).toContain('rgba(0, 0, 0, 0.6)');
      expect(boxShadow).not.toContain('255, 255, 255');
    });
  },
};
