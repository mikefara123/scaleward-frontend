import { RequestStatus } from "../_types/types";

// Define request statuses with their styling
export const requestStatuses = [
  {
    label: "To Do",
    bgColor: "bg-blue-50",
    textColor: "text-blue-500",
    value: "toDo" as RequestStatus,
  },
  {
    label: "Pending",
    bgColor: "bg-yellow-50",
    textColor: "text-yellow-500",
    value: "pending" as RequestStatus,
  },
  {
    label: "In Progress",
    bgColor: "bg-purple-50",
    textColor: "text-purple-500",
    value: "inProgress" as RequestStatus,
  },
  {
    label: "In Review",
    bgColor: "bg-orange-50",
    textColor: "text-orange-500",
    value: "inReview" as RequestStatus,
  },
  {
    label: "Completed",
    bgColor: "bg-green-50",
    textColor: "text-green-500",
    value: "completed" as RequestStatus,
  },
  {
    label: "Cancelled",
    bgColor: "bg-red-50",
    textColor: "text-red-500",
    value: "cancelled" as RequestStatus,
  },
];
