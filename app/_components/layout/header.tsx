"use client";

import { FolderCode, MessageCircleMoreIcon } from "lucide-react";

import ChatRoom from "@/app/(dashboard)/chat";
import { useRightSidebar } from "@/app/_hooks/use-right-sidebar";
import { NavUser } from "@/components/sidebar/nav-user";
import { ProjectSwitch } from "@/components/sidebar/project-switch";
import { Button, useSidebar } from "@/components/ui";

export function Header() {
  const { toggleSidebar } = useSidebar();
  const { isOpen, setContent, closeRightSidebar } = useRightSidebar();

  const openChatSidebar = () => {
    setContent(<ChatRoom />);
    if (isOpen) {
      closeRightSidebar();
    }
  };
  return (
    <header className="flex sticky top-0 z-50 w-full items-center border-b bg-background">
      <div className="flex h-[var(--header-height)] w-full items-center justify-between gap-2 px-4">
        <div className="flex items-center gap-2">
          <Button
            className="h-8 w-8"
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
          <Button
            className="h-8 w-8"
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
