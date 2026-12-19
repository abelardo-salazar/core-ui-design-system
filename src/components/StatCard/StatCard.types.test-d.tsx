import { StatCard } from './StatCard';

const valid = [
  <StatCard key="a" label="Users" value="42" />,
  <StatCard key="b" label="Users" value="42" delta="+5%" deltaTone="positive" size="sm" />,
  <StatCard key="c" label="Users" value="42" href="/users" />,
  <StatCard key="d" label="Users" value="42" asChild>
    <a href="/users" aria-label="Users" />
  </StatCard>,
];

const invalid = [
  // @ts-expect-error label and value are required
  <StatCard key="a" />,
  // @ts-expect-error cannot combine href and asChild
  <StatCard key="b" label="Users" value="42" href="/users" asChild>
    <a href="/users" aria-label="Users" />
  </StatCard>,
];

void valid;
void invalid;
