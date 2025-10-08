"use client";

import { ChevronsUpDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  ScrollArea,
} from "@components/ui";
import { routes } from "@constants/routes";
import { cn } from "@lib/utils";
import { CreateProjectModal } from "@projects/_components";
import { useGetProjects } from "@projects/_hooks";
import { useProjectStore } from "@store/useProjectStore";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export function ProjectSwitch() {
  const { push } = useRouter();
  const pathname = usePathname();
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
        <div className="flex items-center gap-2 bg-primary data-[state=open]:bg-primary data-[state=open]:text-primary-foreground text-primary-foreground py-1 px-2 rounded-lg cursor-pointer">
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
        <ScrollArea className="h-48">
          {projects?.map((project) => (
            <DropdownMenuItem
              key={project.uuid}
              onClick={() => {
                setActiveProject(project);
                if (pathname !== routes.dashboard) push(routes.dashboard);
              }}
              className={cn(
                "gap-2 p-2 cursor-pointer",
                activeProject?.uuid === project.uuid &&
                  "bg-primary text-primary-foreground"
              )}
            >
              {project.name}
            </DropdownMenuItem>
          ))}
        </ScrollArea>

        <CreateProjectModal />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
