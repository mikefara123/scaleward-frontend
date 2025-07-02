"use client";

import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@components/ui";
import { cn } from "@lib/utils";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

type Props = {
  type?: "toggle" | "singleButton";
  className?: string;
};
export function DarkModeToggle({ type = "toggle", className }: Props) {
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

  if (type === "singleButton") {
    return (
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className={className}
      >
        {theme === "light" ? <Moon /> : <Sun />}
      </Button>
    );
  }
  return (
    <div className={cn("flex items-center gap-2 justify-around", className)}>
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
