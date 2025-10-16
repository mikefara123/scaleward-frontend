"use client";

import { routes } from "@constants/routes";
import { usePathname } from "next/navigation";
import { SidebarRight } from "./sidebar-right";

export function ConditionalSidebarRight() {
  const pathname = usePathname();
  const isHomePage = pathname === routes.dashboard;

  if (!isHomePage) {
    return null;
  }

  return <SidebarRight />;
}
