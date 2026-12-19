import * as React from 'react';
import { cn } from '../../utils/cn';

export interface ListItemBaseProps {
  /** Leading visual slot (icon, avatar, thumbnail). */
  leading?: React.ReactNode;
  /** Primary row label. */
  title: React.ReactNode;
  /** Optional secondary line below `title`. */
  subtitle?: React.ReactNode;
  /** Trailing slot (chevron, badge, metadata, action). */
  trailing?: React.ReactNode;
  /** Adds a bottom hairline divider using `border-base-300`. @default false */
  divider?: boolean;
  /** Reduces vertical padding while keeping a 44px minimum height. @default false */
  dense?: boolean;
  /** Visually dims the row and disables interaction. @default false */
  disabled?: boolean;
  className?: string;
}

export type ListItemStaticProps = ListItemBaseProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, keyof ListItemBaseProps | 'children' | 'onClick'> & {
    interactive?: false;
    href?: never;
    onClick?: never;
  };

export type ListItemButtonProps = ListItemBaseProps &
  Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    keyof ListItemBaseProps | 'children' | 'onClick' | 'disabled'
  > & {
    /** Renders the row as an accessible `<button>`. Requires `onClick`. */
    interactive: true;
    onClick: React.MouseEventHandler<HTMLButtonElement>;
    href?: never;
  };

export type ListItemLinkProps = ListItemBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ListItemBaseProps | 'children'> & {
    /** Renders the row as an accessible `<a>` link. */
    href: string;
    interactive?: never;
  };

export type ListItemProps = ListItemStaticProps | ListItemButtonProps | ListItemLinkProps;

const interactiveClassName =
  'transition-colors cursor-pointer [-webkit-tap-highlight-color:transparent] hover:bg-base-200 not-disabled:not-aria-disabled:active:bg-base-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary';

/**
 * Row primitive for settings lists, menus, and directories. Server-safe: no hooks, no `'use client'`.
 * Renders as a static `<div>`, a `<button>` (`interactive: true` + `onClick`), or an `<a>` (`href`),
 * always preserving at least a 44px touch target height.
 */
const ListItem = React.forwardRef<HTMLElement, ListItemProps>((props, ref) => {
  const {
    leading,
    title,
    subtitle,
    trailing,
    divider = false,
    dense = false,
    disabled = false,
    className,
  } = props;

  const isInteractive = Boolean(props.interactive || props.href !== undefined);

  const rootClassName = cn(
    'flex w-full items-center gap-3 px-4 text-left text-base-content',
    dense ? 'min-h-11 py-2' : 'min-h-11 py-3',
    divider && 'border-b border-base-300',
    isInteractive && interactiveClassName,
    disabled && 'pointer-events-none opacity-50',
    className,
  );

  const content = (
    <>
      {leading !== undefined && leading !== null && (
        <span className="flex shrink-0 items-center justify-center text-base-content/70 [&_svg]:size-5">
          {leading}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-base-content">{title}</span>
        {subtitle !== undefined && subtitle !== null && (
          <span className="block truncate text-xs text-base-content/70">{subtitle}</span>
        )}
      </span>
      {trailing !== undefined && trailing !== null && (
        <span className="flex shrink-0 items-center gap-2 text-base-content/70 [&_svg]:size-4">
          {trailing}
        </span>
      )}
    </>
  );

  if (props.href !== undefined) {
    const {
      leading: _l,
      title: _t,
      subtitle: _st,
      trailing: _tr,
      divider: _d,
      dense: _de,
      disabled: _dis,
      className: _c,
      interactive: _i,
      href,
      tabIndex,
      ...anchorProps
    } = props;
    void _l;
    void _t;
    void _st;
    void _tr;
    void _d;
    void _de;
    void _dis;
    void _c;
    void _i;
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={disabled ? undefined : href}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : tabIndex}
        className={rootClassName}
        {...anchorProps}
      >
        {content}
      </a>
    );
  }

  if (props.interactive) {
    const {
      leading: _l,
      title: _t,
      subtitle: _st,
      trailing: _tr,
      divider: _d,
      dense: _de,
      disabled: _dis,
      className: _c,
      interactive: _i,
      href: _h,
      type,
      ...buttonProps
    } = props;
    void _l;
    void _t;
    void _st;
    void _tr;
    void _d;
    void _de;
    void _dis;
    void _c;
    void _i;
    void _h;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type ?? 'button'}
        disabled={disabled}
        className={rootClassName}
        {...buttonProps}
      >
        {content}
      </button>
    );
  }

  const {
    leading: _l,
    title: _t,
    subtitle: _st,
    trailing: _tr,
    divider: _d,
    dense: _de,
    disabled: _dis,
    className: _c,
    interactive: _i,
    href: _h,
    onClick: _oc,
    ...divProps
  } = props;
  void _l;
  void _t;
  void _st;
  void _tr;
  void _d;
  void _de;
  void _dis;
  void _c;
  void _i;
  void _h;
  void _oc;

  return (
    <div
      ref={ref as React.Ref<HTMLDivElement>}
      aria-disabled={disabled || undefined}
      className={rootClassName}
      {...divProps}
    >
      {content}
    </div>
  );
});

ListItem.displayName = 'ListItem';

export { ListItem };
