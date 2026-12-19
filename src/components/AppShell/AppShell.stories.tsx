import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import {
  DashboardIcon,
  GearIcon,
  HomeIcon,
  PlusIcon,
  ReaderIcon,
} from '@radix-ui/react-icons';
import {
  AppShell,
  AppShellBottomBar,
  AppShellBottomBarAction,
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
