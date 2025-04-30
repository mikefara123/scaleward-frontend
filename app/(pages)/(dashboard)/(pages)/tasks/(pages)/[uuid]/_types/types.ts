import { Priority, Status, StatusHistoryType, Type } from "@types";
import { TaskComplexity } from "@tasks/_types";

export type TaskStatusHistory = StatusHistoryType & {
  task: number;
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
