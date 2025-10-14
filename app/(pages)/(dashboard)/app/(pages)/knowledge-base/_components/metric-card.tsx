/**
 * Animated Metric Card Component
 * Displays key metrics with icons and sparkline charts
 */

import { Card, CardContent, CardHeader, CardTitle } from "@components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/app/_lib/utils";

type MetricCardProps = {
  title: string;
  value: string | number;
  description?: string;
  icon?: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  className?: string;
  valueClassName?: string;
};

export function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  trendValue,
  className,
  valueClassName,
}: MetricCardProps) {
  const getTrendColor = () => {
    if (!trend) return "";
    return trend === "up"
      ? "text-green-600 dark:text-green-400"
      : trend === "down"
        ? "text-red-600 dark:text-red-400"
        : "text-muted-foreground";
  };

  const getTrendIcon = () => {
    if (!trend) return null;
    return trend === "up" ? "↑" : trend === "down" ? "↓" : "→";
  };

  return (
    <Card className={cn("transition-all hover:shadow-md", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className={cn("text-2xl font-bold", valueClassName)}>{value}</div>
        {(description || trendValue) && (
          <div className="mt-1 flex items-center gap-2 text-xs">
            {trendValue && (
              <span className={cn("flex items-center font-medium", getTrendColor())}>
                {getTrendIcon()} {trendValue}
              </span>
            )}
            {description && (
              <span className="text-muted-foreground">{description}</span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

