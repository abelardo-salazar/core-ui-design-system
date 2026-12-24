import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';
import { Breadcrumb, BreadcrumbItem } from '../Breadcrumb';
import { Button } from '../Button';
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderInlineActions,
  PageHeaderRow,
  PageHeaderTitle,
} from './PageHeader';

const meta: Meta<typeof PageHeader> = {
  title: 'Components/PageHeader',
  component: PageHeader,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof PageHeader>;

export const Default: Story = {
  render: () => (
    <PageHeader bordered>
      <Breadcrumb aria-label="Ruta de navegación">
        <BreadcrumbItem href="#inicio">Inicio</BreadcrumbItem>
        <BreadcrumbItem href="#eventos">Eventos</BreadcrumbItem>
        <BreadcrumbItem active>Asistentes</BreadcrumbItem>
      </Breadcrumb>
      <PageHeaderRow>
        <PageHeaderHeading>
          <PageHeaderTitle>Asistentes</PageHeaderTitle>
          <PageHeaderDescription>
            Gestiona el registro, acreditación y control de acceso en tiempo real.
          </PageHeaderDescription>
        </PageHeaderHeading>
        <PageHeaderActions>
          <Button variant="outline">Exportar</Button>
          <Button>Nuevo registro</Button>
        </PageHeaderActions>
      </PageHeaderRow>
    </PageHeader>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('banner')).toBeInTheDocument();
    await expect(canvas.getByRole('heading', { level: 1, name: 'Asistentes' })).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Nuevo registro' })).toBeInTheDocument();
  },
};

export const ResponsiveActions: Story = {
  render: () => (
    <PageHeader>
      <PageHeaderRow>
        <PageHeaderHeading>
          <PageHeaderTitle as="h2">Movimientos</PageHeaderTitle>
          <PageHeaderDescription>Acciones a ancho completo en mobile.</PageHeaderDescription>
        </PageHeaderHeading>
        <PageHeaderInlineActions>
          <Button variant="ghost" size="sm">
            Filtrar
          </Button>
        </PageHeaderInlineActions>
        <PageHeaderActions fullWidthMobile>
          <Button>Nuevo movimiento</Button>
        </PageHeaderActions>
      </PageHeaderRow>
    </PageHeader>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole('button', { name: 'Nuevo movimiento' });
    await expect(btn.parentElement?.className).toContain('w-full');
    await expect(btn.parentElement?.className).toContain('sm:w-auto');
  },
};
