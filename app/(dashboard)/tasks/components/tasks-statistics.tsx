"use client";

import type React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useProjectStore } from "@/store/useProjectStore";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { taskStatuses } from "../constants";
import useGetTaskStatistics from "../hooks/useGetTaskStatistics";
import { TaskStatus } from "../types";
export default function TaskStatistics() {
  const { activeProject } = useProjectStore();

  const { data: taskStatsData, isPending } = useGetTaskStatistics({
    project__uuid: activeProject?.uuid || "",
  });
  // Using the exact numbers provided

  const statusIcons: Record<TaskStatus, React.ReactNode> = {
    toDo: <FileText />,
    pending: <Clock />,
    inProgress: <RotateCcw />,
    inReview: <AlertCircle />,
    completed: <CheckCircle2 />,
    clientPending: <Clock />,
    cancelled: <XCircle />,
  };

  const taskStats = taskStatuses.map((stat) => ({
    ...stat,
    count: taskStatsData?.result?.[stat.value] || 0,
    icon: statusIcons[stat.value],
  }));

  const sortedTaskStats = taskStats.sort((a, b) => {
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

  // add hover style to the card. when user hover on the card the blur effect will be applied
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Task Statistics</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {sortedTaskStats.map((stat) => (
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
                {/* make the icon absolute came from top */}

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
