"use client";

import { Skeleton } from "@components/ui";
import { useGetRequest } from "../_hooks";
import { useProjectStore } from "@store/useProjectStore";
import { UpdateRequestDialog } from "@requests/_components";
import { usePermissions } from "@lib/permissions";
import { StatusBadge } from "@components/status-badge";
import { PriorityBadge } from "@components/priority-badge";
import { TypeBadge } from "@components/type-badge";

export function RequestDetailHeader({ requestUuid }: { requestUuid: string }) {
  const { activeProject } = useProjectStore();
  const { isProjectManager } = usePermissions();

  const { data, isLoading } = useGetRequest({
    uuid: requestUuid,
    project__uuid: activeProject?.uuid as string,
  });

  const request = data?.result;

  if (isLoading) {
    return <Skeleton className="h-12 w-48" />;
  }

  if (!request) {
    return <div>Request not found</div>;
  }

  return (
    <div className="flex justify-between gap-2">
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-4 sm:flex-row">
          <h1 className="text-2xl font-bold truncate capitalize">
            {request?.title}
          </h1>
          <div className="flex items-center gap-2 self-start flex-wrap">
            {request?.status && <StatusBadge status={request.status} />}
            {request?.priority && <PriorityBadge priority={request.priority} />}
            {request?.request_type && <TypeBadge type={request.request_type} />}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{request?.description}</p>
      </div>
      {isProjectManager && <UpdateRequestDialog request={request} />}
    </div>
  );
}
