"use client";

import LoadingScreen from "@/components/loading-screen";
import { Suspense } from "react";
import CheckoutSuccess from "./components/checkout-success";

export default function CheckoutPage() {
  return (
    <Suspense fallback={<LoadingScreen wrapperClassName="size-auto" />}>
      <CheckoutSuccess />
    </Suspense>
  );
}
