import { Badge, Button } from "@components/ui";
import { routes } from "@constants/routes";
import { useRightSidebar } from "@hooks/use-right-sidebar";
import { cn } from "@lib/utils";
import { MessageCircleMoreIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useNotifications } from "../_hooks/useNotification";
import ChatRooms from "../chat-rooms";

const ChatSidebarTrigger = () => {
  const { setContent, isOpen, setRightSidebarOpen } = useRightSidebar();
  const pathname = usePathname();
  const { notifications, notificationsCount, onNotificationClick, readyState } =
    useNotifications();

  const openChatSidebar = () => {
    setContent(
      <ChatRooms
        notifications={notifications}
        onNotificationClick={onNotificationClick}
      />
    );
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
      console.log("isNotAcceptableRoute", isNotAcceptableRoute);
      setRightSidebarOpen(false);
    } else {
      if (isOpen) {
        setContent(
          <ChatRooms
            notifications={notifications}
            onNotificationClick={onNotificationClick}
          />
        );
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
      <Badge
        className={cn(
          "size-4 absolute top-0 right-0 p-0 flex items-center justify-center",
          readyState === 1 && !notificationsCount && "d-none"
        )}
      >
        {readyState === 1 && notificationsCount}
      </Badge>
      <MessageCircleMoreIcon />
    </Button>
  );
};

export default ChatSidebarTrigger;
