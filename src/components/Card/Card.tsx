import * as React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { cardVariants } from './cardVariants';

// Server-safe: the root gets `size` as a prop and the parts read it through CSS (data-size on
// the root + group-data-[size=sm]/card on each part), not through a React context, which would
// make it client. A named group so it doesn't react to an external `group`. Each part has its
// md padding in the base and the sm override in the group variant, which weighs (0,2,0) and so
// wins over the base without tailwind-merge. A Card nested in an sm Card also gets sm:
// group-data matches any ancestor.
const SM_HEADER = 'group-data-[size=sm]/card:p-4';
// px/pb, not p-4: the variant's specificity would also beat the base's pt-0.
const SM_BODY = 'group-data-[size=sm]/card:px-4 group-data-[size=sm]/card:pb-4';

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {
  /** Padding of the parts: `md` 24px, `sm` 16px. @default 'md' */
  size?: 'md' | 'sm';
  /** Visual surface variant of the card. @default 'default' */
  variant?: 'default' | 'subtle' | 'outline' | 'ghost';
}

// -----------------------------------------------------------------------------
// Card Root
// -----------------------------------------------------------------------------
const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, size = 'md', variant = 'default', ...props }, ref) => (
    <div
      ref={ref}
      // Only for the parts (group-data); the root's own styles don't depend on the size.
      data-size={size}
      className={cn(cardVariants({ variant }), className)}
      {...props}
    />
  ),
);
Card.displayName = 'Card';

// -----------------------------------------------------------------------------
// Card Header (Container for Title + Description)
// -----------------------------------------------------------------------------
// With size="sm" the padding adjustment wins over `className` by specificity: to change it in sm,
// use the same variant (for example, `group-data-[size=sm]/card:p-3`).
const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-col space-y-1.5 p-6', SM_HEADER, className)}
      {...props}
    />
  ),
);
CardHeader.displayName = 'CardHeader';

// -----------------------------------------------------------------------------
// Card Title (heading; h3 by default)
// -----------------------------------------------------------------------------
export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /**
   * Heading tag. `h3` by default only for DOM compatibility: a card doesn't know its context,
   * so pass the level that follows the surrounding heading. Doesn't change the look.
   * @default 'h3'
   */
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

// `as` is destructured so it never reaches the DOM.
const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, as: Component = 'h3', ...props }, ref) => (
    <Component
      ref={ref}
      className={cn('font-semibold leading-none tracking-tight', className)}
      {...props}
    />
  ),
);
CardTitle.displayName = 'CardTitle';

// -----------------------------------------------------------------------------
// Card Description (Muted text)
// -----------------------------------------------------------------------------
const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('text-sm text-base-content', className)} {...props} />
));
CardDescription.displayName = 'CardDescription';

// -----------------------------------------------------------------------------
// Card Content (Main Body)
// -----------------------------------------------------------------------------
// With size="sm" the padding adjustment wins over `className` by specificity: to change it in sm,
// use the same variant (for example, `group-data-[size=sm]/card:p-3`).
const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pt-0', SM_BODY, className)} {...props} />
  ),
);
CardContent.displayName = 'CardContent';

// -----------------------------------------------------------------------------
// Card Footer (Actions area)
// -----------------------------------------------------------------------------
// With size="sm" the padding adjustment wins over `className` by specificity: to change it in sm,
// use the same variant (for example, `group-data-[size=sm]/card:p-3`).
const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center p-6 pt-0', SM_BODY, className)} {...props} />
  ),
);
CardFooter.displayName = 'CardFooter';

// Export all components
export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
