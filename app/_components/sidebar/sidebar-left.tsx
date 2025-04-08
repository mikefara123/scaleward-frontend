"use client";

import { Bot, Settings2, SquareTerminal } from "lucide-react";
import * as React from "react";

import { NavMain } from "@/components/sidebar/nav-main";
import { NavRecentlyUpdated } from "@/components/sidebar/nav-recently-updates";
import { Sidebar, SidebarContent, SidebarRail } from "@/components/ui/sidebar";

// This is sample data.
const data = {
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

export function SidebarLeft({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      collapsible="icon"
      variant="inset"
      className="top-[var(--header-height)] !h-[calc(100svh-var(--header-height))]"
      {...props}
    >
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavRecentlyUpdated />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
