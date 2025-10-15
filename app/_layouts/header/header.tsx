"use client";

import { FolderCode } from "lucide-react";

import { ChatSidebarTrigger } from "@/app/_components/chat";
import ChatAiTrigger from "@/app/ai-chat/components/chat-ai-trigger";
import { Button, useSidebar } from "@components/ui";
import { NavUser } from "@layouts/sidebar/nav-user";
import { ProjectSwitch } from "@layouts/sidebar/project-switch";
import { DashboardHeader } from "./dashboard-header";

type Props = {
  hideProjectSwitch?: boolean;
  hideChatSidebarTrigger?: boolean;
  hideChatAiTrigger?: boolean;
  hideNavUser?: boolean;
  hideLogo?: boolean;
  hideSidebarTrigger?: boolean;
  // New props for DashboardHeader
  useNewHeader?: boolean;
};

export function Header({
  hideProjectSwitch = false,
  hideChatSidebarTrigger = true,
  hideChatAiTrigger = false,
  hideNavUser = false,
  hideLogo = false,
  hideSidebarTrigger = false,
  useNewHeader = true, // Default to new header
}: Props) {
  const { toggleSidebar } = useSidebar();

  // Use new DashboardHeader by default
  if (useNewHeader && hideSidebarTrigger) {
    return (
      <DashboardHeader
        hideProjectChip={hideProjectSwitch}
        hideProfile={hideNavUser}
        hideLogo={hideLogo}
      />
    );
  }

  // Legacy header for backward compatibility (e.g., onboarding or chat pages)
  return (
    <header className="flex sticky top-0 z-52 w-full items-center border-b bg-background pointer-events-auto">
      <div className="flex h-[var(--header-height)] w-full items-center justify-between gap-2 px-4 relative">
        <div className="flex items-center gap-2">
          {!hideSidebarTrigger && (
            <Button
              className="size-8"
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
            >
              <FolderCode />
            </Button>
          )}
          {!hideProjectSwitch && <ProjectSwitch />}
        </div>
        <div className="flex items-center gap-2">
          {!hideNavUser && <NavUser />}
          {!hideChatSidebarTrigger && <ChatSidebarTrigger />}
          {!hideChatAiTrigger && <ChatAiTrigger />}
        </div>
      </div>
    </header>
  );
}
