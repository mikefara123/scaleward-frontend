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
  type?: "toggle" | "singleButton" | "preferences";
  className?: string;
  showLabel?: boolean;
};
export function DarkModeToggle({
  type = "toggle",
  className,
  showLabel = false,
}: Props) {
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

  if (type === "preferences") {
    return (
      <div className={cn("space-y-4", className)}>
        <h3 className="text-xs font-medium text-muted-foreground">
          Preferences
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-sm">Theme</span>
          <div className="inline-flex items-center rounded-full border">
            {modes.map((mode, index) => (
              <Tooltip key={mode.label}>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={mode.onClick}
                    className={cn(
                      "size-6 rounded-full  last:border-r-0",
                      mode.isActive && "bg-accent"
                    )}
                  >
                    <mode.icon className="size-3" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{mode.label}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2 justify-around", className)}>
      {showLabel && <span className="text-sm">Theme</span>}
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
