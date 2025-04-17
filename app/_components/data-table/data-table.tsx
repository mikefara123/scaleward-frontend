"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import * as React from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { DataTablePagination } from "./data-table-pagination";
import { DataTableToolbar } from "./data-table-toolbar";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  searchableColumns?: {
    id: string;
    title: string;
  }[];
  filterableColumns?: {
    id: string;
    title: string;
    options: {
      label: string;
      value: string;
    }[];
  }[];
  pageCount?: number;
  projectId?: string;
  pageSize?: number;
  pageIndex?: number;
  onPaginationChange?: (pageIndex: number, pageSize: number) => void;
  onFiltersChange?: (filters: ColumnFiltersState) => void;
  onTaskCreated?: () => void;
  onRowClick?: (data: TData) => void;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  searchableColumns = [],
  filterableColumns = [],
  pageCount = 0,
  projectId,
  pageSize = 10,
  pageIndex = 0,
  onFiltersChange,
  onPaginationChange,
  onTaskCreated,
  onRowClick,
}: DataTableProps<TData, TValue>) {
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [sorting, setSorting] = React.useState<SortingState>([]);

  // Add refs to track if changes are internal or external
  const isInternalFilterChange = React.useRef(false);
  const isInternalPaginationChange = React.useRef(false);

  // Initialize pagination state
  const [pagination, setPagination] = React.useState({
    pageIndex: pageIndex,
    pageSize: pageSize,
  });

  // Call onFiltersChange when columnFilters change
  React.useEffect(() => {
    // Only call onFiltersChange if this wasn't triggered by the parent component
    if (onFiltersChange && !isInternalFilterChange.current) {
      onFiltersChange(columnFilters);
    }
    isInternalFilterChange.current = false;
  }, [columnFilters, onFiltersChange]);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      pagination,
    },
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    manualPagination: !!onPaginationChange,
    pageCount: pageCount,
  });

  // Handle pagination changes
  React.useEffect(() => {
    // Only call onPaginationChange if this wasn't triggered by the parent component
    if (onPaginationChange && !isInternalPaginationChange.current) {
      const { pageIndex, pageSize } = pagination;
      onPaginationChange(pageIndex, pageSize);
    }
    isInternalPaginationChange.current = false;
  }, [pagination.pageIndex, pagination.pageSize, onPaginationChange]);

  // Handle incoming filter changes from parent
  const handleFiltersChange = React.useCallback(
    (newFilters: ColumnFiltersState) => {
      isInternalFilterChange.current = true;
      setColumnFilters(newFilters);
    },
    []
  );

  // Handle incoming pagination changes from parent
  const handlePaginationChange = React.useCallback(
    (pageIndex: number, pageSize: number) => {
      isInternalPaginationChange.current = true;
      setPagination({ pageIndex, pageSize });
    },
    []
  );

  return (
    <div className="space-y-4">
      <DataTableToolbar
        table={table}
        searchableColumns={searchableColumns}
        filterableColumns={filterableColumns}
        projectId={projectId}
        onTaskCreated={onTaskCreated}
      />
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} colSpan={header.colSpan}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  onClick={() => onRowClick?.(row.original)}
                  className="cursor-pointer"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination table={table} />
    </div>
  );
}
