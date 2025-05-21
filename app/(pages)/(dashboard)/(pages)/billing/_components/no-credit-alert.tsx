"use client";

import { Button } from "@components/ui";
import { routes } from "@constants/routes";
import { usePermissions } from "@lib/permissions";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { useGetPaymentInfo } from "../_hooks";

export function NoCreditAlert() {
  const router = useRouter();
  const { data: paymentInfo } = useGetPaymentInfo();
  const { isClient } = usePermissions();
  const creditBalance = paymentInfo?.credit_balance || 0;

  const pathname = usePathname();
  const onboardingRoutes = [
    routes.onboarding.ai,
    routes.onboarding.sourceCode,
    routes.onboarding.paymentMethod,
  ];

  useEffect(() => {
    if (onboardingRoutes.includes(pathname)) {
      return;
    }
  }, [pathname]);

  useEffect(() => {
    // Check if credits are zero or below
    if (isClient && paymentInfo && creditBalance <= 0) {
      const toastId = toast.warning(
        <div className="flex flex-col gap-2">
          <span className="font-semibold">Out of credits</span>

          <p className="text-sm">
            You need to purchase more credits to continue using the service
          </p>

          <Button
            size="sm"
            className="mt-1"
            onClick={() => {
              toast.dismiss(toastId);
              router.push(routes.billing);
            }}
          >
            Purchase now
          </Button>
        </div>,
        {
          duration: Infinity,
          position: "bottom-center",
          className: "border-warning",
          dismissible: false,
        }
      );
    }
  }, [paymentInfo, creditBalance, isClient, router]);

  // This is a "headless" component that doesn't render anything visible
  return null;
}
