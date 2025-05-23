"use client";

import { PriorityBadge } from "@components/priority-badge";
import { StatusBadge } from "@components/status-badge";
import { TypeBadge } from "@components/type-badge";
import { Skeleton } from "@components/ui";
import { usePermissions } from "@lib/permissions";
import { UpdateTaskDialog } from "@tasks/_components";
import { useGetTask } from "../_hooks";

export function TaskDetailHeader({ taskUuid }: { taskUuid: string }) {
  const { data, isLoading } = useGetTask(taskUuid);
  const { hasPermission, PERMISSIONS } = usePermissions();

  const task = data?.result;

  if (isLoading) return <Skeleton className="h-12 w-48" />;

  if (!task) return <div>Task not found</div>;

  return (
    <div className="flex justify-between gap-2">
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-4 sm:flex-row">
          <h1 className="text-2xl font-bold truncate capitalize">
            {task.title}
          </h1>
          <div className="flex items-center gap-2 self-start flex-wrap">
            {task.task_status && <StatusBadge status={task.task_status} />}
            {task.priority && <PriorityBadge priority={task.priority} />}
            {task.task_type && <TypeBadge type={task.task_type} />}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{task.description}</p>
      </div>
      {hasPermission([PERMISSIONS.CHANGE_TASK]) && (
        <UpdateTaskDialog data={task} />
      )}
    </div>
  );
}
