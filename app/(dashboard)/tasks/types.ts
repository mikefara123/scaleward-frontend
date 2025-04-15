import { Pagination, User } from "@/types";

export type TaskPriority = "medium" | "low" | "high" | "critical";
export type TaskComplexity = "small" | "medium" | "large" | "epic";
export type TaskType = "issue" | "feature" | "optimization" | "setup";
export type TaskStatus =
  | "toDo"
  | "inProgress"
  | "clientPending"
  | "completed"
  | "inReview"
  | "pending"
  | "inProgress"
  | "cancelled";

export type Task = {
  id: number;
  uuid: string;
  title: string;
  priority: TaskPriority;
  description: string;
  repository: number | null;
  project: number;
  request: number;
  task_type: TaskType;
  task_status: TaskStatus;
  sub_tasks: Task[];
  assignees: User[];
  start_date: string;
  end_date: string;
  complexity: TaskComplexity;
  rough_estimation: number;
  finished_note: string;
  parent: number | null;
  created_at: string;
  updated_at: string;
};

export type TaskFilters = Pagination & {
  project__uuid: string;
  complexity?: Task["complexity"];
  priority?: Task["priority"];
  task_status?: Task["task_status"];
  end_date?: Task["end_date"];
  start_date?: Task["start_date"];
  repository_uuid?: string;
  request_uuid?: string;
  is_parent?: boolean;
  search?: string;
};

export type TaskActionsProps = {
  setFilters: React.Dispatch<React.SetStateAction<TaskFilters | null>>;
};

export type TaskStats = {
  value: TaskStatus;
  label: string;
  count?: number;
  icon?: React.ReactNode;
  bgColor: string;
  textColor: string;
};
