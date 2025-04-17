"use client";

import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
} from "@/components/ui";
import { CreateTaskDialog } from "@/dashboard/tasks/components/create-task-dialog";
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
      <div className="flex items-center space-x-2">
        {/* {projectId && (
          <CreateTaskDialog
            projectId={projectId}
            onTaskCreated={onTaskCreated}
          />
        )} */}
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
