import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  RotateCcw,
  XCircle,
  ChevronDown,
  Equal,
  ChevronUp,
  ChevronsUp,
  Settings,
  File,
  Bug,
  TriangleAlert,
} from "lucide-react";
import { Status, Priority, Type } from "@types";

// Status Icons
export const statusIcons: Record<Status, React.ReactNode> = {
  toDo: <FileText size={16} />,
  pending: <Clock size={16} />,
  inProgress: <RotateCcw size={16} />,
  inReview: <AlertCircle size={16} />,
  completed: <CheckCircle2 size={16} />,
  cancelled: <XCircle size={16} />,
};

// Statuses
export const statuses: Record<
  Status,
  {
    label: string;
    bgColor: string;
    textColor: string;
    icon: React.ReactNode;
  }
> = {
  toDo: {
    label: "To Do",
    bgColor: "bg-blue-50",
    textColor: "text-blue-500",
    icon: statusIcons.toDo,
  },
  inReview: {
    label: "In Review",
    bgColor: "bg-orange-50",
    textColor: "text-orange-500",
    icon: statusIcons.inReview,
  },
  pending: {
    label: "Pending",
    bgColor: "bg-yellow-50",
    textColor: "text-yellow-500",
    icon: statusIcons.pending,
  },
  inProgress: {
    label: "In Progress",
    bgColor: "bg-purple-50",
    textColor: "text-purple-500",
    icon: statusIcons.inProgress,
  },
  completed: {
    label: "Completed",
    bgColor: "bg-green-50",
    textColor: "text-green-500",
    icon: statusIcons.completed,
  },
  cancelled: {
    label: "Cancelled",
    bgColor: "bg-red-50",
    textColor: "text-red-500",
    icon: statusIcons.cancelled,
  },
};

// Priority Icons
export const priorityIcons: Record<Priority, React.ReactNode> = {
  low: <ChevronDown size={16} />,
  medium: <Equal size={16} />,
  high: <ChevronUp size={16} />,
  critical: <ChevronsUp size={16} />,
};

// Priorities
export const priorities: Record<
  Priority,
  {
    label: string;
    bgColor: string;
    textColor: string;
    icon: React.ReactNode;
  }
> = {
  low: {
    label: "Low",
    bgColor: "bg-muted",
    textColor: "text-muted-foreground",
    icon: priorityIcons.low,
  },
  medium: {
    label: "Medium",
    bgColor: "bg-blue-50",
    textColor: "text-blue-500",
    icon: priorityIcons.medium,
  },
  high: {
    label: "High",
    bgColor: "bg-orange-50",
    textColor: "text-orange-500",
    icon: priorityIcons.high,
  },
  critical: {
    label: "Critical",
    bgColor: "bg-red-50",
    textColor: "text-red-500",
    icon: priorityIcons.critical,
  },
};

// Type Icons
export const typeIcons: Record<Type, React.ReactNode> = {
  issue: <TriangleAlert size={16} />,
  feature: <FileText size={16} />,
  optimization: <RotateCcw size={16} />,
  setup: <Settings size={16} />,
  bug: <Bug size={16} />,
  other: <File size={16} />,
};

// Types
export const types: Record<
  Type,
  {
    label: string;
    bgColor: string;
    textColor: string;
    icon: React.ReactNode;
  }
> = {
  issue: {
    label: "Issue",
    bgColor: "bg-orange-50",
    textColor: "text-orange-500",
    icon: typeIcons.issue,
  },
  feature: {
    label: "Feature",
    bgColor: "bg-blue-50",
    textColor: "text-blue-500",
    icon: typeIcons.feature,
  },
  optimization: {
    label: "Optimization",
    bgColor: "bg-purple-50",
    textColor: "text-purple-500",
    icon: typeIcons.optimization,
  },
  setup: {
    label: "Setup",
    bgColor: "bg-green-50",
    textColor: "text-green-500",
    icon: typeIcons.setup,
  },
  bug: {
    label: "Bug",
    bgColor: "bg-red-50",
    textColor: "text-red-500",
    icon: typeIcons.bug,
  },
  other: {
    label: "Other",
    bgColor: "bg-gray-50",
    textColor: "text-gray-500",
    icon: typeIcons.other,
  },
};
