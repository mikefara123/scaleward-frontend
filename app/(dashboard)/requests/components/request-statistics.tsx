"use client";

import type React from "react";

import { Card, CardContent, Skeleton } from "@/components/ui";
import { useProjectStore } from "@/store/useProjectStore";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { RequestStatus } from "@/dashboard/requests/types";
import { requestStatuses } from "@/dashboard/requests/constants";
import { useRequestStatistics } from "@/dashboard/requests/hooks";

export function RequestStatistics() {
  const { activeProject } = useProjectStore();

  const { data: requestStatsData, isPending } = useRequestStatistics({
    project__uuid: activeProject?.uuid || "",
  });

  const statusIcons: Record<RequestStatus, React.ReactNode> = {
    toDo: <FileText />,
    pending: <Clock />,
    inProgress: <RotateCcw />,
    inReview: <AlertCircle />,
    completed: <CheckCircle2 />,
    cancelled: <XCircle />,
  };

  const requestStats = requestStatuses.map((stat) => ({
    ...stat,
    count: requestStatsData?.result?.[stat.value] || 0,
    icon: statusIcons[stat.value],
  }));

  const sortedRequestStats = requestStats.sort((a, b) => {
    const order = [
      "toDo",
      "inReview",
      "inProgress",
      "pending",
      "cancelled",
      "completed",
    ];
    return order.indexOf(a.value) - order.indexOf(b.value);
  });

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Request Statistics</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {sortedRequestStats.map((stat) => (
          <Card
            key={stat.value}
            className={`overflow-hidden shadow-none rounded-md relative group`}
          >
            <CardContent className="px-4 ">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                  {isPending ? (
                    <Skeleton className="w-12 h-4 mt-2" />
                  ) : (
                    <p className="text-3xl font-bold">{stat.count}</p>
                  )}
                </div>
                <div
                  className={`mix-blend-multiply filter blur-xl blur-0 p-2 pl-14 pb-14 group-hover:pl-30 group-hover:blur-lg group-hover:pb-30 transition-all duration-300 ${stat.bgColor} ${stat.textColor} absolute top-0 right-0`}
                >
                  {" "}
                </div>
                <div className={`absolute top-2 right-2 ${stat.textColor}`}>
                  {stat.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
