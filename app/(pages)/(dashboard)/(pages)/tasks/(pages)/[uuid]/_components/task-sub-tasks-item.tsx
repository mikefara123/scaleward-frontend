import { PriorityBadge } from "@components/priority-badge";
import { StatusBadge } from "@components/status-badge";
import { TypeBadge } from "@components/type-badge";
import { Avatar, AvatarFallback, Button } from "@components/ui";
import { usePermissions } from "@lib/permissions/usePermissions";
import { useGetProjectAssignedUsers } from "@projects/_hooks";
import { AssignUserPopover, UpdateTaskDialog } from "@tasks/_components";
import { useUpdateTask } from "@tasks/_hooks";
import { Task } from "@tasks/_types";
import { EditIcon, UserPlus } from "lucide-react";
import { useState } from "react";

export function SubTaskItem({ subTask }: { subTask: Task["sub_tasks"][0] }) {
  const { data: projectAssignedUsers } = useGetProjectAssignedUsers();
  const { hasPermission, PERMISSIONS } = usePermissions();
  const { mutate: updateTask, isPending: isUpdatingTask } = useUpdateTask();

  const [assignees, setAssignees] = useState<(number | string)[]>([]);

  const handlePopoverClose = () => {
    updateTask({
      uuid: subTask.uuid,
      assignees: assignees,
    });
  };

  return (
    <li key={subTask.id}>
      <div className="flex flex-col gap-2 sm:items-center sm:flex-row sm:justify-between p-3 border rounded-md hover:bg-muted/50 transition-colors group">
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-2 sm:items-center sm:flex-row">
            <div className="font-medium group-hover:text-primary transition-colors">
              {subTask.title}
            </div>

            <div className="flex flex-wrap gap-2">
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

        <div className="self-end flex gap-2 shrink-0 sm:self-stretch">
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
                {hasPermission([PERMISSIONS.ADD_ASSIGNEE_TO_SUB_TASK]) && (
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
              hasPermission([PERMISSIONS.ADD_ASSIGNEE_TO_SUB_TASK]) && (
                <AssignUserPopover
                  assignees={assignees}
                  setAssignees={setAssignees}
                  onPopoverClose={handlePopoverClose}
                  isLoading={isUpdatingTask}
                />
              )
            )}
          </div>

          {hasPermission([PERMISSIONS.CHANGE_SUB_TASK]) && (
            <UpdateTaskDialog
              data={subTask}
              trigger={
                <Button variant="ghost" size="icon">
                  <EditIcon className="size-4" />
                </Button>
              }
            />
          )}
        </div>
      </div>
    </li>
  );
}
