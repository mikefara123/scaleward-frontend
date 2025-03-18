"use client";

import { CreateTaskDialog } from "@/app/(dashboard)/tasks/components/create-task-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table } from "@tanstack/react-table";
import { X } from "lucide-react";
import { DataTableViewOptions } from "./data-table-view-options";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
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
  projectId?: string;
  onTaskCreated?: () => void;
}

export function DataTableToolbar<TData>({
  table,
  searchableColumns = [],
  filterableColumns = [],
  projectId,
  onTaskCreated,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;

  return (
    <div className="flex flex-col space-y-2 md:flex-row md:items-center md:justify-between md:space-y-0">
      <div className="flex flex-1 items-center space-x-2">
        {searchableColumns.length > 0 &&
          searchableColumns.map(
            (column) =>
              table.getColumn(column.id) && (
                <Input
                  key={column.id}
                  placeholder={`Search ${column.title}...`}
                  value={
                    (table.getColumn(column.id)?.getFilterValue() as string) ??
                    ""
                  }
                  onChange={(event) =>
                    table
                      .getColumn(column.id)
                      ?.setFilterValue(event.target.value)
                  }
                  className="h-8 w-[150px] lg:w-[250px]"
                />
              )
          )}

        {/* Filter dropdowns */}
        {filterableColumns.length > 0 &&
          filterableColumns.map(
            (column) =>
              table.getColumn(column.id) && (
                <DropdownMenu key={column.id}>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 border-dashed"
                    >
                      {column.title}
                      {table.getColumn(column.id)?.getFilterValue()
                        ? ` (${
                            Array.isArray(
                              table.getColumn(column.id)?.getFilterValue()
                            )
                              ? (
                                  table
                                    .getColumn(column.id)
                                    ?.getFilterValue() as string[]
                                ).length
                              : "1"
                          })`
                        : ""}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-[200px]">
                    <DropdownMenuLabel>
                      Filter by {column.title}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {column.options.map((option) => {
                      const filterValues =
                        (table
                          .getColumn(column.id)
                          ?.getFilterValue() as string[]) || [];

                      const isSelected = filterValues.includes(option.value);

                      return (
                        <DropdownMenuCheckboxItem
                          key={option.value}
                          checked={isSelected}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              table
                                .getColumn(column.id)
                                ?.setFilterValue(
                                  filterValues.length
                                    ? [...filterValues, option.value]
                                    : [option.value]
                                );
                            } else {
                              table
                                .getColumn(column.id)
                                ?.setFilterValue(
                                  filterValues.filter(
                                    (value) => value !== option.value
                                  )
                                );
                            }
                          }}
                        >
                          {option.label}
                        </DropdownMenuCheckboxItem>
                      );
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
              )
          )}

        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            Reset
            <X className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="flex items-center space-x-2">
        {projectId && (
          <CreateTaskDialog
            projectId={projectId}
            onTaskCreated={onTaskCreated}
          />
        )}
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
