"use client";

import {
  BadgeCheck,
  Bell,
  CreditCard,
  DollarSign,
  Github,
  LogOut,
  Ticket,
} from "lucide-react";

import { DarkModeToggle } from "@components/layout/_components/dark-mode-toggle";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  SidebarMenu,
  SidebarMenuItem,
} from "@components/ui";
import { routes } from "@constants/routes";
import { useGetProfile } from "@profile/_hooks";
import { useClearOnboardingMetaData } from "@store/useOnboardingStore";
import { useClearProject } from "@store/useProjectStore";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import NextLink from "next/link";
import { useRouter } from "next/navigation";

const links = [
  {
    label: "Profile",
    icon: BadgeCheck,
    href: routes.profile,
  },
  {
    label: "GitHub",
    icon: Github,
    href: routes.integrations.github,
  },
  {
    label: "Billing",
    icon: CreditCard,
    href: routes.billing,
  },
  {
    label: "Notifications",
    icon: Bell,
    disabled: true,
    href: routes.notifications,
  },
  {
    label: "Pricing",
    icon: DollarSign,
    disabled: true,
    href: routes.pricing,
  },
  {
    label: "Tickets",
    icon: Ticket,
    href: routes.tickets,
  },
];
export function NavUser() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: profileData } = useGetProfile();
  const clearProject = useClearProject();
  const clearOnboardingMetaData = useClearOnboardingMetaData();

  const handleLogout = () => {
    axios
      .post("/api/auth/logout", null, {
        baseURL: "",
      })
      .then(() => {
        queryClient.clear();
        clearProject();
        router.push(routes.auth.login);
        clearOnboardingMetaData();
      });
  };

  const user = profileData?.result;
  const avatarFallback =
    user?.first_name && user?.last_name
      ? `${user?.first_name?.charAt(0)}${user?.last_name?.charAt(0)}`
      : "PR";
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center">
              <Button className="size-8" variant="outline" size="icon">
                <Avatar className="size-8 rounded-lg">
                  {user?.avatar && (
                    <AvatarImage src={user?.avatar} alt={user?.first_name} />
                  )}
                  <AvatarFallback className="rounded-lg bg-transparent">
                    {avatarFallback}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side="bottom"
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  {user?.avatar && (
                    <AvatarImage src={user?.avatar} alt={user?.first_name} />
                  )}
                  <AvatarFallback className="rounded-md bg-transparent">
                    {avatarFallback}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">
                    {user?.first_name}
                  </span>
                  <span className="truncate text-xs">{user?.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {links.map((link) => (
                <NextLink href={link.href} key={link.label}>
                  <DropdownMenuItem
                    className="cursor-pointer"
                    disabled={link.disabled}
                  >
                    <link.icon className="hover:text-accent" />
                    {link.label}
                  </DropdownMenuItem>
                </NextLink>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <div className="px-2 py-2">
              <DarkModeToggle type="preferences" />
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
              <LogOut className="hover:text-accent" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
