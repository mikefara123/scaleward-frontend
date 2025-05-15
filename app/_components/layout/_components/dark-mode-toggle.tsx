"use client";

import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@components/ui";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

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
