"use client";

import useGetProjects from "@/app/(dashboard)/projects/hooks/useGetProjects";
import { CookieStore } from "@/lib/cookie-store";
import { useEffect } from "react";
import { useProjectStore } from "./useProjectStore";

export function ProjectStoreInitializer() {
  const { data, isSuccess } = useGetProjects();
  const { activeProject, setActiveProject } = useProjectStore();

  useEffect(() => {
    // Only run this effect when projects data is successfully loaded
    if (isSuccess && data?.result && data.result.length > 0) {
      const projects = data.result;

      // Check if there's a stored project UUID in the cookie
      const storedProjectUuid = CookieStore.get("activeProjectUuid");

      if (storedProjectUuid) {
        // Try to find the stored project in the projects list
        const storedProject = projects.find(
          (p) => p.uuid === storedProjectUuid
        );

        if (storedProject) {
          // If found, set it as the active project
          setActiveProject(storedProject);
          return;
        }
      }

      // If no stored project or stored project not found, use the first project
      if (!activeProject) {
        setActiveProject(projects[0]);
      }
    }
  }, [data, isSuccess, activeProject, setActiveProject]);

  // This is a utility component that doesn't render anything
  return null;
}
