"use client";

import { useGetPaymentInfo } from "../_hooks";
import { Button } from "@components/ui";
import { Settings } from "lucide-react";

export function BillingManagement() {
  const { data: paymentInfo } = useGetPaymentInfo();

  return (
    <Button
      onClick={() =>
        window.open(paymentInfo?.stripe_customer_portal_url, "_blank")
      }
    >
      <Settings className="size-4 mr-2" />
      Billing Management
    </Button>
  );
}
