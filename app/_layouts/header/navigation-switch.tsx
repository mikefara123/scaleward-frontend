"use client";

import { cn } from "@/app/_lib/utils";
import { Button } from "@components/ui/button";
import { routes } from "@constants/routes";
import { BookOpen, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavigationSwitch() {
  const pathname = usePathname();
  const isKnowledgeBase = pathname.startsWith(routes.knowledgeBase);
  const isHome =
    pathname === routes.dashboard ||
    (!isKnowledgeBase && pathname.startsWith("/app"));

  return (
    <div className="inline-flex items-center rounded-lg border bg-muted p-1 gap-1">
      <Link href={routes.dashboard}>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "h-7 px-3 gap-2 transition-all",
            isHome
              ? "bg-background shadow-sm hover:bg-background"
              : "hover:bg-transparent"
          )}
        >
          <Home className="h-4 w-4" />
          <span className="text-sm font-medium">Overview</span>
        </Button>
      </Link>
      <Link href={routes.knowledgeBase}>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "h-7 px-3 gap-2 transition-all",
            isKnowledgeBase
              ? "bg-background shadow-sm hover:bg-background"
              : "hover:bg-transparent"
          )}
        >
          <BookOpen className="h-4 w-4" />
          <span className="text-sm font-medium">Knowledge</span>
        </Button>
      </Link>
    </div>
  );
}
