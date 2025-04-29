"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PlusIcon } from "lucide-react";
import { Button } from "@components/ui";
import {
  filterableColumn,
  FilterSet,
  searchableColumn,
} from "@components/filter-set";
import { KanbanBoard } from "@components/kanban-board";
import { usePermissions } from "@lib/permissions";
import { useProjectStore } from "@store/useProjectStore";
import { useGetTasks } from "@tasks/_hooks";
import { TaskFilters } from "@tasks/_types";

export function RequestTasksKanban({ requestUuid }: { requestUuid: string }) {
  const { activeProject } = useProjectStore();
  const { isProjectManager } = usePermissions();
  const { push } = useRouter();
  const [filters, setFilters] = useState<TaskFilters>({
    limit: 500,
    offset: 0,
    project__uuid: activeProject?.uuid || "",
    request_uuid: requestUuid,
  });

  const { data } = useGetTasks(filters);

  // Update filters when active project changes
  useEffect(() => {
    setFilters({
      ...filters,
      project__uuid: activeProject?.uuid || "",
    });
  }, [activeProject]);

  // Map task statuses to kanban statuses
  const tasks = data?.result.results.map((item) => ({
    ...item,
    status:
      item.task_status === "clientPending" ? "inReview" : item.task_status,
  }));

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

  return (
    <>
      <div className="flex justify-between items-center">
        <FilterSet
          searchableColumns={searchableColumns}
          filterableColumns={filterableColumns}
          filters={filters}
          setFilters={setFilters}
        />

        {/* TODO: replace with CreateTaskDialog */}
        <Button>
          <PlusIcon className="w-4 h-4" />
          Add Task
        </Button>
      </div>
      <KanbanBoard
        data={tasks}
        // onStatusChange={() => {}}
        renderEditComponent={() => null}
        onItemClick={(uuid) => push(`/tasks/${uuid}`)}
        hasDndPermission={isProjectManager}
      />
    </>
  );
}
