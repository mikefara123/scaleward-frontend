"use client";

import {
  Badge,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@components/ui";
import { cn } from "@lib/utils";
import { useState } from "react";
import type { Package, PackagePeriod } from "../_types";

type PackageBookingDialogProps = {
  package: Package | null;
  billingPeriod: PackagePeriod;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PackageBookingDialog({
  package: pkg,
  billingPeriod,
  open,
  onOpenChange,
}: PackageBookingDialogProps) {
  const [isLoading, setIsLoading] = useState(true);

  if (!pkg) return null;

  // Get the price for the selected billing period
  const selectedPrice = pkg.prices?.find(
    (price) => price.recurring_interval === billingPeriod
  );

  const hasPrice = selectedPrice && selectedPrice.amount;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 flex-wrap">
            <DialogTitle className="text-2xl">
              Contact Support for {pkg.name}
            </DialogTitle>
            <Badge variant="outline" className="capitalize">
              {pkg.package_type}
            </Badge>
          </div>
          <DialogDescription className="text-left">
            Schedule a call with our team to discuss upgrading to the {pkg.name}{" "}
            package
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Package Summary */}
          <div className="rounded-lg border bg-muted/50 p-4 space-y-3">
            <div className="flex items-baseline justify-between gap-4 flex-wrap">
              <div>
                <h3 className="font-semibold text-lg">{pkg.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {pkg.description}
                </p>
              </div>
              {hasPrice && (
                <div className="text-right">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold">
                      {selectedPrice.currency.toUpperCase()}{" "}
                      {selectedPrice.amount}
                    </span>
                    <span className="text-muted-foreground text-sm">
                      / {selectedPrice.recurring_interval.toLowerCase()}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {pkg.features && pkg.features.length > 0 && (
              <div className="pt-2">
                <p className="text-sm font-medium mb-2">Package includes:</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {pkg.features.slice(0, 6).map((feature, index) => (
                    <li key={index} className="text-sm text-muted-foreground">
                      • {feature}
                    </li>
                  ))}
                </ul>
                {pkg.features.length > 6 && (
                  <p className="text-xs text-muted-foreground mt-2">
                    + {pkg.features.length - 6} more features
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Calendly Iframe */}
          <div className="space-y-2">
            <h3 className="font-semibold">Schedule Your Consultation</h3>
            <div className="relative w-full rounded-lg overflow-hidden border bg-background">
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                    <p className="text-sm text-muted-foreground">
                      Loading booking calendar...
                    </p>
                  </div>
                </div>
              )}
              <iframe
                src="https://calendly.com/fereshteh_s/hr_meeting?month=2025-10"
                width="100%"
                height="700"
                frameBorder="0"
                title="Schedule a consultation"
                onLoad={() => setIsLoading(false)}
                className={cn(
                  "transition-opacity duration-300",
                  isLoading ? "opacity-0" : "opacity-100"
                )}
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
