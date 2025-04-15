import useGetTasks from "@/app/(dashboard)/tasks/hooks/useGetTasks";
import { useProjectStore } from "@/app/_store/useProjectStore";
import { useMemo, useState } from "react";
import { ChatTaskProps } from "../types";

export const useChatTasks = (roomId: string, entity: string) => {
  const [selectedTasks, setSelectedTasks] = useState<ChatTaskProps[]>([]);
  const [isTaskModalOpen, toggleTaskModal] = useState(false);
  const { activeProject } = useProjectStore();
  const projectUUID = activeProject?.uuid;
  const { data, isLoading } = useGetTasks({
    project__uuid: projectUUID || "",
    limit: 50,
    is_parent: true,
    page: 1,
  });

  const onSelectTask = (task: ChatTaskProps) => {
    const isSelected = selectedTasks.find((t) => t.uuid === task.uuid);
    if (isSelected) {
      setSelectedTasks((prev) => prev.filter((t) => t.uuid !== task.uuid));
    } else {
      setSelectedTasks((prev) => [...prev, task]);
    }
  };

  const clearSelectedTasks = () => {
    setSelectedTasks([]);
    toggleTaskModal(false);
  };

  const chatTasks = useMemo(() => {
    if (data?.result?.results?.length === 0) return [];

    if (entity === "task") {
      const parentProject = data?.result?.results?.find(
        (task) => task.uuid === roomId
      );
      if (parentProject) {
        return parentProject.sub_tasks;
      }
    }
    return data?.result?.results;
  }, [data]);

  return {
    chatTasks,
    isLoadingTasks: isLoading,
    onSelectTask,
    selectedTasks,
    isTaskModalOpen,
    toggleTaskModal,
    clearSelectedTasks,
  };
};
