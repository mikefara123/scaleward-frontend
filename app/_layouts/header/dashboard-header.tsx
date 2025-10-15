"use client";

import ChatAiTrigger from "@/app/ai-chat/components/chat-ai-trigger";
import { LogoWithText } from "@components/layout/_components/logo";
import { routes } from "@constants/routes";
import Link from "next/link";
import { useState } from "react";
import { CreditUsageBar } from "./credit-usage-bar";
import { NotificationsDropdown } from "./notifications-dropdown";
import { ProfileDropdown } from "./profile-dropdown";
import { ProjectNameChip } from "./project-name-chip";
import { SettingsDropdown } from "./settings-dropdown";

type DashboardHeaderProps = {
  hideProjectChip?: boolean;
  hideCreditBar?: boolean;
  hideNotifications?: boolean;
  hideSettings?: boolean;
  hideProfile?: boolean;
  hideLogo?: boolean;
  hideChatAi?: boolean;
};

export function DashboardHeader({
  hideProjectChip = false,
  hideCreditBar = false,
  hideNotifications = false,
  hideSettings = false,
  hideProfile = false,
  hideLogo = false,
  hideChatAi = false,
}: DashboardHeaderProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleNotificationsOpenChange = (open: boolean) => {
    setNotificationsOpen(open);
    if (open) {
      setSettingsOpen(false);
      setProfileOpen(false);
    }
  };

  const handleSettingsOpenChange = (open: boolean) => {
    setSettingsOpen(open);
    if (open) {
      setNotificationsOpen(false);
      setProfileOpen(false);
    }
  };

  const handleProfileOpenChange = (open: boolean) => {
    setProfileOpen(open);
    if (open) {
      setNotificationsOpen(false);
      setSettingsOpen(false);
    }
  };
  return (
    <header className="flex sticky top-0 z-52 w-full items-center border-b bg-background pointer-events-auto">
      <div className="flex h-[var(--header-height)] w-full items-center justify-between gap-4 px-4 relative">
        {/* Left Section - Project Chip, Settings */}
        <div className="flex items-center gap-3 flex-1">
          {!hideProjectChip && <ProjectNameChip />}
          {!hideSettings && (
            <SettingsDropdown
              open={settingsOpen}
              onOpenChange={handleSettingsOpenChange}
            />
          )}
        </div>

        {/* Center Section - Logo */}
        {!hideLogo && (
          <Link
            href={routes.dashboard}
            className="absolute left-1/2 -translate-x-1/2"
          >
            <LogoWithText />
          </Link>
        )}

        {/* Right Section - Credit Bar, Notifications, AI Chat, Profile */}
        <div className="flex items-center gap-2 flex-1 justify-end">
          {!hideCreditBar && <CreditUsageBar />}
          {!hideNotifications && (
            <NotificationsDropdown
              open={notificationsOpen}
              onOpenChange={handleNotificationsOpenChange}
            />
          )}
          {!hideChatAi && <ChatAiTrigger />}
          {!hideProfile && (
            <ProfileDropdown
              open={profileOpen}
              onOpenChange={handleProfileOpenChange}
            />
          )}
        </div>
      </div>
    </header>
  );
}
