import { Avatar, AvatarFallback, Badge } from "@components/ui";
import { cn } from "@lib/utils";
import { Priority, Status, Type, User } from "@types";
import {
  ChevronDown,
  ChevronUp,
  ChevronsUp,
  CircleAlert,
  CodeXml,
  Ellipsis,
  Equal,
  ListCheck,
  ListTodo,
  MessageCircleCode,
  Network,
  PackagePlus,
  RectangleEllipsis,
} from "lucide-react";

// Task Priority Icons
export const taskPriorityIcons: Record<Priority, React.ReactNode> = {
  low: <ChevronDown size={16} />,
  medium: <Equal size={16} />,
  high: <ChevronUp size={16} />,
  critical: <ChevronsUp size={16} />,
};

export const taskPriorities = {
  low: {
    label: "Low",
    bgColor: "bg-muted",
    textColor: "text-muted-foreground",
    icon: taskPriorityIcons.low,
  },
  medium: {
    label: "Medium",
    bgColor: "bg-blue-50",
    textColor: "text-blue-500",
    icon: taskPriorityIcons.medium,
  },
  high: {
    label: "High",
    bgColor: "bg-orange-50",
    textColor: "text-orange-500",
    icon: taskPriorityIcons.high,
  },
  critical: {
    label: "Critical",
    bgColor: "bg-red-50",
    textColor: "text-red-500",
    icon: taskPriorityIcons.critical,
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
      {taskPriorities[priority].icon}
      {priorityText[priority]}
    </Badge>
  );
};

// Task Priority Icons
export const taskTypeIcons: Record<Type, React.ReactNode> = {
  issue: <CircleAlert size={16} />,
  feature: <CodeXml size={16} />,
  optimization: <PackagePlus size={16} />,
  setup: <Network size={16} />,
  bug: <CircleAlert size={16} />,
  other: <CircleAlert size={16} />,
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
      {taskTypeIcons[type]}
      {typeText[type]}
    </Badge>
  );
};

// Status Icons
export const statusIcons: Record<Status, React.ReactNode> = {
  toDo: <ListTodo size={16} />,
  inProgress: <RectangleEllipsis size={16} />,
  completed: <ListCheck size={16} />,
  inReview: <MessageCircleCode size={16} />,
  pending: <Ellipsis size={16} />,
  cancelled: <CircleAlert size={16} />,
};

// Status badge component
export const StatusBadge = ({ status }: { status: Status }) => {
  const statusClasses = {
    toDo: `bg-gray-100 text-gray-800 dark:bg-secondary dark:text-gray-900`,
    inProgress: `bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100`,
    completed: `bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100`,
    inReview: `bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100`,
    pending: `bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100`,
    cancelled: `bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100`,
  };

  const statusText = {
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
