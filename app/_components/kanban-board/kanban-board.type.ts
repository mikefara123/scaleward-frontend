import { UniqueIdentifier } from "@dnd-kit/core";
import { User } from "@types";
import { TaskPriority, TaskStatus } from "@tasks/_types";

export interface KanbanBoardData {
  id: UniqueIdentifier;
  uuid: string;
  title: string;
  description: string;
  status: Exclude<TaskStatus, "clientPending">;
  priority: TaskPriority;
  assignees?: User[];
}

export type KanbanBoardProps<TEditComponentProps> = Readonly<{
  data: KanbanBoardData[] | undefined;
  hasDndPermission?: boolean;
  renderEditComponent?: (props: TEditComponentProps) => React.ReactNode;
  onItemClick?: (uuid: string) => void;
  onStatusChange?: (
    data: {
      uuid: string;
      status: KanbanBoardData["status"];
    },
    options?: { onSuccess: () => void; onError: () => void }
  ) => Promise<void>;
}>;
