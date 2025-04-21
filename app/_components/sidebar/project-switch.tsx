"use client";

import { ChevronsUpDown, Plus } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  useSidebar,
} from "@/components/ui";
import useGetProjects from "@/dashboard/projects/hooks/useGetProjects";
import { useProjectStore } from "@/store/useProjectStore";
import { useEffect } from "react";

export function ProjectSwitch() {
  const { isMobile } = useSidebar();
  const { activeProject, setActiveProject } = useProjectStore();

  const { data } = useGetProjects();
  const projects = data?.result;

  // If no active project is set but projects are loaded, this is a fallback
  useEffect(() => {
    if (!activeProject && projects && projects.length > 0) {
      setActiveProject(projects[0]);
    }
  }, [projects, activeProject, setActiveProject]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center gap-2 bg-accent data-[state=open]:bg-accent-foreground data-[state=open]:text-white py-1 px-2 rounded-lg cursor-pointer">
          <div
            className="grid text-left text-sm leading-tight"
            data-testid="project-switch-trigger"
          >
            <span className="truncate font-medium">
              {activeProject?.name ?? "Create Project"}
            </span>
            {activeProject?.status && (
              <span className="truncate text-xs">{activeProject.status}</span>
            )}
          </div>
          <ChevronsUpDown className="size-4" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
        align="start"
        side="bottom"
        sideOffset={4}
      >
        {projects && projects?.length > 0 && (
          <DropdownMenuLabel className="text-muted-foreground text-xs">
            Projects
          </DropdownMenuLabel>
        )}
        {projects?.map((project) => (
          <DropdownMenuItem
            key={project.uuid}
            onClick={() => setActiveProject(project)}
            className={`gap-2 p-2 cursor-pointer ${
              activeProject?.uuid === project.uuid ? "bg-accent" : ""
            }`}
          >
            {project.name}
          </DropdownMenuItem>
        ))}
        {projects && projects?.length > 0 && <DropdownMenuSeparator />}
        <DropdownMenuItem className="gap-2 p-2">
          <div className="bg-background flex size-6 items-center justify-center rounded-md border">
            <Plus className="size-4" />
          </div>
          <div className="text-muted-foreground font-medium">
            Create Project
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
