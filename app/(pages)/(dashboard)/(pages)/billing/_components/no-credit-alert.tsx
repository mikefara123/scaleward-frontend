"use client";

import { Button } from "@components/ui";
import { routes } from "@constants/routes";
import { usePermissions } from "@lib/permissions";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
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

  // Store the toast ID in a ref to access it across renders
  const toastIdRef = useRef<string | number | null>(null);

  useEffect(() => {
    // Dismiss any existing toast when navigating to onboarding pages
    if (onboardingRoutes.includes(pathname)) {
      if (toastIdRef.current) {
        toast.dismiss(toastIdRef.current);
        toastIdRef.current = null;
      }
      return;
    }

    // Check if credits are zero or below
    if (isClient && paymentInfo && creditBalance <= 0) {
      toastIdRef.current = toast.warning(
        <div className="flex flex-col gap-2">
          <span className="font-semibold">Out of credits</span>

          <p className="text-sm">
            You need to purchase more credits to continue using the service
          </p>

          <Button
            size="sm"
            className="mt-1"
            onClick={() => {
              toast.dismiss(toastIdRef.current!);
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

    // Cleanup function to dismiss toast when component unmounts
    return () => {
      if (toastIdRef.current) {
        toast.dismiss(toastIdRef.current);
      }
    };
  }, [paymentInfo, creditBalance, isClient, router, pathname]);

  // This is a "headless" component that doesn't render anything visible
  return null;
}
