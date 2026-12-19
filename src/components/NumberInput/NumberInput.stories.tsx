import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { NumberInput } from './NumberInput';
import { CurrencyInput } from './CurrencyInput';
import { FormField } from '../FormField';

const meta: Meta<typeof NumberInput> = {
  title: 'Components/NumberInput',
  component: NumberInput,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NumberInput>;

export const Default: Story = {
  args: {
    label: 'Cantidad',
    placeholder: '0',
    helperText: 'Acepta decimales.',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Cantidad');
    await expect(input).toHaveAttribute('inputmode', 'decimal');
    await expect(input.className.split(' ')).toContain('tabular-nums');
    await expect(input.className.split(' ')).toContain('text-base');
    await userEvent.type(input, '12a.5');
    await expect(input).toHaveValue('12.5');
  },
};

function ControlledWithSeparatorsDemo() {
  const [val, setVal] = React.useState<number | null>(1234.5);
  return (
    <div className="space-y-2">
      <NumberInput
        label="Valor"
        value={val}
        onValueChange={(v) => setVal(v)}
        decimalSeparator=","
        thousandSeparator="."
        precision={2}
      />
      <p data-testid="output" className="text-xs text-base-content/70">
        {String(val)}
      </p>
    </div>
  );
}

export const ControlledWithSeparators: Story = {
  render: () => <ControlledWithSeparatorsDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Valor');
    await expect(input).toHaveValue('1.234,50');
  },
};

export const MinMaxAndNoNegative: Story = {
  args: {
    label: 'Porcentaje',
    min: 0,
    max: 100,
    allowNegative: false,
    suffix: '%',
    defaultValue: 50,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Porcentaje');
    await userEvent.clear(input);
    await userEvent.type(input, '-250');
    await expect(input).toHaveValue('250');
    await userEvent.tab();
    await expect(input).toHaveValue('100');
  },
};

export const WithErrorAndFormField: Story = {
  render: () => (
    <FormField label="Presupuesto" htmlFor="budget" error="Debe ser mayor a cero" required>
      <NumberInput id="budget" error="Debe ser mayor a cero" prefix="$" defaultValue={0} />
    </FormField>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText(/Presupuesto/);
    await expect(input).toHaveAttribute('aria-invalid', 'true');
  },
};

export const CurrencyPrefix: Story = {
  render: () => <CurrencyInput label="Precio" currency="$" defaultValue={1299.9} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Precio');
    await expect(input).toHaveValue('1,299.90');
    await expect(canvas.getByText('$')).toBeInTheDocument();
  },
};

export const CurrencySuffix: Story = {
  render: () => (
    <CurrencyInput
      label="Importe"
      currency="€"
      currencyPosition="suffix"
      decimalSeparator=","
      defaultValue={45.5}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Importe');
    await expect(input).toHaveValue('45,50');
    await expect(canvas.getByText('€')).toBeInTheDocument();
  },
};
