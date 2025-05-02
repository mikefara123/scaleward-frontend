import {
  ChevronDown,
  ChevronUp,
  ChevronsUp,
  CircleAlert,
  CodeXml,
  Equal,
  Network,
  PackagePlus,
} from "lucide-react";
import { TaskPriority, TaskStats, TaskStatus, TaskType } from "../_types";

// Task statuses labels
export const taskStatusesLabels: Record<TaskStatus, string> = {
  toDo: "To Do",
  pending: "Pending",
  inProgress: "In Progress",
  inReview: "In Review",
  completed: "Completed",
  cancelled: "Cancelled",
  clientPending: "Client Pending",
};

// Task statuses
export const taskStatuses: TaskStats[] = [
  {
    label: taskStatusesLabels.toDo,
    bgColor: "bg-blue-50",
    textColor: "text-blue-500",
    value: "toDo",
  },
  {
    label: taskStatusesLabels.pending,
    bgColor: "bg-yellow-50",
    textColor: "text-yellow-500",
    value: "pending",
  },
  {
    label: taskStatusesLabels.inProgress,
    bgColor: "bg-purple-50",
    textColor: "text-purple-500",
    value: "inProgress",
  },
  {
    label: taskStatusesLabels.inReview,
    bgColor: "bg-orange-50",
    textColor: "text-orange-500",
    value: "inReview",
  },
  {
    label: taskStatusesLabels.completed,
    bgColor: "bg-green-50",
    textColor: "text-green-500",
    value: "completed",
  },
  {
    label: taskStatusesLabels.cancelled,
    bgColor: "bg-red-50",
    textColor: "text-red-500",
    value: "cancelled",
  },
];

// Task Priority Icons
export const taskPriorityIcons: Record<TaskPriority, React.ReactNode> = {
  low: <ChevronDown size={16} className="text-muted-foreground" />,
  medium: <Equal size={16} className="text-blue-500" />,
  high: <ChevronUp size={16} className="text-orange-500" />,
  critical: <ChevronsUp size={16} className="text-red-500" />,
};

export const taskPriorities = {
  low: {
    label: "Low",
    bgColor: "bg-muted dark:bg-secondary",
    textColor: "text-muted-foreground dark:text-gray-900",
    icon: taskPriorityIcons.low,
  },
  medium: {
    label: "Medium",
    bgColor: "bg-blue-50 dark:bg-blue-900",
    textColor: "text-blue-500 dark:text-blue-100",
    icon: taskPriorityIcons.medium,
  },
  high: {
    label: "High",
    bgColor: "bg-orange-50 dark:bg-orange-900",
    textColor: "text-orange-500 dark:text-orange-100",
    icon: taskPriorityIcons.high,
  },
  critical: {
    label: "Critical",
    bgColor: "bg-red-50 dark:bg-red-900",
    textColor: "text-red-500 dark:text-red-100",
    icon: taskPriorityIcons.critical,
  },
};

// Task Priority Icons
export const TaskTypeIcons: Record<TaskType, React.ReactNode> = {
  issue: <CircleAlert className="text-red-500" />,
  feature: <CodeXml className="text-green-500" />,
  optimization: <PackagePlus className="text-blue-500" />,
  setup: <Network className="text-muted-foreground" />,
};
