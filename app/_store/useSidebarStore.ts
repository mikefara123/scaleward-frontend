import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type RightSidebarState = {
  isOpen: boolean;
  children: React.ReactNode | null;
  toggleRightSidebar: () => void;
  setRightSidebarOpen: (isOpen: boolean) => void;
  setRightSidebarChildren: (children: React.ReactNode | null) => void;
};

export const useSidebarStore = create<RightSidebarState>()(
  persist(
    (set, get) => ({
      isOpen: false,
      children: null,
      toggleRightSidebar: () => set({ isOpen: !get().isOpen }),
      setRightSidebarOpen: (isOpen) => set({ isOpen }),
      setRightSidebarChildren: (children) => set({ children }),
    }),
    {
      name: "right-sidebar",
      partialize: (state) => ({ isOpen: state.isOpen }),
      storage: createJSONStorage(() => localStorage),
    }
  )
);
