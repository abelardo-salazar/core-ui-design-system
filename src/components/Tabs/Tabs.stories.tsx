import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Badge } from '../Badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

// Real use case: the steps of a recipe, not a long row of dashboard tabs.
const TabsDemo = () => (
  <Tabs defaultValue="prep" className="w-80">
    <TabsList>
      <TabsTrigger value="prep">Preparar</TabsTrigger>
      <TabsTrigger value="cook">Cocinar</TabsTrigger>
      <TabsTrigger value="serve">Servir</TabsTrigger>
    </TabsList>
    <TabsContent value="prep">Corta los vegetales y marina la proteína.</TabsContent>
    <TabsContent value="cook">Cocina a fuego medio durante 12 minutos.</TabsContent>
    <TabsContent value="serve">Emplata y decora con hierbas frescas.</TabsContent>
  </Tabs>
);

// 1. Default: changing tab by click; the clicked trigger becomes data-state="active"
// and its TabsContent is the only one visible.
export const Default: Story = {
  render: () => <TabsDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const prepTrigger = canvas.getByRole('tab', { name: 'Preparar' });
    const cookTrigger = canvas.getByRole('tab', { name: 'Cocinar' });

    await expect(prepTrigger).toHaveAttribute('data-state', 'active');
    await expect(canvas.getByText('Corta los vegetales y marina la proteína.')).toBeVisible();
    await expect(
      canvas.queryByText('Cocina a fuego medio durante 12 minutos.'),
    ).not.toBeInTheDocument();

    await userEvent.click(cookTrigger);

    await waitFor(() => expect(cookTrigger).toHaveAttribute('data-state', 'active'));
    await expect(prepTrigger).toHaveAttribute('data-state', 'inactive');
    await expect(canvas.getByText('Cocina a fuego medio durante 12 minutos.')).toBeVisible();
    await expect(
      canvas.queryByText('Corta los vegetales y marina la proteína.'),
    ).not.toBeInTheDocument();
  },
};

// 2. Arrow navigation: Radix Tabs' default activationMode is "automatic":
// ArrowRight moves focus AND activates the tab in the same step, with no extra Enter/Space
// (verified in the package's dist/index.mjs, not assumed by analogy with Select).
export const ArrowKeyNavigation: Story = {
  render: () => <TabsDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const prepTrigger = canvas.getByRole('tab', { name: 'Preparar' });
    const cookTrigger = canvas.getByRole('tab', { name: 'Cocinar' });
    const serveTrigger = canvas.getByRole('tab', { name: 'Servir' });

    prepTrigger.focus();
    await expect(prepTrigger).toHaveFocus();

    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(cookTrigger).toHaveFocus());
    // No {Enter}: the activation already happened with the arrow.
    await expect(cookTrigger).toHaveAttribute('data-state', 'active');
    await expect(canvas.getByText('Cocina a fuego medio durante 12 minutos.')).toBeVisible();

    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(serveTrigger).toHaveFocus());
    await expect(serveTrigger).toHaveAttribute('data-state', 'active');
    await expect(canvas.getByText('Emplata y decora con hierbas frescas.')).toBeVisible();

    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(cookTrigger).toHaveFocus());
    await expect(cookTrigger).toHaveAttribute('data-state', 'active');
  },
};

const LONG_TABS = [
  'Resumen general',
  'Pedidos activos',
  'Historial de compras',
  'Direcciones guardadas',
  'Preferencias',
];

const LongTriggers = () => (
  <TabsList>
    {LONG_TABS.map((label) => (
      <TabsTrigger key={label} value={label}>
        {label}
      </TabsTrigger>
    ))}
  </TabsList>
);

function ScrollDemo({ spacer = false }: { spacer?: boolean }) {
  const [value, setValue] = React.useState(LONG_TABS[0]);
  return (
    <div className="w-[390px]" data-testid="frame">
      <button type="button" onClick={() => setValue(LONG_TABS[4])}>
        Ir al último
      </button>
      {spacer && <div className="h-[3000px]" />}
      <Tabs value={value} onValueChange={setValue}>
        <LongTriggers />
      </Tabs>
    </div>
  );
}

// The trigger is inside the list with room for its focus ring, which is what the overflow clips.
// 3.5 and not 4: scrollLeft rounds at the end of the scroll range, which leaves 3.92px.
const expectRevealed = async (list: HTMLElement, trigger: HTMLElement) => {
  const listRect = list.getBoundingClientRect();
  const triggerRect = trigger.getBoundingClientRect();
  await expect(triggerRect.left - listRect.left).toBeGreaterThanOrEqual(3.5);
  await expect(listRect.right - triggerRect.right).toBeGreaterThanOrEqual(3.5);
  await expect(triggerRect.top - listRect.top).toBeGreaterThanOrEqual(3.5);
  await expect(listRect.bottom - triggerRect.bottom).toBeGreaterThanOrEqual(3.5);
};

