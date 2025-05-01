import { Pagination, Priority, Status, Type, User } from "@types";

export type TaskComplexity = "small" | "medium" | "large" | "epic";

export type TaskAttachment = {
  id: number;
  uuid: string;
  file_id: string;
  file_name: string;
  file_type: string | null;
  file_size: number | null;
  file_url: string;
  created_at: string;
};

export type Task = {
  id: number;
  uuid: string;
  title: string;
  priority: Priority;
  description: string;
  repository: number | null;
  project: number;
  request: number;
  task_type: Type;
  task_status: Status;
  sub_tasks: (Omit<Task, "assignees"> & { assignees: (number | string)[] })[];
  assignees: User[];
  complexity: TaskComplexity;
  estimation_lower_bound: number;
  estimation_upper_bound: number;
  finished_note: string;
  parent: number | null;
  attachments: TaskAttachment[];
  created_at: string;
  updated_at: string;
};

export type TaskFilters = Pagination & {
  project__uuid: string;
  complexity?: Task["complexity"];
  priority?: Task["priority"];
  task_status?: Task["task_status"];
  repository_uuid?: string;
  request_uuid?: string;
  is_parent?: boolean;
  search?: string;
};

export type TaskActionsProps = {
  setFilters: React.Dispatch<React.SetStateAction<TaskFilters | null>>;
};

export type TaskStats = {
  value: Status;
  label: string;
  count?: number;
  icon?: React.ReactNode;
  bgColor: string;
  textColor: string;
};

export type CreateTaskInput = {
  project__uuid?: string;
  request_uuid?: string;
  title: string;
  description?: string;
  priority: Priority;
  task_status: Status;
  task_type: Type;
  complexity: TaskComplexity;
  estimation_lower_bound?: number;
  estimation_upper_bound?: number;
  finished_note?: string;
  assignees?: (number | string)[];
  parent?: string | number | null;
  request?: string | number | null;
};

export type UpdateTaskInput = {
  uuid: string;
  project__uuid?: string;
  title?: string;
  description?: string;
  priority?: Priority;
  task_status?: Status;
  task_type?: Type;
  complexity?: TaskComplexity;
  estimation_lower_bound?: number;
  estimation_upper_bound?: number;
  finished_note?: string;
  assignees?: (number | string)[];
};
