"use client";

import { Code } from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  useSidebar,
} from "@components/ui";
import { useGetRequests } from "@requests/_hooks";
import { routes } from "@constants/routes";
import { useProjectStore } from "@store/useProjectStore";
import Link from "next/link";

export function NavRecentlyUpdated() {
  const { isMobile } = useSidebar();
  const { activeProject } = useProjectStore();
  const { data: requests } = useGetRequests({
    ordering: "-updated_at",
    offset: 0,
    limit: 3,
    project__uuid: activeProject?.uuid,
  });

  const recentlyUpdated =
    requests?.result.results.map((request) => ({
      name: request.title,
      description: request.description,
      url: routes.requests(request.uuid),
      icon: Code,
    })) || [];

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>Recently Updated</SidebarGroupLabel>
      <SidebarMenu>
        {recentlyUpdated.map((item) => (
          <SidebarMenuItem key={item.name}>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </TooltipTrigger>
                <TooltipContent side={isMobile ? "bottom" : "right"}>
                  <p>{item.description}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
