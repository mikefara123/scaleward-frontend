"use client";

import { FolderCode, BookOpen } from "lucide-react";

import { ChatSidebarTrigger } from "@/app/_components/chat";
import ChatAiTrigger from "@/app/ai-chat/components/chat-ai-trigger";
import { LogoWithText } from "@components/layout/_components/logo";
import { Button, useSidebar } from "@components/ui";
import { NavUser } from "@layouts/sidebar/nav-user";
import { ProjectSwitch } from "@layouts/sidebar/project-switch";
import { routes } from "@constants/routes";
import Link from "next/link";
type Props = {
  hideProjectSwitch?: boolean;
  hideChatSidebarTrigger?: boolean;
  hideChatAiTrigger?: boolean;
  hideNavUser?: boolean;
  hideLogo?: boolean;
  hideSidebarTrigger?: boolean;
};
export function Header({
  hideProjectSwitch = false,
  hideChatSidebarTrigger = true,
  hideChatAiTrigger = false,
  hideNavUser = false,
  hideLogo = false,
  hideSidebarTrigger = false,
}: Props) {
  const { toggleSidebar } = useSidebar();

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
          <Link href={routes.knowledgeBase}>
            <Button variant="ghost" size="sm" className="gap-2">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Knowledge Base</span>
            </Button>
          </Link>
        </div>
        {!hideLogo && (
          <Link href="/app" className="absolute left-1/2 -translate-x-1/2">
            <LogoWithText />
          </Link>
        )}
        <div className="flex items-center gap-2">
          {!hideNavUser && <NavUser />}
          {!hideChatSidebarTrigger && <ChatSidebarTrigger />}
          {!hideChatAiTrigger && <ChatAiTrigger />}
        </div>
      </div>
    </header>
  );
}
