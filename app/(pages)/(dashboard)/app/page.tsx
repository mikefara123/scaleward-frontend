"use client";

import { routes } from "@/app/_constants/routes";
import { DataTable, requestcolumns } from "@components/data-table";
import {
  FilterSet,
  filterableColumn,
  searchableColumn,
} from "@components/filter-set";
import { KanbanBoard } from "@components/kanban-board";
import {
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@components/ui";
import { usePermissions } from "@lib/permissions";
import { UserAssignmentDialog } from "@projects/_components";
import {
  RequestStatistics,
  UpdateRequestDialog,
  UpdateRequestDialogProps,
} from "@requests/_components";
import { useGetRequests, useUpdateRequest } from "@requests/_hooks";
import { RequestFilters } from "@requests/_types";
import { useProjectStore } from "@store/useProjectStore";
import { Columns4, Table } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

// Note: This is a client component, so metadata should be added to layout.tsx or moved to a server component wrapper

export default function Home() {
  const { activeProject } = useProjectStore();
  const { isProjectManager } = usePermissions();
  const [filters, setFilters] = useState<RequestFilters>({
    project__uuid: "",
    offset: 0,
    limit: 10,
  });
  const [tab, setTab] = useState<string>("table");
  const { push } = useRouter();

  // Update filters when active project or tab changes
  useEffect(() => {
    if (activeProject?.uuid) {
      setFilters({
        project__uuid: activeProject.uuid,
        offset: 0,
        limit: tab === "table" ? 10 : 500,
      });
    }
  }, [activeProject, tab]);

  const { data, isLoading, error } = useGetRequests(filters);
  const { mutate: updateRequest } = useUpdateRequest();

  const handlePaginationChange = useCallback(
    (pageIndex: number, pageSize: number) => {
      setFilters((prev) => ({
        ...prev,
        offset: pageIndex,
        limit: pageSize,
      }));
    },
    []
  );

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

  if (error) {
    return (
      <div className="container mx-auto py-6">
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <h2 className="text-xl font-semibold mb-2 text-destructive">
            Error Loading Requests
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
  const requests = data?.result.results ?? [];
  const totalCount = data?.result.count || 0;
  const pageCount = Math.ceil(totalCount / filters.limit);

  const searchableColumns: searchableColumn<RequestFilters>[] = [
    {
      id: "search",
      title: "Title",
    },
  ];

  const filterableColumns: filterableColumn<RequestFilters>[] = [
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
      id: "request_type",
      title: "Type",
      options: [
        { label: "Issue", value: "issue" },
        { label: "Feature", value: "feature" },
        { label: "Optimization", value: "optimization" },
        { label: "Setup", value: "setup" },
        { label: "Bug", value: "bug" },
        { label: "Other", value: "other" },
      ],
    },
  ];

  if (tab === "table") {
    filterableColumns.push({
      id: "status",
      title: "Status",
      options: [
        { label: "To Do", value: "toDo" },
        { label: "In Progress", value: "inProgress" },
        { label: "In Review", value: "inReview" },
        { label: "Pending", value: "pending" },
        { label: "Completed", value: "completed" },
        { label: "Cancelled", value: "cancelled" },
      ],
    });
  }

  return (
    <div className="container flex flex-col gap-6 mx-auto pt-6 h-full flex-1">
      <RequestStatistics />
      <Tabs
        defaultValue="table"
        value={tab}
        onValueChange={(value) => setTab(value)}
        className="flex-1 flex flex-col gap-4"
      >
        <div className="flex items-center justify-between gap-6">
          <h1 className="text-2xl font-bold">{activeProject.name} Requests</h1>
          <div className="flex items-center gap-2">
            <UserAssignmentDialog />
            <TabsList className="grid grid-cols-2">
              <TabsTrigger value="table">
                <Table />
              </TabsTrigger>
              <TabsTrigger value="kanban">
                <Columns4 />
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <FilterSet
            searchableColumns={searchableColumns}
            filterableColumns={filterableColumns}
            filters={filters}
            setFilters={setFilters}
          />

          {/* <CreateRequestDialog /> */}
        </div>

        {isLoading ? (
          <Skeleton className="h-96 w-full" />
        ) : (
          <>
            <TabsContent value="table">
              <DataTable
                columns={requestcolumns}
                data={requests}
                pageCount={pageCount}
                onPaginationChange={handlePaginationChange}
                pageSize={filters.limit}
                pageIndex={filters.offset}
                onRowClick={(data) => push(routes.requests(data.uuid))}
              />
            </TabsContent>
            <TabsContent value="kanban" className="flex flex-col gap-4">
              {requests.length <= 0 ? (
                <div className="flex-1 flex items-center justify-center text-center text-gray-500">
                  No requests found
                </div>
              ) : (
                <KanbanBoard
                  data={requests}
                  hasDndPermission={!!isProjectManager}
                  onStatusChange={async (data, options) => {
                    updateRequest(
                      { project__uuid: activeProject.uuid, ...data },
                      options
                    );
                  }}
                  renderEditComponent={
                    isProjectManager
                      ? (props: UpdateRequestDialogProps) => (
                          <UpdateRequestDialog
                            key={props.data.uuid}
                            {...props}
                          />
                        )
                      : undefined
                  }
                  onItemClick={(uuid) => push(`/requests/${uuid}`)}
                />
              )}
            </TabsContent>
          </>
        )}
      </Tabs>
    </div>
  );
}
