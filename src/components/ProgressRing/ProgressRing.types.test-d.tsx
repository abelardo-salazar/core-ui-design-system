import { ProgressRing } from './ProgressRing';

const valid = [
  <ProgressRing key="a" value={50} />,
  <ProgressRing key="b" value={38} max={50} showValueLabel />,
  <ProgressRing key="c" value={38} max={50}>
    <span>38 / 50</span>
  </ProgressRing>,
];

const invalid = [
  // @ts-expect-error value is required
  <ProgressRing key="a" />,
];

void valid;
void invalid;
