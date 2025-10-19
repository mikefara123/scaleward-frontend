"use client";

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Skeleton,
} from "@components/ui";
import { cn } from "@lib/utils";
import { Check } from "lucide-react";
import type { Package, PackagePeriod } from "../_types";

type PackageCardProps = {
  package: Package;
  billingPeriod?: PackagePeriod;
  isCurrentPlan?: boolean;
  onSelectPlan?: (packageUuid: string) => void;
  isLoading?: boolean;
};

export function PackageCard({
  package: pkg,
  billingPeriod = "MONTH",
  isCurrentPlan = false,
  onSelectPlan,
  isLoading = false,
}: PackageCardProps) {
  if (isLoading) {
    return <PackageCardSkeleton />;
  }

  // Get the price for the selected billing period, fallback to first price
  const primaryPrice =
    pkg.prices?.find((price) => price.recurring_interval === billingPeriod) ||
    pkg.prices?.[0];
  const hasPrice = primaryPrice && primaryPrice.amount;

  // Get package type for styling
  const isPopular =
    pkg.package_type === "gold" || pkg.package_type === "diamond";

  return (
    <Card
      className={cn(
        "flex flex-col h-full transition-all duration-200",
        isPopular && !isCurrentPlan && "border-primary shadow-lg",
        isCurrentPlan && "border-green-500 shadow-md"
      )}
      role="article"
      aria-label={`${pkg.name} package`}
    >
      <CardHeader className="pb-4">
        {isPopular && !isCurrentPlan && (
          <div className="text-xs font-semibold text-primary mb-2 uppercase">
            Popular
          </div>
        )}

        {isCurrentPlan && (
          <Badge variant="default" className="w-fit mb-2 bg-green-600">
            Current Plan
          </Badge>
        )}

        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-2xl">{pkg.name}</CardTitle>
            <CardDescription className="mt-1">
              {pkg.description}
            </CardDescription>
          </div>
          <Badge variant="outline" className="capitalize shrink-0">
            {pkg.package_type}
          </Badge>
        </div>

        {hasPrice && (
          <div className="mt-4">
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold">
                {primaryPrice.currency.toUpperCase()} {primaryPrice.amount}
              </span>
              <span className="text-muted-foreground">
                / {primaryPrice.recurring_interval}
              </span>
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent className="flex-1 pt-0">
        {pkg.features && pkg.features.length > 0 && (
          <ul className="space-y-3">
            {pkg.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>

      <CardFooter>
        <Button
          className="w-full"
          variant={
            isCurrentPlan ? "outline" : isPopular ? "default" : "outline"
          }
          disabled={isCurrentPlan}
          onClick={() => onSelectPlan?.(pkg.uuid)}
          aria-label={
            isCurrentPlan
              ? `You are currently on the ${pkg.name} plan`
              : `Contact Support to upgrade to ${pkg.name} plan`
          }
        >
          {isCurrentPlan ? "Your Current Plan" : "Contact Support"}
        </Button>
      </CardFooter>
    </Card>
  );
}

export function PackageCardSkeleton() {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="pb-4">
        <Skeleton className="h-4 w-24 mb-2" />
        <Skeleton className="h-8 w-40 mb-2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-10 w-32 mt-4" />
      </CardHeader>
      <CardContent className="flex-1 pt-0">
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-start gap-2">
              <Skeleton className="w-5 h-5 rounded-full shrink-0" />
              <Skeleton className="h-4 flex-1" />
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Skeleton className="h-10 w-full" />
      </CardFooter>
    </Card>
  );
}
