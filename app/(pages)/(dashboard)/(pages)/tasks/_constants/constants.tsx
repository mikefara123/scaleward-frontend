import { Avatar, AvatarFallback, Badge } from "@components/ui";
import { TaskStats } from "@tasks/_types";
import { Priority, Status, Type, User } from "@types";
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

// Task Priority Icons
export const taskPriorityIcons: Record<Priority, React.ReactNode> = {
  low: <ChevronDown size={16} className="text-muted-foreground" />,
  medium: <Equal size={16} className="text-blue-500" />,
  high: <ChevronUp size={16} className="text-orange-500" />,
  critical: <ChevronsUp size={16} className="text-red-500" />,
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

// Task Priority Icons
export const TaskTypeIcons: Record<Type, React.ReactNode> = {
  issue: <CircleAlert className="text-red-500" />,
  feature: <CodeXml className="text-green-500" />,
  optimization: <PackagePlus className="text-blue-500" />,
  setup: <Network className="text-muted-foreground" />,
  bug: <CircleAlert className="text-red-500" />,
  other: <CircleAlert className="text-muted-foreground" />,
};

// Task statuses labels
export const taskStatusesLabels: Record<Status, string> = {
  toDo: "To Do",
  pending: "Pending",
  inProgress: "In Progress",
  inReview: "In Review",
  completed: "Completed",
  cancelled: "Cancelled",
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

// Priority badge component
export const PriorityBadge = ({ priority }: { priority: Priority }) => {
  const priorityClasses = {
    low: "bg-green-100 text-green-800",
    medium: "bg-blue-100 text-blue-800",
    high: "bg-orange-100 text-orange-800",
    critical: "bg-red-100 text-red-800",
  };

  return (
    <Badge variant="secondary" className={priorityClasses[priority]}>
      {priority}
    </Badge>
  );
};

// Type badge component
export const TypeBadge = ({ type }: { type: Type }) => {
  const typeClasses = {
    feature: "bg-purple-100 text-purple-800",
    issue: "bg-red-100 text-red-800",
    optimization: "bg-blue-100 text-blue-800",
    setup: "bg-gray-100 text-gray-800",
    bug: "bg-orange-100 text-orange-800",
    other: "bg-muted-foreground text-muted-foreground",
  };

  return (
    <Badge variant="secondary" className={typeClasses[type]}>
      {type}
    </Badge>
  );
};

// Status badge component
export const StatusBadge = ({ status }: { status: Status }) => {
  const statusClasses = {
    toDo: "bg-gray-100 text-gray-800",
    inProgress: "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
    inReview: "bg-yellow-100 text-yellow-800",
    clientPending: "bg-purple-100 text-purple-800",
    pending: "bg-orange-100 text-orange-800",
    cancelled: "bg-red-100 text-red-800",
  };

  return (
    <Badge variant="secondary" className={statusClasses[status]}>
      {status}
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
