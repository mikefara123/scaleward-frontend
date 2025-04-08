import { create } from "zustand";
import { persist } from "zustand/middleware";

type RightSidebarState = {
  isOpen: boolean;
  children: React.ReactNode | null;
  toggleRightSidebar: () => void;
  setRightSidebarOpen: (isOpen: boolean) => void;
  setRightSidebarChildren: (children: React.ReactNode | null) => void;
};

export const useSidebarStore = create<RightSidebarState>()(
  persist(
    (set) => ({
      isOpen: false,
      children: null,
      toggleRightSidebar: () => set((state) => ({ isOpen: !state.isOpen })),
      setRightSidebarOpen: (isOpen) => set({ isOpen }),
      setRightSidebarChildren: (children) => set({ children }),
    }),
    {
      name: "right-sidebar-storage",
      partialize: (state) => ({ isOpen: state.isOpen }),
    }
  )
);
