import { StatusHistoryType } from "@types";

export type TaskStatusHistory = StatusHistoryType & {
  task: number;
};
