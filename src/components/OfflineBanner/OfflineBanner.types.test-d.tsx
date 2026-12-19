import { OfflineBanner } from './OfflineBanner';

const valid = [
  <OfflineBanner key="a" />,
  <OfflineBanner key="b" tone="cached" title="Cached" description="5m ago" />,
  <OfflineBanner
    key="c"
    tone="degraded"
    visible
    onRetry={() => {}}
    retryLabel="Retry"
    isRetrying
    live="assertive"
  />,
];

const invalid = [
  // @ts-expect-error unknown tone
  <OfflineBanner key="a" tone="online" />,
];

void valid;
void invalid;
