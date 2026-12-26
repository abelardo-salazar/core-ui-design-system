import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { DashboardIcon, GearIcon, HomeIcon, PlusIcon, ReaderIcon } from '@radix-ui/react-icons';
import {
  AppShell,
  AppShellBottomBar,
  AppShellBottomBarAction,
  AppShellBottomBarItem,
  AppShellHeader,
  AppShellMain,
  AppShellSidebar,
  AppShellSidebarGroup,
  AppShellSidebarItem,
} from './AppShell';

const meta: Meta<typeof AppShell> = {
  title: 'Components/AppShell',
  component: AppShell,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof AppShell>;

function DemoShell({
  defaultCollapsed = false,
  collapsed,
  onCollapsedChange,
  onActionClick,
}: {
  defaultCollapsed?: boolean;
  collapsed?: boolean;
  onCollapsedChange?: (next: boolean) => void;
  onActionClick?: () => void;
}) {
  return (
    <AppShell
      defaultCollapsed={defaultCollapsed}
      collapsed={collapsed}
      onCollapsedChange={onCollapsedChange}
      className="min-h-[420px]"
    >
      <AppShellSidebar
        header={<span className="text-sm font-semibold text-base-content">Mi App</span>}
        footer={
          <AppShellSidebarItem icon={<GearIcon />} href="#settings">
            Configuración
          </AppShellSidebarItem>
        }
      >
        <AppShellSidebarGroup label="Principal">
          <AppShellSidebarItem icon={<HomeIcon />} href="#home" active>
            Inicio
          </AppShellSidebarItem>
          <AppShellSidebarItem icon={<DashboardIcon />} href="#dashboard">
            Panel
          </AppShellSidebarItem>
        </AppShellSidebarGroup>
        <AppShellSidebarGroup label="Gestión">
          <AppShellSidebarItem icon={<ReaderIcon />} href="#docs">
            Documentos
          </AppShellSidebarItem>
        </AppShellSidebarGroup>
      </AppShellSidebar>

      <div className="flex min-w-0 flex-1 flex-col">
        <AppShellHeader>
          <h1 className="text-base font-semibold">Resumen</h1>
        </AppShellHeader>
        <AppShellMain className="p-6">
          <p className="text-sm text-base-content/70">Contenido principal de la aplicación.</p>
        </AppShellMain>
      </div>

      <AppShellBottomBar aria-label="Navegación móvil">
        <a
          href="#home"
          aria-current="page"
          className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-0.5 text-xs font-medium text-primary"
        >
          <HomeIcon aria-hidden="true" className="h-5 w-5" />
          <span>Inicio</span>
        </a>
        <AppShellBottomBarAction aria-label="Crear nuevo" onClick={onActionClick}>
          <PlusIcon aria-hidden="true" className="h-5 w-5" />
        </AppShellBottomBarAction>
        <a
          href="#docs"
          className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-0.5 text-xs font-medium text-base-content/70"
        >
          <ReaderIcon aria-hidden="true" className="h-5 w-5" />
          <span>Docs</span>
        </a>
      </AppShellBottomBar>
    </AppShell>
  );
}

export const Default: Story = {
  render: () => <DemoShell />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const sidebar = canvas.getByRole('complementary', { name: 'Sidebar navigation' });
    const activeLink = within(sidebar).getByRole('link', { name: 'Inicio' });
    await expect(activeLink).toHaveAttribute('aria-current', 'page');

    const collapseBtn = canvas.getByRole('button', { name: 'Collapse sidebar' });
    await expect(collapseBtn).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(collapseBtn);

    const expandBtn = canvas.getByRole('button', { name: 'Expand sidebar' });
    await expect(expandBtn).toHaveAttribute('aria-expanded', 'false');
  },
};

export const CollapsedSidebar: Story = {
  render: () => <DemoShell defaultCollapsed />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const expandBtn = canvas.getByRole('button', { name: 'Expand sidebar' });
    await expect(expandBtn).toHaveAttribute('aria-expanded', 'false');
  },
};

