"use client";

import { useTheme } from "next-themes";

import { TooltipTrigger } from "@radix-ui/react-tooltip";
import { Monitor, Moon, Sun } from "lucide-react";
import { Button, Tooltip, TooltipContent } from "../../ui";

export function DarkModeToggle() {
  const { setTheme, theme } = useTheme();

  const modes = [
    {
      label: "Light",
      icon: Sun,
      isActive: theme === "light",
      onClick: () => setTheme("light"),
    },
    {
      label: "Dark",
      icon: Moon,
      isActive: theme === "dark",
      onClick: () => setTheme("dark"),
    },
    {
      label: "System",
      icon: Monitor,
      isActive: theme === "system",
      onClick: () => setTheme("system"),
    },
  ];
  return (
    <div className="flex items-center gap-2 justify-around">
      {modes.map((mode) => (
        <Tooltip key={mode.label}>
          <TooltipTrigger asChild>
            <Button
              variant={mode.isActive ? "outline" : "ghost"}
              size="icon"
              onClick={mode.onClick}
              // className={cn("size-6")}
            >
              <mode.icon />
            </Button>
          </TooltipTrigger>
          <TooltipContent>{mode.label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
