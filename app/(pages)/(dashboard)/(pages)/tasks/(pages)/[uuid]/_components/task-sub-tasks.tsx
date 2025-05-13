"use client";

import { PlusIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
  Skeleton,
} from "@components/ui";
import { usePermissions } from "@lib/permissions";
import { CreateTaskDialog } from "@tasks/_components";
import { SubTaskItem } from "./task-sub-tasks-item";
import { useGetTask } from "../_hooks";

export function TaskSubTasks({ taskUuid }: { taskUuid: string }) {
  const { data, isLoading } = useGetTask(taskUuid);
  const { hasPermission } = usePermissions();
  const task = data?.result;

  if (isLoading) return <Skeleton className="h-64 w-full" />;

  if (!task)
    return (
      <Card className="shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Sub Tasks</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center items-center">
          <div className="text-sm text-muted-foreground">
            Task information not available
          </div>
        </CardContent>
      </Card>
    );

  const subTasks = task.sub_tasks || [];

  return (
    <Card className="shadow-none">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-base font-medium">Sub Tasks</CardTitle>
          <CardDescription>
            {subTasks.length
              ? `${subTasks.length} sub-task${subTasks.length > 1 ? "s" : ""}`
              : "No sub-tasks"}
          </CardDescription>
        </div>
        {hasPermission(["add_sub_task"]) && (
          <CreateTaskDialog
            requestUuid={task.request ?? undefined}
            parentId={task.id}
            trigger={
              <Button size="sm" className="h-8 gap-1">
                <PlusIcon className="h-3.5 w-3.5" />
                <span>Add Sub-Task</span>
              </Button>
            }
          />
        )}
      </CardHeader>
      <CardContent>
        {subTasks.length > 0 ? (
          <ul className="space-y-2">
            {subTasks.map((subTask) => (
              <SubTaskItem key={subTask.uuid} subTask={subTask} />
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <h3 className="text-sm font-medium">No Sub-Tasks</h3>
            <p className="text-sm text-muted-foreground max-w-xs mt-1">
              This task doesn&apos;t have any sub-tasks yet. Add sub-tasks to
              break down this task into smaller pieces.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
