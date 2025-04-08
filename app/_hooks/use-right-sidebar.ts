"use client";
import { useSidebarStore } from "@/store/useSidebarStore";
import { useCallback } from "react";

export function useRightSidebar() {
  const {
    isOpen,
    children,
    toggleRightSidebar,
    setRightSidebarOpen,
    setRightSidebarChildren,
  } = useSidebarStore();

  const openRightSidebar = useCallback(() => {
    setRightSidebarOpen(true);
  }, [setRightSidebarOpen]);

  const closeRightSidebar = useCallback(() => {
    setRightSidebarChildren(null);
    setRightSidebarOpen(false);
  }, [setRightSidebarOpen]);

  const setContent = useCallback(
    (content: React.ReactNode) => {
      setRightSidebarChildren(content);
      openRightSidebar();
    },
    [setRightSidebarChildren, openRightSidebar]
  );

  return {
    isOpen,
    children,
    toggleRightSidebar,
    openRightSidebar,
    closeRightSidebar,
    setContent,
  };
}
