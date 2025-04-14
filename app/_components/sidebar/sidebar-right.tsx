"use client";

import * as React from "react";

import ChatRoom from "@/app/(dashboard)/chat";
import { useIsMobile } from "@/app/_hooks/use-mobile";
import { useRightSidebar } from "@/app/_hooks/use-right-sidebar";
import { Sidebar, SidebarRail } from "@/components/ui/sidebar";

// This is sample data.
const data = {
  calendars: [
    {
      name: "My Calendars",
      items: ["Personal", "Work", "Family"],
    },
    {
      name: "Favorites",
      items: ["Holidays", "Birthdays"],
    },
    {
      name: "Other",
      items: ["Travel", "Reminders", "Deadlines"],
    },
  ],
};
// sample children
{
  /* 
  <SidebarHeader className="h-16 border-b border-sidebar-border">
        <NavUser />
      </SidebarHeader>
  <SidebarContent>{children}</SidebarContent>
      <SidebarFooter>
        <SidebarSeparator className="mx-0" />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Plus />
              <span>Action</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter> */
}

export function SidebarRight({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const isMobile = useIsMobile();
  const { isOpen, children, toggleRightSidebar } = useRightSidebar();

  return (
    <Sidebar
      collapsible="offcanvas"
      variant="inset"
      side="right"
      width="500px"
      widthMobile="100%"
      sidebarState={isOpen ? "expanded" : "collapsed"}
      className="top-[var(--header-height)] !h-[calc(100svh-var(--header-height))]"
      {...props}
    >
      {children || <ChatRoom />}
      <SidebarRail onClick={toggleRightSidebar} className="cursor-e-resize" />
    </Sidebar>
  );
}
