"use client";

import { routes } from "@constants/routes";
import { CookieStore } from "@lib/cookie-store";
import { usePermissions } from "@lib/permissions";
import { useGetOnboardingStatus } from "@onboarding/_hooks/useGetOnboardingStatus";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import { useSetOnboardingMetaData } from "./useOnboardingStore";

// Move constants outside component to prevent recreation on every render
const ONBOARDING_ROUTES = [
  routes.onboarding.ai,
  routes.onboarding.sourceCode,
  routes.onboarding.paymentMethod,
] as const;

/**
 * This component initializes the onboarding store with data from cookies
 * to ensure consistent state between server and client.
 */
export function OnboardingStoreInitializer() {
  const router = useRouter();
  const pathname = usePathname();
  const { isProjectManager } = usePermissions();
  const { data: onboardingStatus } = useGetOnboardingStatus();
  const setMetaData = useSetOnboardingMetaData();
  const initialized = useRef(false);

  // Memoize the route check to prevent unnecessary computations
  const isOnOnboardingRoute = useMemo(
    () => ONBOARDING_ROUTES.includes(pathname),
    [pathname]
  );

  // Initialize store from cookie only once on client
  useEffect(() => {
    if (typeof window === "undefined" || initialized.current) return;

    initialized.current = true;

    const cookieMetaData = CookieStore.get("onboarding_meta_data");
    if (!cookieMetaData) return;

    try {
      const parsedMetaData = JSON.parse(cookieMetaData);
      setMetaData(parsedMetaData);
    } catch (error) {
      console.error("Failed to parse onboarding metadata from cookie:", error);
      CookieStore.remove("onboarding_meta_data");
    }
  }, [setMetaData]);

  // Handle navigation logic separately from cookie initialization
  useEffect(() => {
    if (!onboardingStatus?.result) return;

    const { is_onboarding_complete } = onboardingStatus.result;

    // If user is on onboarding route but onboarding is complete, redirect to dashboard
    if (isOnOnboardingRoute && (isProjectManager || is_onboarding_complete)) {
      router.push(routes.dashboard);
      return;
    }

    // If onboarding is not complete and user is not on onboarding route, redirect to onboarding
    // BUT only if they're not a ProjectManager
    if (!is_onboarding_complete && !isOnOnboardingRoute && !isProjectManager) {
      router.push(routes.onboarding.ai);
      return;
    }
  }, [onboardingStatus, router, isOnOnboardingRoute, isProjectManager]);

  return null;
}
