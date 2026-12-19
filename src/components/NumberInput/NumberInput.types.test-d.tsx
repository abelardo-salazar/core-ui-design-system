// Pure TYPE test: only `tsc -b` compiles it.
import { NumberInput } from './NumberInput';
import { CurrencyInput } from './CurrencyInput';

// --- Valid cases -----------------------------------------------------------------------
const basic = <NumberInput placeholder="0" />;
const controlled = (
  <NumberInput
    value={42.5}
    onValueChange={(value, raw) => {
      const n: number | null = value;
      const s: string = raw;
      void n;
      void s;
    }}
    decimalSeparator=","
    thousandSeparator="."
    precision={2}
    min={0}
    max={100}
    allowNegative={false}
    prefix="$"
    suffix="USD"
    label="Amount"
    helperText="Enter amount"
  />
);
const currency = <CurrencyInput currency="€" currencyPosition="suffix" defaultValue={19.99} />;

// --- Invalid cases ---------------------------------------------------------------------
// @ts-expect-error value must be number | null, not string
const stringValue = <NumberInput value="123" />;

// @ts-expect-error CurrencyInput manages prefix via currency prop
const currencyPrefix = <CurrencyInput prefix="$" />;

// @ts-expect-error CurrencyInput manages suffix via currency prop
const currencySuffix = <CurrencyInput suffix="USD" />;

void basic;
void controlled;
void currency;
void stringValue;
void currencyPrefix;
void currencySuffix;
