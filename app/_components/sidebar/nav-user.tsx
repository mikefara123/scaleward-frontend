"use client";

import {
  BadgeCheck,
  Bell,
  CreditCard,
  DollarSign,
  LogOut,
  Ticket,
} from "lucide-react";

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
} from "@/components/ui";
import { routes } from "@/constants/routes";
import useGetProfile from "@/dashboard/profile/hooks/useGetProfile";
import { useClearProject } from "@/store/useProjectStore";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { DarkModeToggle } from "../layout/_components/dark-mode-toggle";
const links = [
  {
    label: "Profile",
    icon: BadgeCheck,
    href: routes.profile,
  },
  {
    label: "Billing",
    icon: CreditCard,
    href: routes.billing,
  },
  {
    label: "Notifications",
    icon: Bell,
    href: routes.notifications,
  },
  {
    label: "Pricing",
    icon: DollarSign,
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

  const handleLogout = () => {
    axios
      .post("/api/auth/logout", null, {
        baseURL: "",
      })
      .then(() => {
        queryClient.clear();
        clearProject();
        router.push(routes.auth.login);
      });
  };

  const user = profileData?.result;
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center">
              <Button className="h-8 w-8" variant="ghost" size="icon">
                <Avatar className="h-8 w-8 rounded-lg">
                  {user?.avatar && (
                    <AvatarImage src={user?.avatar} alt={user?.first_name} />
                  )}
                  <AvatarFallback className="rounded-lg">CN</AvatarFallback>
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
                  <AvatarFallback className="rounded-lg">CN</AvatarFallback>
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
                  <DropdownMenuItem className="cursor-pointer">
                    <link.icon />
                    {link.label}
                  </DropdownMenuItem>
                </NextLink>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DarkModeToggle />
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
