"use client";

import {
  BadgeCheck,
  CreditCard,
  Github,
  LogOut,
  Settings,
  Ticket,
} from "lucide-react";

import { DarkModeToggle } from "@components/layout/_components/dark-mode-toggle";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@components/ui";
import { routes } from "@constants/routes";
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

  const planName = planData?.result?.plan_name || "Free Plan";

  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
        side="bottom"
        align="end"
        sideOffset={4}
      >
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
        <DropdownMenuGroup>
          <NextLink href={routes.settings.index}>
            <DropdownMenuItem className="cursor-pointer">
              <Settings />
              Settings
            </DropdownMenuItem>
          </NextLink>
          <NextLink href={routes.settings.github}>
            <DropdownMenuItem className="cursor-pointer">
              <Github />
              GitHub Integration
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
