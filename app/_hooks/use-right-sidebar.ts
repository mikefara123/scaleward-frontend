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

  const setContent = useCallback(
    (content: React.ReactNode) => {
      setRightSidebarChildren(content);
    },
    [setRightSidebarChildren]
  );

  return {
    isOpen,
    children,
    toggleRightSidebar,
    setRightSidebarOpen,
    setContent,
  };
}
