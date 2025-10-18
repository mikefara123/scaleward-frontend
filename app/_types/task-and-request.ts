import { User } from "./user";

export type Type =
  | "issue"
  | "feature"
  | "optimization"
  | "setup"
  | "bug"
  | "other";

export type Priority = "low" | "medium" | "high" | "critical";

export type Status =
  | "draft"
  | "toDo"
  | "inReview"
  | "pending"
  | "inProgress"
  | "completed"
  | "cancelled";

export type StatusHistoryType = {
  id: number;
  uuid: string;
  previous_status: Status;
  previous_status_display: Status;
  new_status: Status;
  new_status_display: Status;
  changed_by: User | null;
  comment: string;
  created_at: string;
};
