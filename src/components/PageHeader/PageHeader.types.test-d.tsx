import {
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from './PageHeader';

const valid = [
  <PageHeader key="a" bordered>
    <PageHeaderRow>
      <PageHeaderHeading>
        <PageHeaderTitle as="h2">Title</PageHeaderTitle>
        <PageHeaderDescription>Description</PageHeaderDescription>
      </PageHeaderHeading>
      <PageHeaderActions>
        <button type="button">Action</button>
      </PageHeaderActions>
    </PageHeaderRow>
  </PageHeader>,
];

const invalid = [
  // @ts-expect-error h4 is not in the PageHeaderTitle union
  <PageHeaderTitle key="a" as="h4">
    Invalid
  </PageHeaderTitle>,
];

void valid;
void invalid;
