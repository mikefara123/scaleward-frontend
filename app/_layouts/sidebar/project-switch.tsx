"use client";

import { ChevronsUpDown, Plus } from "lucide-react";

import { cn } from "@/app/_lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@components/ui";
import { useGetProjects } from "@projects/_hooks";
import { useProjectStore } from "@store/useProjectStore";
import { useEffect } from "react";

export function ProjectSwitch() {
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
        <div className="flex items-center gap-2 bg-accent data-[state=open]:bg-primary data-[state=open]:text-white text-white py-1 px-2 rounded-lg cursor-pointer">
          <div className="grid text-left text-sm leading-tight">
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
            className={cn(
              "gap-2 p-2 cursor-pointer",
              activeProject?.uuid === project.uuid &&
                "bg-primary text-accent-foreground"
            )}
          >
            {project.name}
          </DropdownMenuItem>
        ))}
        {projects && projects?.length > 0 && <DropdownMenuSeparator />}
        <DropdownMenuItem className="gap-2 p-2 cursor-pointer">
          <div className="bg-accent hover:bg-accent-foreground text-accent-foreground hover:text-accent-foreground flex size-6 items-center justify-center rounded-full border">
            <Plus className="size-4 hover:text-accent-foreground" />
          </div>
          <div className="font-medium">Create Project</div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