// Ubuntu loads with font-display: swap. If it arrives in the middle of a play, the triggers widen
// (12px past the edge with these labels). Seen under load (full suite, --maxWorkers=48). Wait for
// the triggers' own font, with their text so unicode-range picks the right files.
const waitForTriggerFonts = (tabs: HTMLElement[]) =>
  Promise.all(
    tabs.map((tab) => {
      const style = getComputedStyle(tab);
      const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      return document.fonts.load(font, tab.textContent ?? '');
    }),
  );

// Two rendered frames: what TabsList schedules on mount (the ResizeObserver's first notification,
// which always comes once after observe(), and fonts.ready) has already run.
const nextFrames = () =>
  new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

// 3. 5 tabs at 390px: the list scrolls inside its container instead of overflowing it, with no
// visible scrollbar, and the active trigger stays in view however the value changes.
export const ScrollsWhenItDoesNotFit: Story = {
  // Layout fixture intentionally omits TabsContent panels.
  parameters: {
    a11y: { config: { rules: [{ id: 'aria-valid-attr-value', enabled: false }] } },
  },
  tags: ['real-css'],
  render: () => <ScrollDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const frame = canvas.getByTestId('frame');
    const list = canvas.getByRole('tablist');
    const tabs = canvas.getAllByRole('tab');
    const [first, , third, , last] = tabs;

    await waitForTriggerFonts(tabs);

    await expect(list.offsetWidth).toBe(390);
    await expect(frame.scrollWidth).toBe(390);
    await expect(list.scrollWidth).toBeGreaterThan(list.clientWidth);
    await expect(getComputedStyle(list).scrollbarWidth).toBe('none');
    await expect(list.offsetHeight).toBe(list.clientHeight);
    await expect(last.getBoundingClientRect().left).toBeGreaterThan(
      list.getBoundingClientRect().right,
    );

    // A value changed from outside the list.
    await userEvent.click(canvas.getByRole('button', { name: 'Ir al último' }));
    await waitFor(() => expect(last).toHaveAttribute('data-state', 'active'));
    await waitFor(() => expectRevealed(list, last));

    // Keyboard, back to the start.
    last.focus();
    await userEvent.keyboard('{Home}');
    await waitFor(() => expect(first).toHaveFocus());
    // scrollLeft in the same wait: read after it, the scroll may not have reached 0 yet.
    await waitFor(async () => {
      await expectRevealed(list, first);
      await expect(list.scrollLeft).toBe(0);
    });

    // A click on a trigger that is only partly in view.
    await userEvent.click(third);
    await waitFor(() => expectRevealed(list, third));
  },
};

// 4. An initial value that doesn't fit is also in view.
export const RevealsInitialValue: Story = {
  // Layout fixture intentionally omits TabsContent panels.
  parameters: {
    a11y: { config: { rules: [{ id: 'aria-valid-attr-value', enabled: false }] } },
  },
  tags: ['real-css'],
  render: () => (
    <Tabs defaultValue={LONG_TABS[4]} className="w-[390px]">
      <LongTriggers />
    </Tabs>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectRevealed(canvas.getByRole('tablist'), canvas.getByRole('tab', { selected: true }));
  },
};

// 5. With the list off screen, changing the value scrolls the list and leaves the page alone.
export const DoesNotMoveThePage: Story = {
  // Layout fixture intentionally omits TabsContent panels.
  parameters: {
    a11y: { config: { rules: [{ id: 'aria-valid-attr-value', enabled: false }] } },
  },
  tags: ['real-css'],
  render: () => <ScrollDemo spacer />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('tablist');
    // Its position on screen and not window.scrollY: it detects a scroll of any ancestor.
    const top = list.getBoundingClientRect().top;
    // Mounting didn't bring it into view either.
    await expect(top).toBeGreaterThan(window.innerHeight);

    await userEvent.click(canvas.getByRole('button', { name: 'Ir al último' }));
    await waitFor(() => expect(list.scrollLeft).toBeGreaterThan(0));
    await expect(list.getBoundingClientRect().top).toBe(top);
  },
};

// 6. Inside a flex container, Tabs needs min-w-0 to be limited by it, as the README says.
export const InsideFlexContainer: Story = {
  // Layout fixture intentionally omits TabsContent panels.
  parameters: {
    a11y: { config: { rules: [{ id: 'aria-valid-attr-value', enabled: false }] } },
  },
  tags: ['real-css'],
  render: () => (
    <div className="flex w-[390px]" data-testid="frame">
      <Tabs defaultValue={LONG_TABS[0]} className="min-w-0">
        <LongTriggers />
      </Tabs>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('tablist');
    await expect(list.offsetWidth).toBe(390);
    await expect(list.scrollWidth).toBeGreaterThan(list.clientWidth);
    await expect(canvas.getByTestId('frame').scrollWidth).toBe(390);
  },
};

