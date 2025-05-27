import { useGetRequests } from "@requests/_hooks";
import { Request } from "@requests/_types";
import { useProjectStore } from "@store/useProjectStore";
import { useGetTasks } from "@tasks/_hooks";
import { Task } from "@tasks/_types";
import { useMemo, useState } from "react";

type RoomTask = Task | Request;

export const useChatRequests = (
  roomUuid: string,
  entity: "project" | "request"
) => {
  const [selectedTasks, setSelectedTasks] = useState<RoomTask[]>([]);
  const { activeProject } = useProjectStore();
  const projectUUID = activeProject?.uuid;

  const { data: requestsData, isPending: isRequestsLoading } = useGetRequests(
    {
      project__uuid: projectUUID || "",
      limit: 50,
      offset: 0,
    },
    {
      enabled: entity === "project" && !!roomUuid && !!projectUUID,
    }
  );

  const { data: tasksData, isPending: isTasksLoading } = useGetTasks(
    {
      project__uuid: projectUUID || "",
      request_uuid: roomUuid,
      limit: 50,
      offset: 0,
    },
    {
      enabled: entity === "request" && !!roomUuid && !!projectUUID,
    }
  );

  const onSelect = (task: RoomTask) => {
    const isSelected = selectedTasks.find((r) => r.uuid === task.uuid);
    if (isSelected) {
      setSelectedTasks((prev) => prev.filter((r) => r.uuid !== task.uuid));
    } else {
      setSelectedTasks((prev) => [...prev, task]);
    }
  };

  const clearSelectedTasks = () => {
    setSelectedTasks([]);
  };

  const requests = useMemo(() => {
    if (requestsData?.result?.results?.length === 0) return [];

    return requestsData?.result?.results;
  }, [requestsData]);

  const tasks = useMemo(() => {
    if (tasksData?.result?.results?.length === 0) return [];

    return tasksData?.result?.results;
  }, [tasksData]);

  const isLoading = entity === "project" ? isRequestsLoading : isTasksLoading;
  const chatTasks = entity === "project" ? requests : tasks;

  return {
    chatTasks,
    isLoadingTasks: isLoading,
    onSelect,
    selectedTasks,
    clearSelectedTasks,
  };
};
