"use client";

import { routes } from "@constants/routes";
import { CookieStore } from "@lib/cookie-store";
import { usePermissions } from "@lib/permissions";
import { useGetOnboardingStatus } from "@onboarding/_hooks/useGetOnboardingStatus";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useOnboardingStore } from "./useOnboardingStore";
/**
 * This component initializes the onboarding store with data from cookies
 * to ensure consistent state between server and client.
 */
export function OnboardingStoreInitializer() {
  const router = useRouter();
  const { isProjectManager } = usePermissions();
  const { data: onboardingStatus } = useGetOnboardingStatus();
  const initialized = useRef(false);
  const pathname = usePathname();
  const onboardingRoutes = [
    routes.onboarding.ai,
    routes.onboarding.sourceCode,
    routes.onboarding.paymentMethod,
  ];

  useEffect(() => {
    if (!onboardingStatus?.result) return;

    const { is_onboarding_complete, onboarding_steps } =
      onboardingStatus.result;

    // If user is on onboarding route but onboarding is complete, redirect to dashboard
    if (
      onboardingRoutes.includes(pathname) &&
      (isProjectManager || is_onboarding_complete)
    ) {
      router.push(routes.dashboard);
      return;
    }

    // If onboarding is not complete, handle redirects based on current step
    if (!is_onboarding_complete) {
      const { has_project, is_payment_method_added, is_source_code_added } =
        onboarding_steps;

      if (!onboardingRoutes.includes(pathname)) {
        router.push(routes.onboarding.ai);
        return;
      }

      // if (has_project && !is_source_code_added) {
      //   router.push(routes.onboarding.sourceCode);
      //   return;
      // }

      // if (has_project && is_source_code_added && !is_payment_method_added) {
      //   router.push(routes.onboarding.paymentMethod);
      //   return;
      // }

      // if (has_project && is_source_code_added && is_payment_method_added) {
      //   router.push(routes.dashboard);
      //   return;
      // }
    }
  }, [onboardingStatus, router, pathname, onboardingRoutes, isProjectManager]);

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
