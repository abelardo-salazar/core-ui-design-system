'use client';

import * as React from 'react';
import { NumberInput, type NumberInputProps } from './NumberInput';

export interface CurrencyInputProps extends Omit<NumberInputProps, 'prefix' | 'suffix'> {
  currency?: string;
  currencyPosition?: 'prefix' | 'suffix';
}

const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  (
    {
      currency = '$',
      currencyPosition = 'prefix',
      precision = 2,
      decimalSeparator = '.',
      thousandSeparator,
      ...props
    },
    ref,
  ) => {
    const resolvedThousandSeparator =
      thousandSeparator !== undefined ? thousandSeparator : decimalSeparator === '.' ? ',' : '.';

    return (
      <NumberInput
        ref={ref}
        precision={precision}
        decimalSeparator={decimalSeparator}
        thousandSeparator={resolvedThousandSeparator}
        prefix={currencyPosition === 'prefix' ? currency : undefined}
        suffix={currencyPosition === 'suffix' ? currency : undefined}
        {...props}
      />
    );
  },
);

CurrencyInput.displayName = 'CurrencyInput';

export { CurrencyInput };
