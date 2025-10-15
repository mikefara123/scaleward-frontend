"use client";

import { Github, Settings } from "lucide-react";

import {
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
import NextLink from "next/link";

type SettingsDropdownProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function SettingsDropdown({
  open,
  onOpenChange,
}: SettingsDropdownProps) {
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Settings & Tools</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <NextLink href={routes.settings}>
            <DropdownMenuItem className="cursor-pointer">
              <Settings />
              Settings
            </DropdownMenuItem>
          </NextLink>
          <NextLink href={routes.integrations.github}>
            <DropdownMenuItem className="cursor-pointer">
              <Github />
              GitHub Integration
            </DropdownMenuItem>
          </NextLink>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
