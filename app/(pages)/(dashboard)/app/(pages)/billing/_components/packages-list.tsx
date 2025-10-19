"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@components/ui";
import { AlertCircle } from "lucide-react";
import { useState } from "react";
import { useGetPackages, useGetPaymentInfo } from "../_hooks";
import type { Package, PackagePeriod } from "../_types";
import { PackageBookingDialog } from "./package-booking-dialog";
import { PackageCard, PackageCardSkeleton } from "./package-card";

export function PackagesList() {
  const { data: packages, isLoading, error } = useGetPackages();
  const { data: paymentInfo } = useGetPaymentInfo();
  const [billingPeriod, setBillingPeriod] = useState<PackagePeriod>("MONTH");
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  const currentPackageUuid = paymentInfo?.current_subscription?.package?.uuid;

  const handleSelectPlan = (packageUuid: string) => {
    // Find the selected package
    const pkg = packages?.find((p: Package) => p.uuid === packageUuid);

    if (!pkg) return;

    // If user already has this package, do nothing
    if (packageUuid === currentPackageUuid) return;

    // Open the booking dialog
    setSelectedPackage(pkg);
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold mb-2">Available Packages</h2>
            <p className="text-muted-foreground">
              Choose the perfect plan for your needs
            </p>
          </div>
          <div className="h-10 w-full max-w-md bg-muted rounded-md animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <PackageCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <Card className="border-destructive">
        <CardHeader>
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <CardTitle>Error Loading Packages</CardTitle>
          </div>
          <CardDescription>
            {error instanceof Error
              ? error.message
              : "Unable to load available packages. Please try again later."}
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  // Empty state
  if (!packages || packages.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No Packages Available</CardTitle>
          <CardDescription>
            There are currently no subscription packages available. Please check
            back later or contact support.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  // Get available billing periods from packages
  const availablePeriods = Array.from(
    new Set(
      packages?.flatMap((pkg) =>
        pkg.prices.map((price) => price.recurring_interval)
      ) || []
    )
  ).sort((a, b) => {
    const order: PackagePeriod[] = ["DAY", "WEEK", "MONTH", "YEAR"];
    return order.indexOf(a) - order.indexOf(b);
  });

  // Filter packages to only show those with the selected billing period
  const filteredPackages = packages?.filter((pkg) =>
    pkg.prices.some((price) => price.recurring_interval === billingPeriod)
  );

  return (
    <section className="space-y-6" aria-labelledby="packages-heading">
      <div className="space-y-4">
        <div>
          <h2 id="packages-heading" className="text-2xl font-bold mb-2">
            Available Packages
          </h2>
          <p className="text-muted-foreground">
            Compare plans and choose the one that fits your needs
          </p>
        </div>

        {availablePeriods.length > 1 && (
          <Tabs
            value={billingPeriod}
            onValueChange={(value) => setBillingPeriod(value as PackagePeriod)}
            className="w-full flex justify-center items-center"
          >
            <TabsList className="grid max-w-md grid-cols-3">
              {availablePeriods.includes("DAY") && (
                <TabsTrigger value="DAY">Daily</TabsTrigger>
              )}
              {/* {availablePeriods.includes("WEEK") && (
                <TabsTrigger value="WEEK">Weekly</TabsTrigger>
              )} */}
              {availablePeriods.includes("MONTH") && (
                <TabsTrigger value="MONTH">Monthly</TabsTrigger>
              )}
              {availablePeriods.includes("YEAR") && (
                <TabsTrigger value="YEAR">Yearly</TabsTrigger>
              )}
            </TabsList>
          </Tabs>
        )}
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        role="list"
      >
        {filteredPackages?.map((pkg) => (
          <div key={pkg.uuid} role="listitem">
            <PackageCard
              package={pkg}
              billingPeriod={billingPeriod}
              isCurrentPlan={pkg.uuid === currentPackageUuid}
              onSelectPlan={handleSelectPlan}
            />
          </div>
        ))}
      </div>

      {/* Booking Dialog */}
      <PackageBookingDialog
        package={selectedPackage}
        billingPeriod={billingPeriod}
        open={!!selectedPackage}
        onOpenChange={(open) => !open && setSelectedPackage(null)}
      />
    </section>
  );
}
