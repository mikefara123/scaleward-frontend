"use client";

import LoadingScreen from "@/app/_components/loading-screen";
import { Button } from "@/components/ui";
import { routes } from "@/constants/routes";
import { CookieStore } from "@/lib/cookie-store";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import useGoogleCallback from "../_hooks/useGoogleCallback";

export function GoogleCallback() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code");
  const router = useRouter();

  const {
    mutateAsync: googleCallback,
    isSuccess,
    error,
    isPending,
  } = useGoogleCallback();

  useEffect(() => {
    if (code) {
      googleCallback(code);
    }
  }, [code]);

  const handleChangeEmail = () => {
    CookieStore.remove("isNewUser");
    CookieStore.remove("isProfileComplete");
    CookieStore.remove("otp_duration_as_seconds");
    router.push(`${routes.auth.login}`);
  };

  if (!code) {
    return (
      <div className="flex flex-col gap-6 items-center justify-center h-full">
        <p className="text-md text-muted-foreground">
          There was an error signing in, please try again
        </p>
        <Button variant="secondary" onClick={handleChangeEmail}>
          Back to login
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 items-center justify-center h-full">
      {error ? (
        <div className="flex flex-col gap-6 items-center justify-center h-full">
          <p className="text-md text-muted-foreground">
            {error?.response?.data?.result?.error ||
              "There was an error signing in, please try again"}
          </p>
          <Button variant="secondary" onClick={handleChangeEmail}>
            Back to login
          </Button>
        </div>
      ) : isSuccess ? (
        <LoadingScreen text="Redirecting..." />
      ) : (
        <LoadingScreen text="Signing in..." />
      )}
    </div>
  );
}
