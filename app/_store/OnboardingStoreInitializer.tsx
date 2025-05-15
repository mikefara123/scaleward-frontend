"use client";

import { routes } from "@constants/routes";
import { CookieStore } from "@lib/cookie-store";
import { useGetOnboardingStatus } from "@onboarding/_hooks/useGetOnboardingStatus";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useOnboardingStore } from "./useOnboardingStore";
/**
 * This component initializes the onboarding store with data from cookies
 * to ensure consistent state between server and client.
 */
export function OnboardingStoreInitializer() {
  const router = useRouter();
  const { data: onboardingStatus } = useGetOnboardingStatus();
  const initialized = useRef(false);

  useEffect(() => {
    if (!onboardingStatus?.result) return;

    if (!onboardingStatus.result.is_onboarding_completed) {
      router.push(routes.onboarding.ai);
    }
  }, [onboardingStatus]);

  if (typeof window !== "undefined" && !initialized.current) {
    initialized.current = true;

    // Get onboarding metadata from cookie
    const cookieMetaData = CookieStore.get("onboarding_meta_data");

    if (cookieMetaData) {
      try {
        // Parse the JSON string from the cookie
        const parsedMetaData = JSON.parse(cookieMetaData);
        // Update the store with the parsed data
        useOnboardingStore.getState().setMetaData(parsedMetaData);
      } catch (error) {
        console.error(
          "Failed to parse onboarding metadata from cookie:",
          error
        );
        // Clear invalid metadata
        CookieStore.remove("onboarding_meta_data");
      }
    }
  }

  return null;
}
