"use client";

import { FolderCode, MessageCircleMoreIcon } from "lucide-react";

import ChatRoom from "@/app/(dashboard)/chat";
import { useRightSidebar } from "@/app/_hooks/use-right-sidebar";
import { NavUser } from "@/components/sidebar/nav-user";
import { ProjectSwitch } from "@/components/sidebar/project-switch";
import { Button, useSidebar } from "@/components/ui";
import Logo from "./_components/logo";
export function Header() {
  const { toggleSidebar } = useSidebar();
  const { setContent, toggleRightSidebar, isOpen } = useRightSidebar();

  const openChatSidebar = () => {
    setContent(<ChatRoom />);
    toggleRightSidebar();
  };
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
          <Button
            className="size-8"
            variant="ghost"
            size="icon"
            onClick={openChatSidebar}
          >
            <MessageCircleMoreIcon />
          </Button>
        </div>
      </div>
    </header>
  );
}
