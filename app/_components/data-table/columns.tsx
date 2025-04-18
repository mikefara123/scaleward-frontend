"use client";

import {
  Assignees,
  PriorityBadge,
  StatusBadge,
  TypeBadge,
} from "@/dashboard/tasks/constants";
import { Task } from "@/dashboard/tasks/types";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { DataTableColumnHeader } from "./data-table-column-header";

// Format date
const formatDate = (dateString: string) => {
  try {
    return format(new Date(dateString), "MMM dd, yyyy");
  } catch (error) {
    return "N/A";
  }
};

export const columns: ColumnDef<Task>[] = [
  {
    accessorKey: "title",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Title" />
    ),
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue("title")}</div>
    ),
    filterFn: "includesString",
  },
  {
    accessorKey: "task_type",
    header: "Type",
    cell: ({ row }) => <TypeBadge type={row.getValue("task_type")} />,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
    enableSorting: false,
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => <PriorityBadge priority={row.getValue("priority")} />,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
    enableSorting: false,
  },
  {
    accessorKey: "task_status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("task_status")} />,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
    enableSorting: false,
  },
  {
    accessorKey: "assignees",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Assignee" />
    ),
    cell: ({ row }) => <Assignees assignees={row.getValue("assignees")} />,
    enableSorting: false,
  },
  {
    accessorKey: "start_date",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Start Date" />
    ),
    cell: ({ row }) => formatDate(row.getValue("start_date")),
    filterFn: (row, id, value) => {
      // Simple date range filter
      if (!value.from && !value.to) return true;

      const date = new Date(row.getValue(id));

      if (value.from && value.to) {
        return date >= value.from && date <= value.to;
      }

      if (value.from) {
        return date >= value.from;
      }

      if (value.to) {
        return date <= value.to;
      }

      return true;
    },
  },
];
