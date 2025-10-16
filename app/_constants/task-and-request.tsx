import { Avatar, AvatarFallback, Badge } from "@components/ui";
import { Priority, Status, Type, User } from "@types";
import {
  Bug,
  ChevronDown,
  ChevronUp,
  ChevronsUp,
  CircleAlert,
  Clock,
  CodeXml,
  Equal,
  File,
  FilePenLine,
  ListCheck,
  ListTodo,
  Loader,
  MessageCircleCode,
  Network,
  PackagePlus,
  TriangleAlert,
} from "lucide-react";
import { cn } from "../_lib/utils";

// -----------------------------Status--------------------------------

const iconSize = 16;
// Status Icons
export const statusIcons: Record<Status, React.ReactNode> = {
  draft: <FilePenLine size={iconSize} />,
  toDo: <ListTodo size={iconSize} />,
  inReview: <MessageCircleCode size={iconSize} />,
  pending: <Clock size={iconSize} />,
  inProgress: <Loader size={iconSize} />,
  completed: <ListCheck size={iconSize} />,
  cancelled: <CircleAlert size={iconSize} />,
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
  draft: {
    label: "Draft",
    bgColor: "bg-gray-50",
    textColor: "text-gray-500",
    icon: statusIcons.draft,
  },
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

// Status badge component
export const StatusBadge = ({ status }: { status: Status }) => {
  const statusClasses = {
    draft: `bg-gray-100 text-gray-800 dark:bg-secondary dark:text-white`,
    toDo: `bg-gray-100 text-gray-800 dark:bg-secondary dark:text-gray-900`,
    inProgress: `bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100`,
    completed: `bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100`,
    inReview: `bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100`,
    pending: `bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100`,
    cancelled: `bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100`,
  };

  const statusText = {
    draft: "Draft",
    toDo: "To Do",
    inProgress: "In Progress",
    completed: "Completed",
    inReview: "In Review",
    pending: "Pending",
    cancelled: "Cancelled",
  };
  return (
    <Badge
      variant="secondary"
      className={cn("flex items-center gap-1 w-fit", statusClasses[status])}
    >
      {statusIcons[status]}
      {statusText[status]}
    </Badge>
  );
};

// -----------------------------Priority--------------------------------

// Priority Icons
export const priorityIcons: Record<Priority, React.ReactNode> = {
  low: <ChevronDown size={16} className="text-muted-foreground" />,
  medium: <Equal size={16} className="text-blue-500" />,
  high: <ChevronUp size={16} className="text-orange-500" />,
  critical: <ChevronsUp size={16} className="text-red-500" />,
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

// Priority badge component
export const PriorityBadge = ({ priority }: { priority: Priority }) => {
  const priorityClasses = {
    low: `bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100`,
    medium: `bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100`,
    high: `bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100`,
    critical: `bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100`,
  };
  const priorityText = {
    low: "Low",
    medium: "Medium",
    high: "High",
    critical: "Critical",
  };
  return (
    <Badge
      variant="secondary"
      className={cn("flex items-center gap-1 w-fit", priorityClasses[priority])}
    >
      {priorities[priority].icon}
      {priorityText[priority]}
    </Badge>
  );
};

// -----------------------------Type--------------------------------

// Type Icons
export const typeIcons: Record<Type, React.ReactNode> = {
  issue: <TriangleAlert size={16} className="text-orange-500" />,
  feature: <CodeXml size={16} className="text-blue-500" />,
  optimization: <PackagePlus size={16} className="text-purple-500" />,
  setup: <Network size={16} className="text-green-500" />,
  bug: <Bug size={16} className="text-red-500" />,
  other: <File size={16} className="text-gray-500" />,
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

// Type badge component
export const TypeBadge = ({ type }: { type: Type }) => {
  const typeClasses = {
    feature: `bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100`,
    issue: `bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100`,
    optimization: `bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100`,
    setup: `bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100`,
    bug: `bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100`,
    other: `bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100`,
  };
  const typeText = {
    feature: "Feature",
    issue: "Issue",
    optimization: "Optimization",
    setup: "Setup",
    bug: "Bug",
    other: "Other",
  };
  return (
    <Badge
      variant="secondary"
      className={cn("flex items-center gap-1 w-fit", typeClasses[type])}
    >
      {typeIcons[type]}
      {typeText[type]}
    </Badge>
  );
};

// -----------------------------Assignees--------------------------------
// Assignees component
export const Assignees = ({ assignees }: { assignees: User[] }) => {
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
