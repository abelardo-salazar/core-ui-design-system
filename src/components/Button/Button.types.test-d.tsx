import { Button } from './Button';

const valid = [
  <Button key="a">Save</Button>,
  <Button key="b" size="icon" aria-label="Close" />,
  <Button key="c" size="icon" shape="pill" isLoading aria-label="Loading" />,
  <Button key="d" variant="outline" size="sm" fullWidth>
    Full
  </Button>,
  <Button key="e" loading>
    Saving
  </Button>,
];

const invalid = [
  // @ts-expect-error unknown size
  <Button key="a" size="xl" />,
  // @ts-expect-error unknown variant
  <Button key="b" variant="tertiary" />,
];

void valid;
void invalid;
