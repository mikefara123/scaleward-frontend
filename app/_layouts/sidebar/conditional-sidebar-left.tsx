"use client";

import { routes } from "@constants/routes";
import { usePathname } from "next/navigation";
import { SidebarLeft } from "./sidebar-left";

export function ConditionalSidebarLeft() {
  const pathname = usePathname();
  const isHomePage = pathname === routes.dashboard;

  if (!isHomePage) {
    return null;
  }

  return <SidebarLeft />;
}
