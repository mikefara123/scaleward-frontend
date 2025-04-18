import useGetProfile from "@/app/(dashboard)/profile/hooks/useGetProfile";
import useTabActive from "@/hooks/use-tab-active";
import { CookieStore } from "@/lib/cookie-store";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import useWebSocket from "react-use-websocket";
import { type Notification } from "../types";

const TYPES = {
  CHAT_MESSAGE: "chat_message",
  HISTORY: "history",
  MARK_ALL_AS_READ: "markAllAsRead",
  MARK_AS_READ: "markAsRead",
  MARK_GROUP_AS_READ: "markGroupAsRead",
  INITIAL_MESSAGES: "initial_messages",
};

type HookResponse = {
  allNotifications: Notification[];
  notifications: Notification[];
  isHistoryEnd: boolean;
  readyState: number;
  onNotificationClick: (notification: Notification, redirect?: boolean) => void;
  markSingleNotificationAsRead: (notification: Notification) => void;
  markAllAsRead: () => void;
  notificationsCount: number;
};

export const useNotifications = (): HookResponse => {
  const { data: userProfileData } = useGetProfile();
  const router = useRouter();
  const pathname = usePathname();

  const isTabActive = useTabActive();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [notificationsCount, setNotificationCount] = useState<number>(0);
  const [isHistoryEnd, setIsHistoryEnd] = useState(false);
  const [wsUrl, setWsUrl] = useState<string | null>(null);
  const [allNotifications, setAllNotifications] = useState<Notification[]>([]);

  const pageSize = 500;

  const token = CookieStore.get("token");

  useEffect(() => {
    if (userProfileData?.result?.uuid && token) {
      const BASE_URL = process.env.NEXT_PUBLIC_API_CHAT_BASEURL;
      setWsUrl(`${BASE_URL}/${userProfileData?.result?.uuid}/?bearer=${token}`);
    }
  }, [userProfileData, token]);

  const { sendJsonMessage, lastMessage, readyState } = useWebSocket(wsUrl, {
    onOpen: () => {
      sendJsonMessage({
        type: "history",
        page: 1,
        page_size: pageSize,
      });
    },
    onClose: () => {
      console.log("Notification connection closed.");
    },
    shouldReconnect: (closeEvent) => true,
  });

  const mergeNotifications = (notifications: Notification[]) => {
    if (!notifications) return [];
    const filterUnreadNotifications = notifications?.filter(
      (notification) => notification.status === "unRead"
    );
    setNotificationCount(filterUnreadNotifications.length);

    const mergedNotifications = filterUnreadNotifications.reduce(
      (acc, notification) => {
        const existingNotification = acc.find(
          (n) => n.metadata.from_room_id === notification.metadata.from_room_id
        );
        if (existingNotification) {
          existingNotification.count += 1;
        } else {
          acc.push({
            ...notification,
            count: 1,
          });
        }
        return acc;
      },
      [] as Notification[]
    );
    return mergedNotifications;
  };

  const handleSetNotifications = (data: Notification[]) => {
    setNotifications(() =>
      mergeNotifications(data).sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
    );
  };

  const handleSetAllNotifications = (data: Notification[]) => {
    const sortedData = data.sort((a, b) =>
      a.status === "unRead" && b.status === "read"
        ? -1
        : a.status === "unRead" && b.status === "unRead"
        ? 0
        : 1
    );

    setAllNotifications(sortedData);
  };

  const callHistory = () => {
    sendJsonMessage({
      type: TYPES.HISTORY,
      page: 1,
      page_size: pageSize,
    });
  };

  // read the notification based on the current path. if the current path is the same as the notification path, mark it as read
  // useEffect(() => {
  //   const currentPath = pathname.split("/").pop();
  //   const notificationsToUpdate = notifications.filter(
  //     (notification) =>
  //       notification.metadata.from_room_id === currentPath &&
  //       notification.status === "unRead"
  //   );

  //   notificationsToUpdate.forEach((notification) => {
  //     sendJsonMessage({
  //       type: TYPES.MARK_AS_READ,
  //       message_id: notification.id,
  //     });
  //   });
  // }, [pathname]);

  useEffect(() => {
    if (lastMessage !== null) {
      const data = JSON.parse(lastMessage.data);
      const currentPath = pathname.split("/").pop();

      if (data.type === TYPES.HISTORY) {
        if (data.is_history_end) setIsHistoryEnd(true);

        const notificationsToUpdate = data.messages.filter(
          (notification: Notification) =>
            notification.metadata.from_room_id === currentPath &&
            notification.status === "unRead"
        );

        notificationsToUpdate.forEach((notification: Notification) => {
          sendJsonMessage({
            type: TYPES.MARK_AS_READ,
            message_id: notification.id,
          });
        });
        const otherUsersNotifications = data?.messages?.filter(
          (notification: Notification) =>
            notification?.metadata?.user_uuid !== userProfileData?.result?.uuid
        );
        handleSetNotifications(otherUsersNotifications);
        handleSetAllNotifications(otherUsersNotifications);
      } else if (data.type === TYPES.MARK_ALL_AS_READ) {
        setNotifications([]);
        setNotificationCount(0);
      } else if (data.type === TYPES.CHAT_MESSAGE) {
        if (currentPath === data.metadata.from_room_id && !isTabActive) {
          sendJsonMessage({
            type: TYPES.MARK_AS_READ,
            message_id: data.id,
          });
        } else {
          callHistory();
        }
      } else if (
        data.type === TYPES.MARK_AS_READ ||
        data.type === TYPES.MARK_GROUP_AS_READ
      ) {
        callHistory();
      }
    }
  }, [lastMessage, pathname]);

  const onNotificationClick = (notification: Notification, redirect = true) => {
    const notificationObject = {
      type: TYPES.MARK_GROUP_AS_READ,
      from_room_id: notification.metadata.from_room_id,
    };
    sendJsonMessage(notificationObject);
    if (redirect) {
      if (notification.metadata.entity === "project") {
        router.push(`/projects/${notification.metadata.from_room_id}`);
      } else if (notification.metadata.entity === "task") {
        router.push(`/tasks/${notification.metadata.from_room_id}`);
      }
    }
  };

  const markAllAsRead = () => {
    const notificationObject = {
      type: TYPES.MARK_ALL_AS_READ,
    };
    sendJsonMessage(notificationObject);
  };

  const markSingleNotificationAsRead = (notification: Notification) => {
    const notificationObject = {
      type: TYPES.MARK_AS_READ,
      message_id: notification.id,
    };
    sendJsonMessage(notificationObject);
  };

  useEffect(() => {
    const originalTitle = document.title;

    if (notificationsCount > 0) {
      document.title = `(${notificationsCount}) ${originalTitle}`;
    } else {
      document.title = originalTitle;
    }
    return () => {
      document.title = originalTitle;
    };
  }, [notificationsCount]);

  return {
    notifications,
    isHistoryEnd,
    readyState,
    onNotificationClick,
    markAllAsRead,
    notificationsCount,
    allNotifications,
    markSingleNotificationAsRead,
  };
};
