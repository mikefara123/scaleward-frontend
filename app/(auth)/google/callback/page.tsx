import LoadingScreen from "@/components/loading-screen";
import { Suspense } from "react";
import { GoogleCallback } from "./_components/google-callback";

export default function GoogleCallbackPage() {
  return (
    <Suspense fallback={<LoadingScreen wrapperClassName="size-auto" />}>
      <GoogleCallback />
    </Suspense>
  );
}
