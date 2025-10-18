import { Button } from "@components/ui";
import { routes } from "@constants/routes";
import { useRightSidebar } from "@hooks/use-right-sidebar";
import { BotMessageSquareIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ChatAiContainer } from "./chat-ai-container";

const ChatAiTrigger = () => {
  const { setContent, isOpen, setRightSidebarOpen } = useRightSidebar();
  const pathname = usePathname();

  const openChatSidebar = () => {
    setContent(<ChatAiContainer />);
    setRightSidebarOpen(!isOpen);
  };

  const isHomePage = pathname === routes.dashboard;

  useEffect(() => {
    if (isHomePage) {
      // Set the content to ChatAiContainer and open by default on home page
      setContent(<ChatAiContainer />);
      if (!isOpen) {
        setRightSidebarOpen(true);
      }
    }
  }, [isHomePage, setRightSidebarOpen, isOpen, setContent]);

  // Only show the trigger button on the home page
  if (!isHomePage) {
    return null;
  }

  return (
    <Button
      className="relative"
      variant="ghost"
      data-testid="chat-trigger-button"
      size="icon"
      onClick={openChatSidebar}
    >
      <BotMessageSquareIcon />
    </Button>
  );
};

export default ChatAiTrigger;
