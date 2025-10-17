"use client";

import {
  Assignees,
  PriorityBadge,
  StatusBadge,
  TypeBadge,
} from "@constants/task-and-request";
import { Request } from "@requests/_types";
import { ColumnDef } from "@tanstack/react-table";
import { Task } from "@tasks/_types";
import { format } from "date-fns";
import { DataTableColumnHeader } from "./data-table-column-header";

// Format date
const formatDate = (dateString: string) => {
  try {
    return format(new Date(dateString), "MMM dd, yyyy");
  } catch {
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

export const requestcolumns: ColumnDef<Request>[] = [
  {
    accessorKey: "title",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Title" />
    ),
    cell: ({ row }) => (
      <div className="font-medium">
        {row.getValue("title")}{" "}
        <span className="text-xs text-muted-foreground">
          (#{row.original.id})
        </span>
      </div>
    ),
    filterFn: "includesString",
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
    accessorKey: "request_type",
    header: "Type",
    cell: ({ row }) => <TypeBadge type={row.getValue("request_type")} />,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
    enableSorting: false,
  },

  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
    enableSorting: false,
  },
  {
    accessorKey: "created_at",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Created At" />
    ),
    cell: ({ row }) => formatDate(row.getValue("created_at")),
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
  {
    accessorKey: "updated_at",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Updated At" />
    ),
    cell: ({ row }) => formatDate(row.getValue("updated_at")),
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
