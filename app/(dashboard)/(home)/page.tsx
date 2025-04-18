"use client";

import { DataTable } from "@/components/data-table";
import {
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import { useProjectStore } from "@/store/useProjectStore";
import { useCallback, useEffect, useState } from "react";
import KanbanBoard from "@/app/_components/kanban-board/kanban-board";
import { Columns4, Table } from "lucide-react";
import useGetRequests from "../requests/hooks/useGetRequests";
import { requestcolumns } from "@/app/_components/data-table/columns";
import FilterSet from "@/app/_components/filter-set/filter-set";
import { CreateRequestDialog } from "../requests/components/create-request-dialog";
import { RequestFilters } from "../requests/types";
import RequestStatistics from "../requests/components/request-statistics";
import useUpdateRequest from "../requests/hooks/useUpdateRequest";
import {
  UpdateRequestDialog,
  UpdateRequestDialogProps,
} from "../requests/components/update-request-dialog";
import { usePermissions } from "@/app/_lib/permissions";
import { useRouter } from "next/navigation";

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

  // Update filters when active project changes
  useEffect(() => {
    if (activeProject?.uuid) {
      setFilters((prev) => ({
        ...prev,
        project__uuid: activeProject.uuid,
      }));
    }
  }, [activeProject]);

  // Update filters when tab changes
  useEffect(() => {
    if (activeProject?.uuid) {
      setFilters((prev) => ({
        ...prev,
        limit: tab === "table" ? 10 : 500,
      }));
    }
  }, [tab]);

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
  const requests = data?.result.results;
  const totalCount = data?.result.count || 0;
  const pageCount = Math.ceil(totalCount / filters.limit);

  const filterableColumns = [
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
    <div className="container flex flex-col gap-6 mx-auto py-6 flex-1">
      <RequestStatistics />
      <Tabs
        defaultValue="table"
        value={tab}
        onValueChange={(value) => setTab(value)}
        className="flex-1 flex flex-col gap-4"
      >
        <div className="flex items-center justify-between gap-6">
          <h1 className="text-2xl font-bold">{activeProject.name} Requests</h1>
          <TabsList className="grid grid-cols-2">
            <TabsTrigger value="table">
              <Table />
            </TabsTrigger>
            <TabsTrigger value="kanban">
              <Columns4 />
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <FilterSet
            searchableColumns={[
              {
                id: "search" as keyof RequestFilters,
                title: "Title",
              },
            ]}
            filterableColumns={
              filterableColumns as {
                id: keyof RequestFilters;
                title: string;
                options: { label: string; value: string }[];
              }[]
            }
            filters={filters}
            setFilters={setFilters}
          />

          <CreateRequestDialog project={activeProject} />
        </div>

        {isLoading ? (
          <Skeleton className="h-96 w-full" />
        ) : (
          <>
            <TabsContent value="table">
              <DataTable
                columns={requestcolumns}
                data={requests ?? []}
                pageCount={pageCount}
                onPaginationChange={handlePaginationChange}
                pageSize={filters.limit}
                pageIndex={filters.offset}
                onRowClick={(data) => push(`/requests/${data.uuid}`)}
              />
            </TabsContent>
            <TabsContent value="kanban" className="flex flex-col gap-4">
              <KanbanBoard
                data={requests}
                hasDndPermission={!!isProjectManager}
                onStatusChange={async (data, options) => {
                  updateRequest(
                    { project__uuid: activeProject.uuid, ...data },
                    options
                  );
                }}
                // renderEditComponent={
                //   isProjectManager
                //     ? (props: UpdateRequestDialogProps) => (
                //         <UpdateRequestDialog {...props} />
                //       )
                //     : undefined
                // }
                renderEditComponent={(props: UpdateRequestDialogProps) => (
                  <UpdateRequestDialog {...props} />
                )}
                onItemClick={(uuid) => push(`/requests/${uuid}`)}
              />
            </TabsContent>
          </>
        )}
      </Tabs>
    </div>
  );
}
