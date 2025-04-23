"use client";

import LoadingScreen from "@/components/loading-screen";
import { Suspense } from "react";
import { CheckoutSuccess } from "./_components";

export default function CheckoutPage() {
  return (
    <Suspense fallback={<LoadingScreen wrapperClassName="size-auto" />}>
      <CheckoutSuccess />
    </Suspense>
  );
}
