import { TaskStats, TaskStatus, TaskPriority, TaskType } from "./types";
import {
  ChevronDown,
  Equal,
  ChevronUp,
  ChevronsUp,
  BadgeAlert,
  CodeXml,
  PackagePlus,
  Network,
  CircleAlert,
} from "lucide-react";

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
export const TaskPriorityIcons: Record<TaskPriority, React.ReactNode> = {
  low: <ChevronDown className="text-muted-foreground" />,
  medium: <Equal className="text-blue-500" />,
  high: <ChevronUp className="text-orange-500" />,
  critical: <ChevronsUp className="text-red-500" />,
};

// Task Priority Icons
export const TaskTypeIcons: Record<TaskType, React.ReactNode> = {
  issue: <CircleAlert className="text-red-500" />,
  feature: <CodeXml className="text-green-500" />,
  optimization: <PackagePlus className="text-blue-500" />,
  setup: <Network className="text-muted-foreground" />,
};
