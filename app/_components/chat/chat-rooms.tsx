import {
  Badge,
  Button,
  Loader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  Typography,
} from "@components/ui";
import { useRightSidebar } from "@hooks/use-right-sidebar";
import { shortenText } from "@lib/helpers";
import { useProjectStore } from "@store/useProjectStore";
import { PriorityBadge, StatusBadge } from "@tasks/_constants/constants";
import { useGetTasks } from "@tasks/_hooks";
import { Task } from "@tasks/_types";
import { ArrowLeft, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChatContainer } from "./_components";
import ChatRoom from "./_components/chat-room";
import { ChatRoomsProps, Notification, Room } from "./types";

type SelectedRoom = {
  entity: "project" | "task";
  title: string;
  uuid: string;
};
const ChatRooms = ({ notifications, onNotificationClick }: ChatRoomsProps) => {
  const [currentRoom, setCurrentRoom] = useState<SelectedRoom | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [tasks, setTasks] = useState<Room[]>([]);
  const pathname = usePathname();

  const { setRightSidebarOpen } = useRightSidebar();
  useEffect(() => {
    setIsClient(true);
  }, []);

  const { activeProject } = useProjectStore();
  const projectUUID = activeProject?.uuid;
  const { data: tasksData, isPending: isTasksLoading } = useGetTasks({
    project__uuid: projectUUID || "",
    limit: 50,
    is_parent: true,
    offset: 0,
  });

  const mergeTasksWithNotifications = (
    tasks: Task[],
    notifications: Notification[]
  ) => {
    return tasks.map((task) => {
      const notification = notifications?.find(
        (notification) => notification.metadata.from_room_id === task.uuid
      );
      return {
        ...task,
        notificationCount: notification?.count || 0,
      };
    });
  };

  useEffect(() => {
    if (tasksData?.result) {
      const tasks = mergeTasksWithNotifications(
        tasksData.result.results,
        notifications
      );
      setTasks(tasks);
    }
  }, [tasksData, notifications]);

  useEffect(() => {
    if (pathname?.includes("tasks")) {
      const currentTaskId = pathname.split("/")[2];
      const currentTask = tasksData?.result?.results?.find(
        (task: Task) => task.uuid === currentTaskId
      );
      if (currentTask) {
        setCurrentRoom({
          uuid: currentTask.uuid,
          title: currentTask.title,
          entity: "task",
        });
      } else {
        if (activeProject?.uuid) {
          setCurrentRoom({
            uuid: activeProject.uuid,
            title: activeProject.name,
            entity: "project",
          });
        }
      }
    } else if (activeProject?.uuid) {
      setCurrentRoom({
        uuid: activeProject.uuid,
        title: activeProject.name,
        entity: "project",
      });
    }
  }, [activeProject, pathname, tasksData]);

  const onRoomClick = (
    uuid: string,
    title: string,
    entity: "project" | "task",
    notificationCount: number
  ) => {
    setCurrentRoom({ uuid, title, entity });
    if (notificationCount > 0) {
      const notification = notifications?.find(
        (notification) => notification.metadata.from_room_id === uuid
      );
      if (notification) onNotificationClick(notification, false);
    }
  };

  const entityURL =
    currentRoom?.entity === "project"
      ? `/projects/${currentRoom?.uuid}`
      : `/tasks/${currentRoom?.uuid}`;

  const generalProjectNotificationCount = notifications?.find(
    (notification) => notification.metadata.from_room_id === projectUUID
  )?.count;

  if (!isClient) return <></>;

  return (
    <ChatContainer>
      {/*  add a blur style to sidebar header */}
      <SidebarHeader className="flex flex-row items-center justify-center p-4 border-b relative">
        <div className="absolute left-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              if (currentRoom?.uuid) {
                setCurrentRoom(null);
              } else {
                setRightSidebarOpen(false);
              }
            }}
          >
            {currentRoom?.uuid ? (
              <ArrowLeft data-testid="chat-back-button" />
            ) : (
              <X data-testid="chat-close-button" />
            )}
          </Button>
        </div>
        {!currentRoom?.uuid ? (
          <Typography variant="body_l_bold">Chat Rooms</Typography>
        ) : (
          <Link href={entityURL}>
            <Typography variant="link_m_underlined">
              {shortenText(currentRoom.title, 20)}
            </Typography>
          </Link>
        )}
      </SidebarHeader>
      {currentRoom?.uuid ? (
        <ChatRoom
          roomId={currentRoom.uuid}
          entity={currentRoom.entity}
          entityTitle={currentRoom.title}
        />
      ) : (
        <SidebarContent>
          {projectUUID ? (
            <>
              <SidebarGroup>
                <SidebarGroupContent>
                  <div
                    className="flex items-start gap-2 whitespace-nowrap border-b p-4 text-sm leading-tight hover:bg-sidebar-accent hover:text-sidebar-accent-foreground cursor-pointer"
                    onClick={() =>
                      onRoomClick(
                        projectUUID || "",
                        activeProject?.name || "",
                        "project",
                        generalProjectNotificationCount || 0
                      )
                    }
                  >
                    <div className="flex w-full items-center gap-2">
                      <span className="font-medium">{activeProject?.name}</span>
                      <Badge
                        variant="secondary"
                        className="bg-purple-700 text-purple-50"
                      >
                        {activeProject?.status}
                      </Badge>
                    </div>
                    {generalProjectNotificationCount && (
                      <Badge variant="outline">
                        {generalProjectNotificationCount}
                      </Badge>
                    )}
                  </div>
                </SidebarGroupContent>
              </SidebarGroup>

              <Typography
                variant="body_m_bold"
                className="p-2"
                data-testid="tasks-rooms"
              >
                Tasks Rooms ({tasks?.length})
              </Typography>
              {isTasksLoading && (
                <div className="flex justify-center items-center h-full">
                  <Loader variant="dots" />
                </div>
              )}
              <SidebarGroup>
                <SidebarGroupContent>
                  {tasks?.map((task) => (
                    <div
                      key={task.uuid}
                      className="flex items-start gap-2 whitespace-nowrap border-b p-4 text-sm leading-tight last:border-b-0 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground cursor-pointer"
                      onClick={() =>
                        onRoomClick(
                          task.uuid,
                          task.title,
                          "task",
                          task.notificationCount
                        )
                      }
                    >
                      <div className="flex w-full items-center gap-2">
                        <Typography variant="label_l_medium">
                          {task.title}
                        </Typography>
                        <StatusBadge status={task.task_status} />
                        <PriorityBadge priority={task.priority} />
                      </div>
                      {task.notificationCount > 0 && (
                        <Badge variant="outline">
                          {task.notificationCount}
                        </Badge>
                      )}
                    </div>
                  ))}
                </SidebarGroupContent>
              </SidebarGroup>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full">
              <Typography variant="body_m_bold">No project selected</Typography>
            </div>
          )}
        </SidebarContent>
      )}
    </ChatContainer>
  );
};

export default ChatRooms;
