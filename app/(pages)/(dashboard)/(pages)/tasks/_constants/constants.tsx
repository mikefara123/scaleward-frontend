import { Status } from "@/app/_types";
import { TaskStats } from "../_types";
import { statuses } from "@/app/_constants/task-and-request";

// Task statuses labels
export const taskStatusesLabels: Record<Status, string> = {
  toDo: "To Do",
  pending: "Pending",
  inProgress: "In Progress",
  inReview: "In Review",
  completed: "Completed",
  cancelled: "Cancelled",
};
