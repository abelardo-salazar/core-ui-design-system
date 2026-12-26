import * as React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { statCardDeltaVariants, statCardVariants } from './statCardVariants';

type StatCardDeltaTone = NonNullable<VariantProps<typeof statCardDeltaVariants>['tone']>;

interface StatCardBaseProps {
  /** Metric label shown above the value. */
  label: React.ReactNode;
  /** Primary KPI value (rendered with `tabular-nums`). */
  value: React.ReactNode;
  /** Optional delta or secondary comparison text (e.g. "+12% vs ayer"). */
  delta?: React.ReactNode;
  /** Semantic tone of `delta`. @default 'neutral' */
  deltaTone?: StatCardDeltaTone;
  /** Optional decorative icon rendered at the top-right. */
  icon?: React.ReactNode;
  /** Optional auxiliary hint text shown below the delta. */
  hint?: React.ReactNode;
  /** Uses tabular numerals (`tabular-nums`) for the KPI value. @default true */
  tabular?: boolean;
  /** Card density: `sm` (16px padding) or `md` (24px padding). @default 'md' */
  size?: 'sm' | 'md';
  className?: string;
}

type StatCardStaticProps = StatCardBaseProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, keyof StatCardBaseProps | 'children'> & {
    href?: never;
    asChild?: false;
    children?: never;
  };

type StatCardLinkProps = StatCardBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof StatCardBaseProps | 'children'> & {
    /** Renders the card as an interactive `<a>` link. */
    href: string;
    asChild?: false;
    children?: never;
  };

type StatCardAsChildProps = StatCardBaseProps & {
  /** Merges card props and content into a single child link element (e.g. Next.js `Link`). */
  asChild: true;
  href?: never;
  children: React.ReactElement<{ className?: string; children?: React.ReactNode }>;
};

export type StatCardProps = StatCardStaticProps | StatCardLinkProps | StatCardAsChildProps;

/**
 * KPI / metric card. Server-safe: no hooks, no `'use client'`.
 * Supports static display, native `<a href>`, or `asChild` with a router link.
 */
const StatCard = React.forwardRef<HTMLElement, StatCardProps>((props, ref) => {
  const {
    label,
    value,
    delta,
    deltaTone = 'neutral',
    icon,
    hint,
    tabular = true,
    size = 'md',
    className,
  } = props;

  const isInteractive = Boolean(props.href || props.asChild);
  const rootClassName = cn(statCardVariants({ size, interactive: isInteractive }), className);

  const content = (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0 space-y-1.5">
        <p className="text-sm font-medium text-base-content/70">{label}</p>
        <p
          className={cn(
            'font-bold tracking-tight text-base-content',
            tabular && 'tabular-nums',
            size === 'sm' ? 'text-2xl' : 'text-3xl',
          )}
        >
          {value}
        </p>
        {delta !== undefined && delta !== null && (
          <p className={cn(statCardDeltaVariants({ tone: deltaTone }))}>{delta}</p>
        )}
        {hint !== undefined && hint !== null && (
          <p className="text-xs text-base-content/60">{hint}</p>
        )}
      </div>
      {icon !== undefined && icon !== null && (
        <div
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-btn bg-base-200 text-base-content/75 [&_svg]:size-5"
        >
          {icon}
        </div>
      )}
    </div>
  );

  if (props.asChild) {
    const child = React.Children.only(props.children);
    return React.cloneElement(child, {
      className: cn(rootClassName, child.props.className),
      children: content,
    });
  }

  if (props.href !== undefined) {
    const {
      label: _l,
      value: _v,
      delta: _d,
      deltaTone: _dt,
      icon: _i,
      hint: _hint,
      tabular: _tab,
      size: _s,
      className: _c,
      asChild: _ac,
      children: _ch,
      ...anchorProps
    } = props;
    void _l;
    void _v;
    void _d;
    void _dt;
    void _i;
    void _hint;
    void _tab;
    void _s;
    void _c;
    void _ac;
    void _ch;
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} className={rootClassName} {...anchorProps}>
        {content}
      </a>
    );
  }

  const {
    label: _l,
    value: _v,
    delta: _d,
    deltaTone: _dt,
    icon: _i,
    hint: _hint,
    tabular: _tab,
    size: _s,
    className: _c,
    asChild: _ac,
    href: _h,
    children: _ch,
    ...divProps
  } = props;
  void _l;
  void _v;
  void _d;
  void _dt;
  void _i;
  void _hint;
  void _tab;
  void _s;
  void _c;
  void _ac;
  void _h;
  void _ch;

  return (
    <div ref={ref as React.Ref<HTMLDivElement>} className={rootClassName} {...divProps}>
      {content}
    </div>
  );
});
StatCard.displayName = 'StatCard';

export { StatCard };
