"use client";

import { StatusHistory } from "@components/status-history";
import { useGetTaskStatusHistory } from "../_hooks";
import { Skeleton } from "@components/ui";

export function TaskStatusTimeline({ taskUuid }: { taskUuid: string }) {
  const { data: statusHistoryData, isLoading } =
    useGetTaskStatusHistory(taskUuid);
  const statusHistory = statusHistoryData?.result || [];

  if (isLoading) {
    return <Skeleton className="h-64 w-full" />;
  }

  return <StatusHistory label="Task Progress" data={statusHistory} />;
}
