"use client";

import { Badge } from "@components/ui";
import { useProjectStore } from "@store/useProjectStore";

export function ProjectNameChip() {
  const { activeProject } = useProjectStore();

  if (!activeProject) {
    return null;
  }

  return (
    <Badge
      variant="default"
      className="bg-primary text-primary-foreground px-3 py-1.5 text-sm font-medium"
    >
      {activeProject.name}
    </Badge>
  );
}