// 7. When it fits, nothing changes: the list hugs its triggers and there is nothing to scroll.
export const FitsWithoutScrolling: Story = {
  tags: ['real-css'],
  render: () => (
    <div className="w-[390px]">
      <TabsDemo />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('tablist');
    await expect(list.offsetWidth).toBeLessThan(320);
    await expect(list.scrollWidth).toBe(list.clientWidth);
    await expect(list.scrollLeft).toBe(0);
  },
};

// 8. A counter in a trigger: the number is part of the accessible name.
export const TriggerWithBadge: Story = {
  // Layout fixture intentionally omits TabsContent panels.
  parameters: {
    a11y: { config: { rules: [{ id: 'aria-valid-attr-value', enabled: false }] } },
  },
  render: () => (
    <Tabs defaultValue="inbox">
      <TabsList>
        <TabsTrigger value="inbox" className="gap-2">
          Mensajes{' '}
          <Badge size="icon" variant="secondary">
            3
          </Badge>
        </TabsTrigger>
        <TabsTrigger value="archive">Archivo</TabsTrigger>
      </TabsList>
    </Tabs>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('tab', { name: 'Mensajes 3' })).toHaveAttribute(
      'data-state',
      'active',
    );
  },
};

// 9. A web font that arrives after the reveal widens the triggers: the active one is revealed
// again when the font load ends. Simulated with padding (no real fonts) and a loadingdone event.
// The list already overflows, so its box doesn't change and only loadingdone can catch it.
export const RevealsAfterFontsLoad: Story = {
  // Layout fixture intentionally omits TabsContent panels.
  parameters: {
    a11y: { config: { rules: [{ id: 'aria-valid-attr-value', enabled: false }] } },
  },
  tags: ['real-css'],
  render: () => (
    <Tabs defaultValue={LONG_TABS[4]} className="w-[390px]">
      <LongTriggers />
    </Tabs>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('tablist');
    const tabs = canvas.getAllByRole('tab');
    const last = tabs[4];
    // A real loadingdone, the fonts.ready of the mount or the ResizeObserver's first
    // notification, arriving in the middle, would reveal before the clipped check: let them run.
    await waitForTriggerFonts(tabs);
    await document.fonts.ready;
    await nextFrames();
    await waitFor(() => expectRevealed(list, last));
    const listWidth = list.offsetWidth;

    for (const tab of tabs.slice(0, 4)) tab.style.paddingInline = '24px';
    await expect(list.offsetWidth).toBe(listWidth);
    // Two frames: a ResizeObserver callback would have revealed it by now.
    await nextFrames();
    await expect(last.getBoundingClientRect().right).toBeGreaterThan(
      list.getBoundingClientRect().right,
    );

    document.fonts.dispatchEvent(new Event('loadingdone'));
    await waitFor(() => expectRevealed(list, last));
  },
};

// 10. When the list's size changes (rotation, resizing), the active one is revealed again.
export const RevealsOnResize: Story = {
  // Layout fixture intentionally omits TabsContent panels.
  parameters: {
    a11y: { config: { rules: [{ id: 'aria-valid-attr-value', enabled: false }] } },
  },
  tags: ['real-css'],
  render: () => (
    <div className="w-[390px]" data-testid="frame">
      <Tabs defaultValue={LONG_TABS[4]}>
        <LongTriggers />
      </Tabs>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const frame = canvas.getByTestId('frame');
    const list = canvas.getByRole('tablist');
    const tabs = canvas.getAllByRole('tab');
    const last = tabs[4];
    await waitForTriggerFonts(tabs);
    await document.fonts.ready;
    await nextFrames();
    await waitFor(() => expectRevealed(list, last));

    // 90px narrower: without a new reveal, the active one would end 90px past the edge.
    frame.style.width = '300px';
    await expect(list.offsetWidth).toBe(300);
    await waitFor(() => expectRevealed(list, last));
  },
};

// 11. fullWidthMobile: stretches to 100% width on mobile with flex-1 and min-h-[44px] triggers,
// compact on sm+.
export const FullWidthMobile: Story = {
  render: () => (
    <div className="w-[360px]">
      <Tabs defaultValue="resumen">
        <TabsList fullWidthMobile>
          <TabsTrigger value="resumen">Resumen</TabsTrigger>
          <TabsTrigger value="movimientos">Movimientos</TabsTrigger>
        </TabsList>
        <TabsContent value="resumen">Resumen mensual.</TabsContent>
        <TabsContent value="movimientos">Lista de movimientos.</TabsContent>
      </Tabs>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('tablist');
    const tab = canvas.getByRole('tab', { name: 'Resumen' });
    await expect(list).toHaveAttribute('data-full-width-mobile', 'true');
    await expect(list.className).toContain('w-full');
    await expect(list.className).toContain('sm:inline-flex');
    await expect(tab.className).toContain('group-data-[full-width-mobile=true]/tabs-list:flex-1');
    await expect(tab.className).toContain(
      'group-data-[full-width-mobile=true]/tabs-list:min-h-[44px]',
    );
  },
};
