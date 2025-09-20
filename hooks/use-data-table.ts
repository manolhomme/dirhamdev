// hooks/use-data-table.ts

import { useState } from 'react';
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from '@tanstack/react-table';

interface UseDataTableProps<TData, TValue> {
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
  initialPageSize?: number;
}

export function useDataTable<TData, TValue>({
  data,
  columns,
  initialPageSize = 10,
}: UseDataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    // Pagination
    getPaginationRowModel: getPaginationRowModel(),
    // Tri
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    // Filtrage
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    // État
    state: {
      sorting,
      columnFilters,
    },
    initialState: {
      pagination: {
        pageSize: initialPageSize,
      }
    }
  });

  return table;
}