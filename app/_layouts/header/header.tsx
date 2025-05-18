"use client";

import { FolderCode } from "lucide-react";

import { ChatSidebarTrigger } from "@/app/_components/chat";
import Logo from "@components/layout/_components/logo";
import { Button, useSidebar } from "@components/ui";
import { NavUser } from "@layouts/sidebar/nav-user";
import { ProjectSwitch } from "@layouts/sidebar/project-switch";

export function Header() {
  const { toggleSidebar } = useSidebar();

  return (
    <header className="flex sticky top-0 z-52 w-full items-center border-b bg-background pointer-events-auto">
      <div className="flex h-[var(--header-height)] w-full items-center justify-between gap-2 px-4 relative">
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
        <Logo className="absolute left-1/2 -translate-x-1/2" />
        <div className="flex items-center gap-2">
          <NavUser />
          {/* <ChatSidebarTrigger /> */}
        </div>
      </div>
    </header>
  );
}
