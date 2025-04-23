import LoadingScreen from "@/components/loading-screen";
import { Suspense } from "react";
import { VerifyOtpForm } from "./_components";

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<LoadingScreen wrapperClassName="size-auto" />}>
      <VerifyOtpForm />
    </Suspense>
  );
}
