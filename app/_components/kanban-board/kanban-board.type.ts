import { UniqueIdentifier } from "@dnd-kit/core";
import { Priority, Status, User } from "@types";

export interface KanbanBoardData {
  id: UniqueIdentifier;
  uuid: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assignees?: User[];
}

export type KanbanBoardProps<TEditComponentProps> = Readonly<{
  data: KanbanBoardData[];
  hasDndPermission?: boolean;
  order?: Status[];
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
