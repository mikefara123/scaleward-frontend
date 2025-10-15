"use client";

import * as React from "react";

import { Sidebar, SidebarRail } from "@components/ui/sidebar";
import { useRightSidebar } from "@hooks/use-right-sidebar";
import { ChatAiContainer } from "../../ai-chat/components/chat-ai-container";

export function SidebarRight({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const { isOpen, children, toggleRightSidebar } = useRightSidebar();

  return (
    <Sidebar
      collapsible="offcanvas"
      variant="inset"
      side="right"
      width="500px"
      widthMobile="100%"
      sidebarState={isOpen ? "expanded" : "collapsed"}
      className="top-[var(--header-height)] !h-[calc(100svh-var(--header-height))] border-l"
      {...props}
    >
      {children || <ChatAiContainer />}
      <SidebarRail onClick={toggleRightSidebar} className="cursor-e-resize" />
    </Sidebar>
  );
}
