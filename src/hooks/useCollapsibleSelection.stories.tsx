import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { useCollapsibleSelection } from './useCollapsibleSelection';

interface DemoItem {
  id: string;
  label: string;
}

const ITEMS: DemoItem[] = [
  { id: 'a', label: 'A' },
  { id: 'b', label: 'B' },
  { id: 'c', label: 'C' },
  { id: 'd', label: 'D' },
  { id: 'e', label: 'E' },
  { id: 'f', label: 'F' },
];

const getKey = (item: DemoItem) => item.id;

function Harness({
  items = ITEMS,
  selectedKeys,
  maxVisible,
  defaultExpanded,
}: {
  items?: readonly DemoItem[];
  selectedKeys: readonly string[];
  maxVisible?: number;
  defaultExpanded?: boolean;
}) {
  const { visibleItems, hiddenCount, isCollapsible, expanded, toggleExpanded, setExpanded } =
    useCollapsibleSelection({ items, selectedKeys, getKey, maxVisible, defaultExpanded });

  return (
    <div>
      <div data-testid="visible">{visibleItems.map((i) => i.id).join(',')}</div>
      <div data-testid="hidden">{String(hiddenCount)}</div>
      <div data-testid="collapsible">{String(isCollapsible)}</div>
      <div data-testid="expanded">{String(expanded)}</div>
      <button type="button" onClick={toggleExpanded}>
        Toggle
      </button>
      <button type="button" onClick={() => setExpanded(true)}>
        Expand
      </button>
      <button type="button" onClick={() => setExpanded(false)}>
        Collapse
      </button>
    </div>
  );
}

const meta: Meta<typeof Harness> = {
  title: 'Hooks/useCollapsibleSelection',
  component: Harness,
};

export default meta;
type Story = StoryObj<typeof Harness>;

export const SelectedOutsideLimit: Story = {
  args: {
    selectedKeys: ['f', 'e', 'f'],
    maxVisible: 3,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Order preserved, no duplicates, selected ('e', 'f') always visible, filled up to 3 with 'a'
    await expect(canvas.getByTestId('visible')).toHaveTextContent('a,e,f');
    await expect(canvas.getByTestId('hidden')).toHaveTextContent('3');
    await expect(canvas.getByTestId('collapsible')).toHaveTextContent('true');
    await expect(canvas.getByTestId('expanded')).toHaveTextContent('false');

    await userEvent.click(canvas.getByRole('button', { name: 'Toggle' }));
    await expect(canvas.getByTestId('visible')).toHaveTextContent('a,b,c,d,e,f');
    await expect(canvas.getByTestId('hidden')).toHaveTextContent('0');
    await expect(canvas.getByTestId('expanded')).toHaveTextContent('true');

    await userEvent.click(canvas.getByRole('button', { name: 'Collapse' }));
    await expect(canvas.getByTestId('visible')).toHaveTextContent('a,e,f');
    await expect(canvas.getByTestId('hidden')).toHaveTextContent('3');
  },
};

export const MoreSelectedThanMaxVisible: Story = {
  args: {
    selectedKeys: ['b', 'd', 'e', 'f'],
    maxVisible: 2,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('visible')).toHaveTextContent('b,d,e,f');
    await expect(canvas.getByTestId('hidden')).toHaveTextContent('2');
    await expect(canvas.getByTestId('collapsible')).toHaveTextContent('true');
  },
};

export const DefaultExpandedAndEdgeCases: Story = {
  args: {
    selectedKeys: [],
    maxVisible: 3,
    defaultExpanded: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('visible')).toHaveTextContent('a,b,c,d,e,f');
    await expect(canvas.getByTestId('expanded')).toHaveTextContent('true');
    await expect(canvas.getByTestId('hidden')).toHaveTextContent('0');

    await userEvent.click(canvas.getByRole('button', { name: 'Collapse' }));
    await expect(canvas.getByTestId('visible')).toHaveTextContent('a,b,c');
    await expect(canvas.getByTestId('hidden')).toHaveTextContent('3');
  },
};

export const NonCollapsibleEdgeCases: Story = {
  render: () => (
    <div>
      <div data-testid="empty">
        <Harness items={[]} selectedKeys={['a']} maxVisible={3} />
      </div>
      <div data-testid="zero">
        <Harness items={ITEMS} selectedKeys={['a']} maxVisible={0} />
      </div>
      <div data-testid="large">
        <Harness items={ITEMS} selectedKeys={['a']} maxVisible={20} />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const empty = within(within(canvasElement).getByTestId('empty'));
    await expect(empty.getByTestId('visible')).toHaveTextContent('');
    await expect(empty.getByTestId('collapsible')).toHaveTextContent('false');
    await expect(empty.getByTestId('hidden')).toHaveTextContent('0');

    const zero = within(within(canvasElement).getByTestId('zero'));
    await expect(zero.getByTestId('visible')).toHaveTextContent('a,b,c,d,e,f');
    await expect(zero.getByTestId('collapsible')).toHaveTextContent('false');

    const large = within(within(canvasElement).getByTestId('large'));
    await expect(large.getByTestId('visible')).toHaveTextContent('a,b,c,d,e,f');
    await expect(large.getByTestId('collapsible')).toHaveTextContent('false');
  },
};
