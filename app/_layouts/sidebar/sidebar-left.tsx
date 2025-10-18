"use client";

import { Bot, BookOpen } from "lucide-react";
import * as React from "react";

import { Sidebar, SidebarContent, SidebarRail } from "@components/ui/sidebar";
import { NavMain } from "@layouts/sidebar/nav-main";
import { routes } from "@constants/routes";

// This is sample data.
const data = {
  navMain: [
    {
      title: "Knowledge Base",
      url: routes.knowledgeBase,
      icon: BookOpen,
    },
    // {
    //   title: "Project",
    //   url: "#",
    //   icon: SquareTerminal,
    //   isActive: true,
    //   items: [
    //     {
    //       title: "Tasks",
    //       url: "#",
    //     },
    //   ],
    // },
    {
      title: "Ask AI (Coming Soon)",
      disabled: true,
      url: "#",
      icon: Bot,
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
        <NavMain items={data.navMain} title="" />
        {/* <NavRecentlyUpdated /> */}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
