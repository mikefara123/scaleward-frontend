import { CookieStore } from "@lib/cookie-store";
import { Project } from "@projects/_types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

// Define the store state type
type ProjectState = {
  activeProject: Project | null;
  setActiveProject: (project: Project) => void;
  clearProject: () => void;
};

// Create the store with persistence
export const useProjectStore = create<ProjectState>()(
  persist(
    (set) => ({
      activeProject: null,
      setActiveProject: (project: Project) => {
        // Update the store state
        set({ activeProject: project });

        // Also update the cookie
        CookieStore.set("activeProjectUuid", project.uuid);
      },
      clearProject: () => {
        set({ activeProject: null });
        CookieStore.remove("activeProjectUuid");
        //clear the storage of the activeProject
        localStorage.removeItem("project-storage");
      },
    }),
    {
      name: "project-storage", // unique name for localStorage
      storage: createJSONStorage(() => localStorage),
      // Only persist the activeProject
      partialize: (state) => ({ activeProject: state.activeProject }),
    }
  )
);

export const useClearProject = () =>
  useProjectStore((state) => state.clearProject);
