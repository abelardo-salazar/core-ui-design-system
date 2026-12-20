import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within, fn, waitFor } from 'storybook/test';
import { CurrencyInput } from './CurrencyInput';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../Dialog';
import { Button } from '../Button';

const meta: Meta<typeof CurrencyInput> = {
  title: 'Forms/CurrencyInput',
  component: CurrencyInput,
  tags: ['autodocs'],
  args: {
    label: 'Amount',
    currency: '$',
    precision: 2,
  },
};

export default meta;
type Story = StoryObj<typeof CurrencyInput>;

export const Default: Story = {
  args: {
    defaultValue: 1250.5,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Amount');
    expect(input).toHaveValue('1,250.50');
  },
};

function CalculatorFormExample() {
  const onSubmit = fn((e: React.FormEvent) => e.preventDefault());
  const [val, setVal] = React.useState<number | null>(null);
  return (
    <form onSubmit={onSubmit} data-testid="amount-form" className="max-w-xs space-y-3">
      <CurrencyInput
        label="Total"
        currency="$"
        enableCalculator
        value={val}
        onValueChange={(next) => setVal(next)}
        references={[
          { id: 'tax', label: 'Tax', value: 16, hint: 'Standard tax' },
          { id: 'fee', label: 'Fee', value: 5.5 },
        ]}
      />
      <output data-testid="committed-value">{val ?? 'null'}</output>
      <button type="submit">Submit</button>
    </form>
  );
}

export const CalculatorExpressionInForm: Story = {
  render: () => <CalculatorFormExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Total');

    await userEvent.click(input);
    await userEvent.type(input, '(10 + 5) * 2');
    expect(canvas.getByText('= $30.00')).toBeInTheDocument();

    await userEvent.keyboard('{Enter}');
    expect(canvas.getByTestId('committed-value')).toHaveTextContent('30');
    expect(input).toHaveValue('30.00');
  },
};

export const DivisionByZero: Story = {
  args: {
    label: 'Split',
    enableCalculator: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Split');
    await userEvent.click(input);
    await userEvent.type(input, '100 / 0{Enter}');
    expect(canvas.getByRole('alert')).toHaveTextContent('Cannot divide by zero');
  },
};

export const KeypadAndReferences: Story = {
  args: {
    label: 'Invoice',
    enableCalculator: true,
    references: [
      { id: 'base', label: 'Base', value: 100 },
      { id: 'shipping', label: 'Shipping', value: 25 },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Open calculator' }));

    const body = within(document.body);
    await userEvent.click(body.getByRole('button', { name: /Base/i }));
    await userEvent.click(body.getByRole('button', { name: /Shipping/i }));
    await userEvent.click(body.getByRole('button', { name: 'Apply result' }));

    expect(canvas.getByLabelText('Invoice')).toHaveValue('125.00');
  },
};

export const InsideDialogEscapeBehavior: Story = {
  tags: ['real-css'],
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Modal</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Budget</DialogTitle>
          <DialogDescription>Use the calculator inside the modal safely.</DialogDescription>
        </DialogHeader>
        <CurrencyInput label="Budget" enableCalculator defaultValue={250} />
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);

    await userEvent.click(canvas.getByRole('button', { name: 'Open Modal' }));
    expect(body.getByRole('dialog')).toBeInTheDocument();

    const calcBtn = body.getByRole('button', { name: 'Open calculator' });
    await userEvent.click(calcBtn);
    expect(body.getByRole('button', { name: 'Apply result' })).toBeInTheDocument();

    await userEvent.keyboard('{Escape}');
    await waitFor(() => {
      expect(body.queryByRole('button', { name: 'Apply result' })).not.toBeInTheDocument();
    });
    expect(body.getByRole('dialog')).toBeInTheDocument();
  },
};
