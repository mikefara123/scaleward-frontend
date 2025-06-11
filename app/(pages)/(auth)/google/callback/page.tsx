import LoadingScreen from "@components/loading-screen";
import { Metadata } from "next";
import { Suspense } from "react";
import { GoogleCallback } from "./_components/google-callback";

export const metadata: Metadata = {
  title: "Authentication | Scaleward",
  description: "Completing your Google authentication to access Scaleward.",
  robots: "noindex, nofollow", // Prevent indexing of callback pages
};

export default function GoogleCallbackPage() {
  return (
    <Suspense fallback={<LoadingScreen wrapperClassName="size-auto" />}>
      <GoogleCallback />
    </Suspense>
  );
}
