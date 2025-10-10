"use client";

import { useIsMobile } from "@/app/_hooks/use-mobile";
import { routes } from "@constants/routes";
import { usePermissions } from "@lib/permissions";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useGetPaymentInfo } from "../_hooks";

export function NoCreditAlert() {
  const router = useRouter();
  const { data: paymentInfo } = useGetPaymentInfo();
  const { isClient } = usePermissions();
  const creditBalance = paymentInfo?.credit_balance || 0;
  const isMobile = useIsMobile();

  // Store the toast ID in a ref to access it across renders
  const toastIdRef = useRef<string | number | null>(null);

  useEffect(() => {
    // Check if credits are zero or below
    if (isClient && paymentInfo && creditBalance <= 0 && !isMobile) {
      toastIdRef.current = toast.error("Out of credits", {
        duration: Infinity,
        position: "bottom-left",
        className: "!z-100",
        closeButton: true,
        description:
          "You need to purchase more credits to continue using the service",
        dismissible: true,
        action: {
          label: "Purchase now",
          onClick: () => {
            router.push(routes.billing);
          },
        },
      });
    }

    // Cleanup function to dismiss toast when component unmounts
    return () => {
      if (toastIdRef.current) {
        toast.dismiss(toastIdRef.current);
      }
    };
  }, [paymentInfo, creditBalance, isClient, router, isMobile]);

  // This is a "headless" component that doesn't render anything visible
  return null;
}
