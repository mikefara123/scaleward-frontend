"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Skeleton } from "@components/ui";
import {
  filterableColumn,
  FilterSet,
  searchableColumn,
} from "@components/filter-set";
import { KanbanBoard } from "@components/kanban-board";
import { usePermissions } from "@lib/permissions";
import { useProjectStore } from "@store/useProjectStore";
import {
  CreateTaskDialog,
  UpdateTaskDialog,
  UpdateTaskDialogProps,
} from "@tasks/_components";
import { useGetTasks, useUpdateTask } from "@tasks/_hooks";
import { TaskFilters } from "@tasks/_types";
import { Status } from "@types";
import { useGetRequest } from "../_hooks";

export function RequestTasksKanban({ requestUuid }: { requestUuid: string }) {
  const { activeProject } = useProjectStore();
  const { hasPermission } = usePermissions();
  const { push } = useRouter();
  const [filters, setFilters] = useState<TaskFilters>({
    limit: 500,
    offset: 0,
    project__uuid: activeProject?.uuid || "",
    request_uuid: requestUuid,
  });
  const { data: request } = useGetRequest({
    uuid: requestUuid,
    project__uuid: activeProject?.uuid as string,
  });
  const { data, isLoading } = useGetTasks(filters);
  const { mutate: updateTask } = useUpdateTask();

  // Update filters when active project changes
  useEffect(() => {
    setFilters({
      ...filters,
      project__uuid: activeProject?.uuid || "",
    });
  }, [activeProject]);

  // Map task statuses to kanban statuses
  const tasks =
    data?.result.results.map((item) => ({
      ...item,
      status: item.task_status,
    })) ?? [];

  const searchableColumns: searchableColumn<TaskFilters>[] = [
    {
      id: "search",
      title: "Title",
    },
  ];

  const filterableColumns: filterableColumn<TaskFilters>[] = [
    {
      id: "priority",
      title: "Priority",
      options: [
        { label: "Low", value: "low" },
        { label: "Medium", value: "medium" },
        { label: "High", value: "high" },
        { label: "Critical", value: "critical" },
      ],
    },
  ];

  if (isLoading) {
    return <Skeleton className="h-64 w-full" />;
  }

  return (
    <>
      <div className="flex justify-between items-center">
        <FilterSet
          searchableColumns={searchableColumns}
          filterableColumns={filterableColumns}
          filters={filters}
          setFilters={setFilters}
        />

        <CreateTaskDialog
          requestUuid={requestUuid}
          requestId={request?.result.id}
        />
      </div>

      {tasks.length <= 0 ? (
        <div className="flex-1 flex items-center justify-center text-center text-gray-500">
          No tasks found
        </div>
      ) : (
        <KanbanBoard
          data={tasks}
          order={[
            "toDo",
            "inReview",
            "pending",
            "inProgress",
            "completed",
            "cancelled",
          ]}
          onStatusChange={async (data, options) => {
            updateTask({ uuid: data.uuid, task_status: data.status }, options);
          }}
          renderEditComponent={({
            data,
            ...rest
          }: UpdateTaskDialogProps & { data: { status: Status } }) =>
            hasPermission(["change_task"]) && (
              <UpdateTaskDialog
                key={data.uuid}
                data={{ ...data, task_status: data.status }}
                {...rest}
              />
            )
          }
          onItemClick={(uuid) => push(`/tasks/${uuid}`)}
          hasDndPermission={hasPermission(["change_task"])}
        />
      )}
    </>
  );
}
