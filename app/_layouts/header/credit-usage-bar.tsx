"use client";

import { useGetPaymentInfo } from "@/app/(pages)/(dashboard)/app/(pages)/billing/_hooks/useGetPaymentInfo";
import { Skeleton } from "@components/ui";
import { cn } from "@lib/utils";

export function CreditUsageBar() {
  const { data, isLoading } = useGetPaymentInfo();
  const available = data?.credit_summary.available || 0;
  const held = data?.credit_summary.held || 0;
  const creditUsage = held + available;
  const total = data?.credit_summary.total || 0;
  const percentage = (creditUsage / total) * 100;

  const getColorClass = () => {
    if ((creditUsage / total) * 100 < 50) return "bg-green-500";
    if ((creditUsage / total) * 100 < 80) return "bg-yellow-500";
    return "bg-red-500";
  };

  const colorClass = getColorClass();

  if (isLoading) {
    return <Skeleton className="h-8 w-32" />;
  }

  return (
    <div className="flex items-center gap-2 max-md:hidden">
      <div className="flex flex-col gap-1 min-w-32">
        <div className="flex items-center gap-2">
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className={cn("h-full transition-all", colorClass)}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
        <span className="text-xs text-muted-foreground max-lg:hidden">
          {creditUsage} / {total} credits
        </span>
      </div>
    </div>
  );
}
