import { Request } from "../_types";

// Define request statuses with their styling
export const requestStatuses = [
  {
    label: "To Do",
    bgColor: "bg-blue-50",
    textColor: "text-blue-500",
    value: "toDo" as Request["status"],
  },
  {
    label: "Pending",
    bgColor: "bg-yellow-50",
    textColor: "text-yellow-500",
    value: "pending" as Request["status"],
  },
  {
    label: "In Progress",
    bgColor: "bg-purple-50",
    textColor: "text-purple-500",
    value: "inProgress" as Request["status"],
  },
  {
    label: "In Review",
    bgColor: "bg-orange-50",
    textColor: "text-orange-500",
    value: "inReview" as Request["status"],
  },
  {
    label: "Completed",
    bgColor: "bg-green-50",
    textColor: "text-green-500",
    value: "completed" as Request["status"],
  },
  {
    label: "Cancelled",
    bgColor: "bg-red-50",
    textColor: "text-red-500",
    value: "cancelled" as Request["status"],
  },
];
