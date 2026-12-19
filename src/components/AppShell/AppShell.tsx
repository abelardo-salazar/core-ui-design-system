'use client';

import * as React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons';
import { Slot, Slottable } from '@radix-ui/react-slot';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { cn } from '../../utils/cn';

interface AppShellContextValue {
  collapsed: boolean;
  setCollapsed: (next: boolean) => void;
}

const AppShellContext = React.createContext<AppShellContextValue>({
  collapsed: false,
  setCollapsed: () => {},
});

function useAppShell() {
  return React.useContext(AppShellContext);
}

export interface AppShellProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Controlled collapsed state of the desktop sidebar. */
  collapsed?: boolean;
  /** Initial collapsed state of the desktop sidebar when uncontrolled. @default false */
  defaultCollapsed?: boolean;
  /** Called when the desktop sidebar collapse state changes. */
  onCollapsedChange?: (collapsed: boolean) => void;
}

/**
 * Responsive application shell with a collapsible desktop sidebar (`md+`)
 * and a fixed bottom navigation bar (`< md`) with safe-area support.
 */
const AppShell = React.forwardRef<HTMLDivElement, AppShellProps>(
  (
    {
      collapsed: collapsedProp,
      defaultCollapsed = false,
      onCollapsedChange,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const [collapsed, setCollapsed] = useControllableState<boolean>({
      prop: collapsedProp,
      defaultProp: defaultCollapsed,
      onChange: onCollapsedChange,
    });

    const contextValue = React.useMemo(
      () => ({
        collapsed: collapsed ?? false,
        setCollapsed,
      }),
      [collapsed, setCollapsed],
    );

    return (
      <AppShellContext.Provider value={contextValue}>
        <div
          ref={ref}
          data-collapsed={contextValue.collapsed ? 'true' : 'false'}
          className={cn(
            'flex min-h-dvh flex-col bg-base-100 text-base-content md:flex-row',
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </AppShellContext.Provider>
    );
  },
);
AppShell.displayName = 'AppShell';

export interface AppShellSidebarProps extends React.HTMLAttributes<HTMLElement> {
  /** Optional header slot at the top of the sidebar (e.g., brand mark or workspace switcher). */
  header?: React.ReactNode;
  /** Optional footer slot at the bottom of the sidebar (e.g., user menu). */
  footer?: React.ReactNode;
  /** Shows a collapse/expand toggle button. @default true */
  collapsible?: boolean;
  /** Accessible label for the toggle button when the sidebar is expanded. @default 'Collapse sidebar' */
  collapseLabel?: string;
  /** Accessible label for the toggle button when the sidebar is collapsed. @default 'Expand sidebar' */
  expandLabel?: string;
  /** Accessible name for the sidebar landmark. @default 'Sidebar navigation' */
  'aria-label'?: string;
}

const AppShellSidebar = React.forwardRef<HTMLElement, AppShellSidebarProps>(
  (
    {
      header,
      footer,
      collapsible = true,
      collapseLabel = 'Collapse sidebar',
      expandLabel = 'Expand sidebar',
      'aria-label': ariaLabel = 'Sidebar navigation',
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const { collapsed, setCollapsed } = useAppShell();

    return (
      <aside
        ref={ref}
        aria-label={ariaLabel}
        data-collapsed={collapsed ? 'true' : 'false'}
        className={cn(
          'hidden shrink-0 border-r border-base-300 bg-base-100 transition-[width] duration-200 md:flex md:flex-col',
          collapsed ? 'w-[4.5rem]' : 'w-64',
          className,
        )}
        {...props}
      >
        {(header !== undefined || collapsible) && (
          <div
            className={cn(
              'flex min-h-14 items-center border-b border-base-300 px-3',
              collapsed ? 'justify-center' : 'justify-between gap-2',
            )}
          >
            {header !== undefined && (
              <div className={cn('min-w-0 flex-1', collapsed && 'sr-only')}>{header}</div>
            )}
            {collapsible && (
              <button
                type="button"
                aria-expanded={!collapsed}
                aria-label={collapsed ? expandLabel : collapseLabel}
                onClick={() => setCollapsed(!collapsed)}
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer select-none items-center justify-center rounded-md text-base-content/70 transition-colors [-webkit-tap-highlight-color:transparent] hover:bg-base-200 hover:text-base-content enabled:active:bg-base-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {collapsed ? (
                  <ChevronRightIcon aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <ChevronLeftIcon aria-hidden="true" className="h-4 w-4" />
                )}
              </button>
            )}
          </div>
        )}
        <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-3">{children}</div>
        {footer !== undefined && <div className="border-t border-base-300 p-3">{footer}</div>}
      </aside>
    );
  },
);
AppShellSidebar.displayName = 'AppShellSidebar';

export interface AppShellSidebarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional group heading shown above the items when expanded. */
  label?: React.ReactNode;
}

const AppShellSidebarGroup = React.forwardRef<HTMLDivElement, AppShellSidebarGroupProps>(
  ({ label, 'aria-label': ariaLabel, className, children, ...props }, ref) => {
    const { collapsed } = useAppShell();
    const labelId = React.useId();
    const resolvedAriaLabel = ariaLabel ?? (typeof label === 'string' ? label : undefined);

    return (
      <div
        ref={ref}
        role="group"
        aria-label={collapsed ? resolvedAriaLabel : undefined}
        aria-labelledby={!collapsed && label !== undefined ? labelId : undefined}
        className={cn('flex flex-col gap-1', className)}
        {...props}
      >
        {label !== undefined && (
          <div
            id={labelId}
            className={cn(
              'px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-base-content/70',
              collapsed && 'sr-only',
            )}
          >
            {label}
          </div>
        )}
        {children}
      </div>
    );
  },
);
AppShellSidebarGroup.displayName = 'AppShellSidebarGroup';

export interface AppShellSidebarItemProps {
  /** Merges props into the single child element (e.g., a router Link). */
  asChild?: boolean;
  /** Renders as an `<a>` link when provided. */
  href?: string;
  /** Leading icon element. */
  icon?: React.ReactNode;
  /** Marks the current page with `aria-current="page"` and a non-color active indicator. */
  active?: boolean;
  /** Optional trailing badge or counter (hidden visually when collapsed). */
  badge?: React.ReactNode;
  /** Disables interaction. */
  disabled?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  children?: React.ReactNode;
  'aria-label'?: string;
  title?: string;
}

const AppShellSidebarItem = React.forwardRef<HTMLElement, AppShellSidebarItemProps>(
  (
    {
      asChild = false,
      href,
      icon,
      active = false,
      badge,
      disabled = false,
      className,
      onClick,
      children,
      'aria-label': ariaLabel,
      title,
    },
    ref,
  ) => {
    const { collapsed } = useAppShell();
    const Comp: React.ElementType = asChild ? Slot : href !== undefined ? 'a' : 'button';
    const buttonProps = !asChild && href === undefined ? { type: 'button' as const, disabled } : {};
    const anchorProps = !asChild && href !== undefined ? { href } : {};

    return (
      <Comp
        ref={ref}
        aria-current={active ? 'page' : undefined}
        aria-disabled={disabled || undefined}
        aria-label={ariaLabel}
        title={collapsed ? (title ?? (typeof children === 'string' ? children : undefined)) : title}
        onClick={disabled ? undefined : onClick}
        className={cn(
          'relative flex min-h-11 w-full cursor-pointer select-none items-center gap-3 rounded-md px-3 text-left text-sm font-medium transition-colors [-webkit-tap-highlight-color:transparent] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
          active
            ? 'bg-primary/10 text-primary before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-r-full before:bg-primary'
            : 'text-base-content/80 hover:bg-base-200 hover:text-base-content not-disabled:not-aria-disabled:active:bg-base-200',
          disabled && 'pointer-events-none opacity-50',
          collapsed && 'justify-center px-0',
          className,
        )}
        {...buttonProps}
        {...anchorProps}
      >
        {icon !== undefined && icon !== null && (
          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center [&_svg]:h-5 [&_svg]:w-5"
          >
            {icon}
          </span>
        )}
        <Slottable>
          <span className={cn('min-w-0 flex-1 truncate', collapsed && 'sr-only')}>{children}</span>
        </Slottable>
        {badge !== undefined && badge !== null && !collapsed && (
          <span className="shrink-0">{badge}</span>
        )}
      </Comp>
    );
  },
);
AppShellSidebarItem.displayName = 'AppShellSidebarItem';

export type AppShellHeaderProps = React.HTMLAttributes<HTMLElement>;

const AppShellHeader = React.forwardRef<HTMLElement, AppShellHeaderProps>(
  ({ className, ...props }, ref) => (
    <header
      ref={ref}
      className={cn(
        'sticky top-0 z-20 flex min-h-14 items-center gap-3 border-b border-base-300 bg-base-100/95 px-4 backdrop-blur',
        className,
      )}
      {...props}
    />
  ),
);
AppShellHeader.displayName = 'AppShellHeader';

export type AppShellMainProps = React.HTMLAttributes<HTMLElement>;

const AppShellMain = React.forwardRef<HTMLElement, AppShellMainProps>(
  ({ className, ...props }, ref) => (
    <main
      ref={ref}
      className={cn(
        'min-w-0 flex-1 pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0',
        className,
      )}
      {...props}
    />
  ),
);
AppShellMain.displayName = 'AppShellMain';

export interface AppShellBottomBarProps extends React.HTMLAttributes<HTMLElement> {
  /** Accessible name for the mobile bottom navigation landmark. @default 'Bottom navigation' */
  'aria-label'?: string;
}

const AppShellBottomBar = React.forwardRef<HTMLElement, AppShellBottomBarProps>(
  ({ 'aria-label': ariaLabel = 'Bottom navigation', className, ...props }, ref) => (
    <nav
      ref={ref}
      aria-label={ariaLabel}
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 flex min-h-14 items-center justify-around border-t border-base-300 bg-base-100 px-2 pb-[env(safe-area-inset-bottom)] md:hidden',
        className,
      )}
      {...props}
    />
  ),
);
AppShellBottomBar.displayName = 'AppShellBottomBar';

export interface AppShellBottomBarActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Merges props into the single child element. */
  asChild?: boolean;
}

const AppShellBottomBarAction = React.forwardRef<HTMLButtonElement, AppShellBottomBarActionProps>(
  ({ asChild = false, className, type = 'button', ...props }, ref) => {
    const Comp: React.ElementType = asChild ? Slot : 'button';

    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(
          '-mt-5 inline-flex h-12 min-h-11 w-12 min-w-11 shrink-0 cursor-pointer select-none items-center justify-center rounded-full bg-primary text-primary-content shadow-md transition-colors [-webkit-tap-highlight-color:transparent] hover:bg-primary-focus not-disabled:not-aria-disabled:active:bg-primary-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
          className,
        )}
        {...props}
      />
    );
  },
);
AppShellBottomBarAction.displayName = 'AppShellBottomBarAction';

export {
  AppShell,
  AppShellSidebar,
  AppShellSidebarGroup,
  AppShellSidebarItem,
  AppShellHeader,
  AppShellMain,
  AppShellBottomBar,
  AppShellBottomBarAction,
};
