"use client";

import { Card, CardDescription, CardHeader, CardTitle } from "@components/ui";
import { routes } from "@constants/routes";
import { AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useGetPackages, useGetPaymentInfo } from "../_hooks";
import type { Package } from "../_types";
import { PackageCard, PackageCardSkeleton } from "./package-card";

export function PackagesList() {
  const router = useRouter();
  const { data: packages, isLoading, error } = useGetPackages();
  const { data: paymentInfo } = useGetPaymentInfo();

  const currentPackageUuid = paymentInfo?.current_subscription?.package?.uuid;

  const handleSelectPlan = (packageUuid: string) => {
    // Find the selected package
    const selectedPackage = packages?.find(
      (pkg: Package) => pkg.uuid === packageUuid
    );

    if (!selectedPackage) return;

    // If user already has this package, do nothing
    if (packageUuid === currentPackageUuid) return;

    // Navigate to Stripe checkout with the package
    // In a real implementation, this would create a checkout session
    // For now, navigate to packages page for checkout
    router.push(`${routes.landing.packages}?package=${packageUuid}`);
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold mb-2">Available Packages</h2>
          <p className="text-muted-foreground">
            Choose the perfect plan for your needs
          </p>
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

  return (
    <section className="space-y-4" aria-labelledby="packages-heading">
      <div>
        <h2 id="packages-heading" className="text-2xl font-bold mb-2">
          Available Packages
        </h2>
        <p className="text-muted-foreground">
          Compare plans and choose the one that fits your needs
        </p>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        role="list"
      >
        {packages.map((pkg) => (
          <div key={pkg.uuid} role="listitem">
            <PackageCard
              package={pkg}
              isCurrentPlan={pkg.uuid === currentPackageUuid}
              onSelectPlan={handleSelectPlan}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
