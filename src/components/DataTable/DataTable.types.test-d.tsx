import { type ColumnDef } from '@tanstack/react-table';
import { DataTable, type PaginationState, type RowSelectionState } from './index';
import { features } from './dataTableFeatures';

interface Item {
  id: string;
  name: string;
}

declare const columns: ColumnDef<typeof features, Item>[];
const data: Item[] = [{ id: '1', name: 'Alpha' }];

const selection: RowSelectionState = { '1': true };
const pagination: PaginationState = { pageIndex: 0, pageSize: 20 };

const valid = [
  <DataTable key="a" columns={columns} data={data} />,
  <DataTable
    key="b"
    columns={columns}
    data={data}
    hideSearch
    toolbar={<button type="button">Export</button>}
    enableRowSelection
    rowSelection={selection}
    onRowSelectionChange={() => {}}
    getRowId={(row) => row.id}
    loading
    loadingRowCount={4}
    pageSize={20}
    manualPagination
    pageCount={3}
    pagination={pagination}
    onPaginationChange={() => {}}
  />,
];

void valid;
