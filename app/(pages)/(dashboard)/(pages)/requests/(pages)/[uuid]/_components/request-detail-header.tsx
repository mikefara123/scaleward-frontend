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
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2 justify-between">
        <h1 className="text-2xl font-bold truncate capitalize">
          <span>{request?.title}</span>
        </h1>

        {isProjectManager && <UpdateRequestDialog request={request} />}
      </div>
      <div className="flex items-center gap-2 self-start">
        {request?.status && <StatusBadge status={request.status} />}
        {request?.priority && <PriorityBadge priority={request.priority} />}
        {request?.request_type && <TypeBadge type={request.request_type} />}
      </div>
    </div>
  );
}
