"use client";

import { FolderCode } from "lucide-react";

import { ChatSidebarTrigger } from "@/components/chat";
import { NavUser } from "@/components/sidebar/nav-user";
import { ProjectSwitch } from "@/components/sidebar/project-switch";
import { Button, useSidebar } from "@/components/ui";

export function Header() {
  const { toggleSidebar } = useSidebar();

  return (
    <header className="flex sticky top-0 z-52 w-full items-center border-b bg-background pointer-events-auto">
      <div className="flex h-[var(--header-height)] w-full items-center justify-between gap-2 px-4">
        <div className="flex items-center gap-2">
          <Button
            className="size-8"
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
          >
            <FolderCode />
          </Button>
          <ProjectSwitch />
        </div>
        <div className="flex items-center gap-2">
          <NavUser />
          <ChatSidebarTrigger />
        </div>
      </div>
    </header>
  );
}
