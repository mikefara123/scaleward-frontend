import { CookieStore } from "@lib/cookie-store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

// Define the store state type
type OnboardingState = {
  metaData: Record<string, any> | null;
  setMetaData: (metadata: Record<string, any>) => void;
  clearMetaData: () => void;
};

// Create the store with persistence
export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      metaData: null,
      setMetaData: (metadata: Record<string, any>) => {
        // Update the store state
        set({ metaData: metadata });

        // Also update the cookie for consistency with storeOnboardingMetaData function
        CookieStore.set("onboarding_meta_data", JSON.stringify(metadata));
      },
      clearMetaData: () => {
        set({ metaData: null });
        CookieStore.remove("onboarding_meta_data");
      },
    }),
    {
      name: "onboarding-storage", // unique name for localStorage
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ metaData: state.metaData }),
    }
  )
);

// Convenience hooks for accessing store actions
export const useSetOnboardingMetaData = () =>
  useOnboardingStore((state) => state.setMetaData);

export const useClearOnboardingMetaData = () =>
  useOnboardingStore((state) => state.clearMetaData);
