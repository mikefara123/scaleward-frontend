"use client";

import { Avatar, AvatarFallback } from "@components/ui";
import { Request } from "@requests/_types";
import { ColumnDef } from "@tanstack/react-table";
import { Task } from "@tasks/_types";
import { User } from "@types";
import { format } from "date-fns";
import { DataTableColumnHeader } from "./data-table-column-header";

// Priority badge component
const PriorityBadge = ({ priority }: { priority: Task["priority"] }) => {
  const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
  const priorityClasses = {
    low: `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100`,
    medium: `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100`,
    high: `${baseClasses} bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100`,
    critical: `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100`,
  };

  return (
    <span className={priorityClasses[priority] || baseClasses}>{priority}</span>
  );
};

// Type badge component
const TypeBadge = ({ type }: { type: Task["task_type"] }) => {
  const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
  const typeClasses = {
    feature: `${baseClasses} bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100`,
    issue: `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100`,
    optimization: `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100`,
    setup: `${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100`,
    bug: `${baseClasses} bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100`,
    other: `${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100`,
  };

  return <span className={typeClasses[type] || baseClasses}>{type}</span>;
};

// Status badge component
const StatusBadge = ({ status }: { status: Task["task_status"] }) => {
  const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
  const statusClasses = {
    toDo: `${baseClasses} bg-gray-100 text-gray-800 dark:bg-secondary dark:text-gray-900`,
    inProgress: `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100`,
    completed: `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100`,
    inReview: `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100`,
    clientPending: `${baseClasses} bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100`,
    pending: `${baseClasses} bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100`,
    cancelled: `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100`,
  };

  return <span className={statusClasses[status] || baseClasses}>{status}</span>;
};

// Assignees component
const Assignees = ({ assignees }: { assignees: User[] }) => {
  return (
    <div className="flex -space-x-2">
      {assignees.slice(0, 3).map((assignee, index) => (
        <Avatar key={index} className="border-2 border-white">
          {/* Use optional chaining for profile_image since it's not in the User type */}
          {assignee.first_name && (
            <AvatarFallback>
              {assignee.first_name[0]}
              {assignee.last_name?.[0]}
            </AvatarFallback>
          )}
        </Avatar>
      ))}
      {assignees.length > 3 && (
        <Avatar className="border-2 border-white bg-gray-100">
          <AvatarFallback>+{assignees.length - 3}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
};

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

export const requestcolumns: ColumnDef<Request>[] = [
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
    accessorKey: "request_type",
    header: "Type",
    cell: ({ row }) => <TypeBadge type={row.getValue("request_type")} />,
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
