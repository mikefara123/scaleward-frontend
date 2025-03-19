"use client";

import { ChevronsUpDown, FolderCode, Plus } from "lucide-react";

import useGetProjects from "@/app/(dashboard)/projects/hooks/useGetProjects";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui";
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
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-primary data-[state=open]:text-primary-foreground bg-accent cursor-pointer"
            >
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground data-[state=open]:text-accent-foreground">
                <FolderCode className="size-4" />
              </div>

              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">
                  {activeProject?.name ?? "Create Project"}
                </span>
                {activeProject?.status && (
                  <span className="truncate text-xs">
                    {activeProject.status}
                  </span>
                )}
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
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
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
