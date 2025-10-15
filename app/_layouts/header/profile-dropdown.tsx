"use client";

import { BadgeCheck, CreditCard, LogOut, Ticket } from "lucide-react";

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
} from "@components/ui";
import { routes } from "@constants/routes";
import { useGetProfile } from "@profile/_hooks";
import endpoints from "@services/endpoints";
import { useClearOnboardingMetaData } from "@store/useOnboardingStore";
import { useClearProject } from "@store/useProjectStore";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import NextLink from "next/link";
import { useRouter } from "next/navigation";

type SubscriptionResponse = {
  result: {
    plan_name?: string;
    status?: string;
  };
};

const useGetCurrentPlan = () => {
  return useQuery<SubscriptionResponse>({
    queryKey: ["current-plan"],
    queryFn: async () => {
      const { data } = await axios.get(endpoints.billings.currentPlan);
      return data;
    },
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

type ProfileDropdownProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function ProfileDropdown({ open, onOpenChange }: ProfileDropdownProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: profileData } = useGetProfile();
  const { data: planData } = useGetCurrentPlan();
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
  const planName = planData?.result?.plan_name || "Free Plan";
  const avatarFallback =
    user?.first_name && user?.last_name
      ? `${user?.first_name?.charAt(0)}${user?.last_name?.charAt(0)}`
      : "PR";

  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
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
                {user?.first_name} {user?.last_name}
              </span>
              <span className="truncate text-xs">{user?.email}</span>
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <NextLink href={routes.profile}>
            <DropdownMenuItem className="cursor-pointer">
              <BadgeCheck />
              Profile
            </DropdownMenuItem>
          </NextLink>
          <NextLink href={routes.billing}>
            <DropdownMenuItem className="cursor-pointer">
              <CreditCard />
              <div className="flex flex-col">
                <span>Current Plan</span>
                <span className="text-xs text-muted-foreground">
                  {planName}
                </span>
              </div>
            </DropdownMenuItem>
          </NextLink>
          <NextLink href={routes.tickets}>
            <DropdownMenuItem className="cursor-pointer">
              <Ticket />
              Ticketing/Support
            </DropdownMenuItem>
          </NextLink>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <div className="px-2 py-2">
          <DarkModeToggle type="preferences" />
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
          <LogOut />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
