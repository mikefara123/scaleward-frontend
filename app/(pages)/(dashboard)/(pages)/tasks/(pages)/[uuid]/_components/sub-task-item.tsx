import { PriorityBadge } from "@components/priority-badge";
import { StatusBadge } from "@components/status-badge";
import { TypeBadge } from "@components/type-badge";
import React from "react";
import { Task } from "@tasks/_types";
import { Avatar, AvatarFallback } from "@components/ui";
import { AssignUserPopover } from "@tasks/_components";
import { Button } from "@components/ui";
import { EditIcon, UserPlus } from "lucide-react";
import { useGetProjectAssignedUsers } from "@projects/_hooks";
import { usePermissions } from "@lib/permissions/usePermissions";
import { useUpdateTask } from "../_hooks/useUpdateTask";
import { toast } from "sonner";
import { useState } from "react";
import { UpdateTaskDialog } from "./update-task-dialog";

export function SubTaskItem({ subTask }: { subTask: Task["sub_tasks"][0] }) {
  const { data: projectAssignedUsers } = useGetProjectAssignedUsers();
  const { hasPermission } = usePermissions();
  const { mutate: updateTask, isPending: isUpdatingTask } = useUpdateTask();

  const [assignees, setAssignees] = useState<(number | string)[]>([]);

  const handlePopoverClose = () => {
    updateTask(
      {
        uuid: subTask.uuid,
        assignees: assignees,
      },
      {
        onSuccess: () => {
          toast.success("Task updated successfully");
        },
        onError: (error) => {
          console.error("Update error", error);
          toast.error("Failed to update task");
        },
      }
    );
  };

  return (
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
              {subTask.task_type && <TypeBadge type={subTask.task_type} />}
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
                    assignees={assignees}
                    setAssignees={setAssignees}
                    onPopoverClose={handlePopoverClose}
                    isLoading={isUpdatingTask}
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
                  assignees={assignees}
                  setAssignees={setAssignees}
                  onPopoverClose={handlePopoverClose}
                  isLoading={isUpdatingTask}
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
  );
}
