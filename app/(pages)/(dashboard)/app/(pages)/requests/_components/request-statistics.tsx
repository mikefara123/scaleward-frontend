"use client";

import { Card, CardContent, Skeleton } from "@components/ui";
import { statuses } from "@constants/task-and-request";
import { useRequestStatistics } from "@requests/_hooks";
import { Status } from "@types";

export function RequestStatistics() {
  const { data: requestStatsData, isPending } = useRequestStatistics();

  const statusValues = Object.keys(statuses) as Status[];

  const requestStats = statusValues.map((statusKey) => ({
    value: statusKey,
    label: statuses[statusKey].label,
    bgColor: statuses[statusKey].bgColor,
    textColor: statuses[statusKey].textColor,
    count: requestStatsData?.result?.[statusKey] || 0,
    icon: statuses[statusKey].icon,
  }));

  const sortedRequestStats = requestStats.sort((a, b) => {
    const order = [
      "draft",
      "toDo",
      "inProgress",
      "pending",
      "inReview",
      "completed",
      "cancelled",
    ];
    return order.indexOf(a.value) - order.indexOf(b.value);
  });

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Request Statistics</h2>
      <div className="grid grid-cols-1 @xs:grid-cols-3 @sm:grid-cols-4 @md:grid-cols-5 @lg:grid-cols-7 gap-4">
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

                <div className="absolute top-2 right-2">{stat.icon}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
