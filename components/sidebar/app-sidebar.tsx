"use client";

import { Bot, Settings2, SquareTerminal } from "lucide-react";
import * as React from "react";

import { NavMain } from "@/components/sidebar/nav-main";
import { NavRecentlyUpdated } from "@/components/sidebar/nav-recently-updates";
import { NavUser } from "@/components/sidebar/nav-user";
import { ProjectSwitch } from "@/components/sidebar/project-switch";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

// This is sample data.
const data = {
  user: {
    name: "Seraj",
    email: "seraj@felixin.io",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Project",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Tasks",
          url: "#",
        },
        {
          title: "Board",
          url: "#",
        },
        {
          title: "Backlog",
          url: "#",
        },
      ],
    },
    {
      title: "Ask AI",
      url: "#",
      icon: Bot,
    },

    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "#",
        },
        {
          title: "Team",
          url: "#",
        },
        {
          title: "Billing",
          url: "#",
        },
      ],
    },
  ],
};

function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <ProjectSwitch />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavRecentlyUpdated />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

export default AppSidebar;
