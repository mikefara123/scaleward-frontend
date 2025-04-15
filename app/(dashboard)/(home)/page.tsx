"use client";

import { DataTable, columns } from "@/components/data-table";
import {
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import useGetTasks from "@/dashboard/tasks/hooks/useGetTasks";
import { Task, TaskFilters } from "@/dashboard/tasks/types";
import { useProjectStore } from "@/store/useProjectStore";
import { ColumnFiltersState } from "@tanstack/react-table";
import { useCallback, useEffect, useRef, useState } from "react";
import TaskStatistics from "../tasks/components/tasks-statistics";
import KanbanBoard from "@/app/_components/kanban-board/kanban-board";
import { Columns4, Table } from "lucide-react";
import FilterSet from "@/app/_components/filter-set/filter-set";

export default function Home() {
  const { activeProject } = useProjectStore();
  const [filters, setFilters] = useState<TaskFilters>({
    project__uuid: "",
    page: 1,
    limit: 10,
  });

  const [KanabanFilters, setKanbanFilters] = useState<TaskFilters>({
    page: 1,
    project__uuid: "",
    limit: 100,
  });

  // Prevent infinite loop from multiple filter changes
  const isUpdatingFilters = useRef(false);

  // Update filters when active project changes
  useEffect(() => {
    if (activeProject?.uuid) {
      setFilters((prev) => ({
        ...prev,
        project__uuid: activeProject.uuid,
      }));
    }
  }, [activeProject]);

  const { data, isLoading, error } = useGetTasks(filters);

  // Reset to first page when filters change (except pagination)
  const handleFiltersChange = useCallback(
    (newFilters: Partial<TaskFilters>) => {
      if (isUpdatingFilters.current) return;

      isUpdatingFilters.current = true;
      setFilters((prev) => {
        const result = {
          ...prev,
          ...newFilters,
          // Reset to page 1 if filters other than pagination changed
          ...(Object.keys(newFilters).some(
            (key) => key !== "page" && key !== "limit"
          )
            ? { page: 1 }
            : {}),
        };

        // Reset the flag after a small delay to allow for state updates
        setTimeout(() => {
          isUpdatingFilters.current = false;
        }, 0);

        return result;
      });
    },
    []
  );

  // Refresh data after a new task is created
  const handleTaskCreated = useCallback(() => {
    // Just trigger a refetch with current filters
    handleFiltersChange({});
  }, [handleFiltersChange]);

  if (!activeProject) {
    return (
      <div className="container mx-auto py-6">
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <h2 className="text-xl font-semibold mb-2">No Project Selected</h2>
          <p className="text-muted-foreground">
            Please select a project from the sidebar to view tasks.
          </p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container mx-auto py-6">
        <div className="space-y-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-6">
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <h2 className="text-xl font-semibold mb-2 text-destructive">
            Error Loading Tasks
          </h2>
          <p className="text-muted-foreground">
            {error instanceof Error
              ? error.message
              : "An unknown error occurred"}
          </p>
        </div>
      </div>
    );
  }

  // Extract tasks from the nested response structure and ensure it's the correct type
  const tasks = (data?.result?.results || []) as unknown as Task[];
  const totalCount = data?.result?.count || 0;
  const pageCount = Math.ceil(totalCount / filters.limit);

  return (
    <div className="container flex flex-col gap-6 mx-auto py-6 flex-1">
      <TaskStatistics />
      <Tabs defaultValue="table" className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">{activeProject.name} Tasks</h1>
          <TabsList className="grid grid-cols-2">
            <TabsTrigger value="table">
              <Table />
            </TabsTrigger>
            <TabsTrigger value="kanban">
              <Columns4 />
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="table">
          <DataTable
            columns={columns}
            data={tasks}
            pageCount={pageCount}
            onPaginationChange={(pageIndex: number, pageSize: number) => {
              if (isUpdatingFilters.current) return;

              // Map from 0-based to 1-based pagination
              handleFiltersChange({
                page: pageIndex + 1,
                limit: pageSize,
              });
            }}
            onFiltersChange={(columnFilters: ColumnFiltersState) => {
              if (isUpdatingFilters.current) return;

              const newFilters: Partial<TaskFilters> = {};

              // Map column filters to API filters
              columnFilters.forEach((filter) => {
                const { id, value } = filter;
                switch (id) {
                  case "priority":
                    newFilters.priority = value as Task["priority"];
                    break;
                  case "task_type":
                    // Handle task_type filter if needed
                    break;
                  case "task_status":
                    newFilters.task_status = value as Task["task_status"];
                    break;
                  case "title":
                    // Handle title search if needed
                    break;
                }
              });

              handleFiltersChange(newFilters);
            }}
            searchableColumns={[
              {
                id: "title",
                title: "Title",
              },
            ]}
            filterableColumns={[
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
              {
                id: "task_type",
                title: "Type",
                options: [
                  { label: "Feature", value: "feature" },
                  { label: "Issue", value: "issue" },
                  { label: "Optimization", value: "optimization" },
                  { label: "Setup", value: "setup" },
                ],
              },
              {
                id: "task_status",
                title: "Status",
                options: [
                  { label: "To Do", value: "toDo" },
                  { label: "In Progress", value: "inProgress" },
                  { label: "In Review", value: "inReview" },
                  { label: "Client Pending", value: "clientPending" },
                  { label: "Pending", value: "pending" },
                  { label: "Completed", value: "completed" },
                  { label: "Cancelled", value: "cancelled" },
                ],
              },
            ]}
            projectId={activeProject.uuid}
            onTaskCreated={handleTaskCreated}
          />
        </TabsContent>

        <TabsContent value="kanban" className="flex flex-col gap-4">
          <KanbanBoard
            data={[
              ...tasks.map((item) => ({
                ...item,
                status:
                  item.task_status === "clientPending"
                    ? "inReview"
                    : item.task_status,
              })),
            ]}
            onStatusChange={async () => {}}
            filters={KanabanFilters}
            setFilters={setKanbanFilters}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