export const ControlledCollapse: Story = {
  render: function Render() {
    const [collapsed, setCollapsed] = React.useState(false);
    return <DemoShell collapsed={collapsed} onCollapsedChange={setCollapsed} />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const collapseBtn = canvas.getByRole('button', { name: 'Collapse sidebar' });
    await userEvent.click(collapseBtn);
    await expect(canvas.getByRole('button', { name: 'Expand sidebar' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  },
};

export const WithBottomBarAction: Story = {
  args: {},
  render: () => {
    const onAction = fn();
    return <DemoShell onActionClick={onAction} />;
  },
};

export const WithBadgesAndAccessibility: Story = {
  render: function Render() {
    const [routeAnnouncement, setRouteAnnouncement] = React.useState('Página actual: Inicio');
    return (
      <AppShell
        skipToContentHref="#main-content"
        skipToContentLabel="Saltar al contenido principal"
        routeAnnouncement={routeAnnouncement}
        className="min-h-[420px]"
      >
        <AppShellSidebar
          header={<span className="text-sm font-semibold text-base-content">Mi App</span>}
        >
          <AppShellSidebarGroup label="Principal">
            <AppShellSidebarItem
              icon={<HomeIcon />}
              href="#home"
              active
              onClick={() => setRouteAnnouncement('Página actual: Inicio')}
            >
              Inicio
            </AppShellSidebarItem>
            <AppShellSidebarItem
              icon={<DashboardIcon />}
              href="#alerts"
              badge={5}
              badgeVariant="destructive"
              badgeSrLabel="5 alertas pendientes"
              onClick={() => setRouteAnnouncement('Página actual: Alertas')}
            >
              Alertas
            </AppShellSidebarItem>
            <AppShellSidebarItem
              icon={<ReaderIcon />}
              href="#docs"
              badge="Nuevo"
              badgeVariant="secondary"
              badgeSrLabel="Sección nueva"
            >
              Documentos
            </AppShellSidebarItem>
          </AppShellSidebarGroup>
        </AppShellSidebar>

        <div className="flex min-w-0 flex-1 flex-col">
          <AppShellHeader>
            <h1 className="text-base font-semibold">Resumen</h1>
          </AppShellHeader>
          <AppShellMain id="main-content" className="p-6">
            <p className="text-sm text-base-content/70">Contenido principal con skip link.</p>
          </AppShellMain>
        </div>

        <AppShellBottomBar aria-label="Navegación móvil">
          <AppShellBottomBarItem
            icon={<HomeIcon />}
            label="Inicio"
            href="#home"
            active
            badgeCount={0}
          />
          <AppShellBottomBarItem
            icon={<DashboardIcon />}
            label="Alertas"
            href="#alerts"
            badgeCount={120}
            badgeTone="error"
            badgeSrLabel="120 alertas sin leer"
          />
          <AppShellBottomBarItem asChild icon={<ReaderIcon />} label="Docs">
            <a href="#docs">Docs</a>
          </AppShellBottomBarItem>
        </AppShellBottomBar>
      </AppShell>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const skipLink = canvas.getByRole('link', { name: 'Saltar al contenido principal' });
    await expect(skipLink).toHaveAttribute('href', '#main-content');

    const announcer = canvas.getByRole('status');
    await expect(announcer).toHaveAttribute('aria-live', 'polite');
    await expect(announcer).toHaveAttribute('aria-atomic', 'true');
    await expect(announcer).toHaveTextContent('Página actual: Inicio');

    const sidebar = canvas.getByRole('complementary', { name: 'Sidebar navigation' });
    const alertsItem = within(sidebar).getByRole('link', { name: /Alertas/ });
    await expect(alertsItem).toHaveTextContent('5 alertas pendientes');
    const visualBadge = alertsItem.querySelector('div[aria-hidden="true"]');
    await expect(visualBadge).toHaveTextContent('5');

    const bottomBar = canvas.getByRole('navigation', { name: 'Navegación móvil' });
    const bottomAlerts = within(bottomBar).getByRole('link', { name: /Alertas/ });
    await expect(bottomAlerts).toHaveTextContent('99+');
    await expect(bottomAlerts).toHaveTextContent('120 alertas sin leer');

    const bottomHome = within(bottomBar).getByRole('link', { name: 'Inicio' });
    await expect(bottomHome).toHaveAttribute('aria-current', 'page');

    const collapseBtn = canvas.getByRole('button', { name: 'Collapse sidebar' });
    await userEvent.click(collapseBtn);
    await expect(alertsItem).toHaveTextContent('5 alertas pendientes');
  },
};
