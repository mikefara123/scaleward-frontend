"use client";

import { useGetTask } from "../_hooks";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
  Skeleton,
} from "@components/ui";
import { StatusBadge } from "@components/status-badge";
import { PriorityBadge } from "@components/priority-badge";
import { EditIcon, PlusIcon, UserPlus } from "lucide-react";
import { usePermissions } from "@lib/permissions";
import { TypeBadge } from "@/app/_components/type-badge";
import { Avatar, AvatarFallback } from "@components/ui";
import { AssignUserPopover } from "./assign-user-popover";
import { UpdateTaskDialog } from "./update-task-dialog";
import { useGetProjectAssignedUsers } from "@projects/_hooks";

export function TaskSubTasks({ taskUuid }: { taskUuid: string }) {
  const { data, isLoading } = useGetTask(taskUuid);
  const { hasPermission } = usePermissions();
  const { data: projectAssignedUsers } = useGetProjectAssignedUsers();
  const task = data?.result;

  if (isLoading) {
    return <Skeleton className="h-64 w-full" />;
  }

  if (!task) {
    return <div>Task information not available</div>;
  }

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
          <Button size="sm" className="h-8 gap-1">
            <PlusIcon className="h-3.5 w-3.5" />
            <span>Add Sub-Task</span>
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {subTasks.length > 0 ? (
          <ul className="space-y-2">
            {subTasks.map((subTask) => (
              <li key={subTask.id}>
                <div className="flex items-center justify-between p-3 border rounded-md hover:bg-muted/50 transition-colors group">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <div className="font-medium group-hover:text-primary transition-colors">
                        {subTask.title}
                      </div>

                      <div className="flex gap-2 shrink-0">
                        {subTask.task_status && (
                          <StatusBadge status={subTask.task_status} />
                        )}
                        {subTask.priority && (
                          <PriorityBadge priority={subTask.priority} />
                        )}
                        {subTask.task_type && (
                          <TypeBadge type={subTask.task_type} />
                        )}
                      </div>
                    </div>
                    {subTask.description && (
                      <div className="text-xs text-muted-foreground line-clamp-1">
                        {subTask.description}
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <div>
                      {subTask.assignees && subTask.assignees.length > 0 ? (
                        <div className="flex -space-x-4">
                          {subTask.assignees.slice(0, 3).map((assigneeId) => (
                            <Avatar key={assigneeId} className="size-8">
                              <AvatarFallback className="size-8 text-xs text-muted-foreground border-2 border-solid border-white">
                                {projectAssignedUsers?.result
                                  .find((user) => user.user.id === assigneeId)
                                  ?.user.first_name?.[0]?.toUpperCase()}
                                {projectAssignedUsers?.result
                                  .find((user) => user.user.id === assigneeId)
                                  ?.user.last_name?.[0]?.toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                          ))}
                          {hasPermission(["add_assignee_to_sub_task"]) && (
                            <AssignUserPopover
                              taskUuid={subTask.uuid}
                              taskAssignees={subTask.assignees}
                              trigger={
                                <Button
                                  variant="secondary"
                                  size="icon"
                                  className="rounded-full border-2 border-solid border-white z-10 size-8"
                                >
                                  <UserPlus />
                                </Button>
                              }
                            />
                          )}
                        </div>
                      ) : (
                        hasPermission(["add_assignee_to_sub_task"]) && (
                          <AssignUserPopover
                            taskUuid={subTask.uuid}
                            taskAssignees={subTask.assignees}
                          />
                        )
                      )}
                    </div>

                    <UpdateTaskDialog
                      task={subTask}
                      trigger={
                        <Button variant="ghost" size="icon">
                          <EditIcon className="size-4" />
                        </Button>
                      }
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <h3 className="text-sm font-medium">No Sub-Tasks</h3>
            <p className="text-sm text-muted-foreground max-w-xs mt-1">
              This task doesn't have any sub-tasks yet. Add sub-tasks to break
              down this task into smaller pieces.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
