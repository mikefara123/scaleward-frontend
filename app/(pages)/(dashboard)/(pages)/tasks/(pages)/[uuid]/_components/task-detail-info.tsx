"use client";

import {
  Avatar,
  AvatarFallback,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Skeleton,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@components/ui";
import { usePermissions } from "@lib/permissions/usePermissions";
import { AssignUserPopover } from "@tasks/_components";
import { useUpdateTask } from "@tasks/_hooks";
import { format } from "date-fns";
import { InfoIcon, NotebookPen, UsersIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useGetTask } from "../_hooks";

export function TaskDetailInfo({ taskUuid }: { taskUuid: string }) {
  const [assignees, setAssignees] = useState<(number | string)[]>([]);

  const { hasPermission, PERMISSIONS } = usePermissions();
  const { data, isLoading } = useGetTask(taskUuid);
  const { mutate: updateTask, isPending: isUpdatingTask } = useUpdateTask();

  const task = data?.result;

  useEffect(() => {
    setAssignees(task?.assignees.map((assignee) => assignee.id) || []);
  }, [data]);

  const handlePopoverClose = () => {
    updateTask({
      uuid: taskUuid,
      assignees: assignees,
    });
  };

  if (isLoading) return <Skeleton className="h-64 w-full" />;

  if (!task)
    return (
      <Card className="shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Task Details</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center items-center">
          <div className="text-sm text-muted-foreground">
            Task information not available
          </div>
        </CardContent>
      </Card>
    );

  return (
    <Card className="shadow-none">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Task Details</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* First Column */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-medium mb-4">
              <InfoIcon className="h-4 w-4 text-muted-foreground" />
              Task Information
            </h3>

            <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
              <dt className="text-muted-foreground">Complexity</dt>
              <dd className="font-medium text-right capitalize">
                {task.complexity}
              </dd>

              <dt className="text-muted-foreground">Created At</dt>
              <dd className="font-medium text-right">
                {format(new Date(task.created_at), "MMM d, yyyy")}
              </dd>

              <dt className="text-muted-foreground">Updated At</dt>
              <dd className="font-medium text-right">
                {format(new Date(task.updated_at), "MMM d, yyyy")}
              </dd>
            </dl>
          </div>

          {/* Second Column */}
          <div>
            {/* <h3 className="flex items-center gap-2 text-sm font-medium mb-4">
              <CalendarIcon className="h-4 w-4 text-muted-foreground" />
              Schedule
            </h3> 

             <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
              <dt className="text-muted-foreground">Estimate (hours)</dt>
              <dd className="font-medium text-right">
                {task.estimation_lower_bound && task.estimation_upper_bound
                  ? `${task.estimation_lower_bound} - ${task.estimation_upper_bound}`
                  : "Not estimated"}
              </dd>
            </dl> 

             <div className="mt-4 pt-3 border-t"> */}
            <p className="flex items-center gap-2 text-sm font-medium mb-4">
              <NotebookPen className="size-4 text-muted-foreground" />
              Completion Note:
            </p>
            <p className="text-sm text-muted-foreground">
              {task.finished_note}
            </p>
            {/* </div> */}
          </div>

          {/* Third Column */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-medium">
                <UsersIcon className="h-4 w-4 text-muted-foreground" />
                Team
              </h3>
              {hasPermission([PERMISSIONS.ADD_ASSIGNEE_TO_TASK]) && (
                <AssignUserPopover
                  assignees={assignees}
                  setAssignees={setAssignees}
                  onPopoverClose={handlePopoverClose}
                  isLoading={isUpdatingTask}
                />
              )}
            </div>

            {task.assignees && task.assignees.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                <TooltipProvider>
                  {task.assignees.map((assignee) => (
                    <Tooltip key={assignee.id}>
                      <TooltipTrigger key={assignee.id}>
                        <Avatar className="size-8">
                          <AvatarFallback className="size-8 text-xs text-muted-foreground">
                            {assignee.first_name?.[0]?.toUpperCase()}
                            {assignee.last_name?.[0]?.toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>
                          {assignee.first_name} {assignee.last_name}
                        </p>
                        <p>{assignee.email}</p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </TooltipProvider>
              </div>
            ) : (
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                No team members assigned to this task.
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
