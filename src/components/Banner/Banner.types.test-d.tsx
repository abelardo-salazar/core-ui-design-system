import { Banner } from './Banner';

const valid = [
  <Banner key="a">Notice</Banner>,
  <Banner key="b" variant="warning" onDismiss={() => {}} dismissLabel="Close" live="polite">
    Warning
  </Banner>,
  <Banner key="c" variant="neutral" icon={null}>
    Neutral
  </Banner>,
];

const invalid = [
  // @ts-expect-error unknown variant
  <Banner key="a" variant="primary">
    Bad
  </Banner>,
];

void valid;
void invalid;
