import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Button } from '../Button';
import { SectionCardHeader } from './SectionCardHeader';

const meta: Meta<typeof SectionCardHeader> = {
  title: 'Components/SectionCardHeader',
  component: SectionCardHeader,
  tags: ['autodocs'],
  args: {
    title: 'Resumen mensual',
    description: 'Distribución de ingresos y gastos del periodo actual.',
    actions: (
      <>
        <Button size="sm" variant="outline">
          Exportar
        </Button>
        <Button size="sm">Nuevo registro</Button>
      </>
    ),
  },
};

export default meta;
type Story = StoryObj<typeof SectionCardHeader>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole('heading', { level: 3, name: 'Resumen mensual' });
    await expect(heading).toBeInTheDocument();
    await expect(
      canvas.getByText('Distribución de ingresos y gastos del periodo actual.'),
    ).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Exportar' })).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Nuevo registro' })).toBeInTheDocument();
  },
};

export const InlineActions: Story = {
  args: {
    actionsLayout: 'inline',
    as: 'h2',
    actions: (
      <Button size="sm" variant="ghost">
        Ver todo
      </Button>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole('heading', { level: 2, name: 'Resumen mensual' });
    await expect(heading).toBeInTheDocument();
    const root = canvasElement.firstElementChild;
    await expect(root?.className).toContain('flex-row');
  },
};

export const TitleOnly: Story = {
  args: {
    description: undefined,
    actions: undefined,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { level: 3, name: 'Resumen mensual' }),
    ).toBeInTheDocument();
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
  },
};
