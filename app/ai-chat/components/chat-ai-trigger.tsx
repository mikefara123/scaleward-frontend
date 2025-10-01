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

  const notAcceptableRoutes = [
    routes.billing,
    routes.policy,
    routes.businessAssistance,
    routes.pricing,
    routes.profile,
    routes.notifications,
    routes.tickets,
    routes.onboarding.ai,
    routes.onboarding.sourceCode,
  ];

  const isNotAcceptableRoute = notAcceptableRoutes.includes(pathname);

  useEffect(() => {
    if (isNotAcceptableRoute) {
      setRightSidebarOpen(false);
    } else {
      if (isOpen) {
        setContent(<ChatAiContainer />);
      }
    }
  }, [isNotAcceptableRoute, setRightSidebarOpen, isOpen]);

  return (
    <Button
      className="relative"
      variant="ghost"
      data-testid="chat-trigger-button"
      size="icon"
      onClick={openChatSidebar}
      disabled={isNotAcceptableRoute}
    >
      <BotMessageSquareIcon />
    </Button>
  );
};

export default ChatAiTrigger;
