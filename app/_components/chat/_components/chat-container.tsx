import { useSidebar } from "@components/ui";
import { cn } from "@lib/utils";

type ChatContainerProps = {
  children: React.ReactNode;
};

export const ChatContainer = ({ children }: ChatContainerProps) => {
  const { isMobile } = useSidebar();
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col bg-background shadow-sm rounded-xl",
        isMobile && "rounded-none"
      )}
    >
      {children}
    </div>
  );
};
