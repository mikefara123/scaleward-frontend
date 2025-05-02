import { File } from "lucide-react";
import { Status } from "@types";
import { statuses } from "@constants/task-and-request";

export const StatusBadge = ({ status }: { status: string }) => {
  const isValidStatus = status in statuses;
  return (
    <span
      className={`px-4 py-2 rounded-lg flex items-center gap-1 text-xs ${
        isValidStatus ? statuses[status as Status].bgColor : "bg-gray-50"
      } ${
        isValidStatus ? statuses[status as Status].textColor : "text-gray-500"
      }`}
    >
      {isValidStatus ? statuses[status as Status].icon : <File size={16} />}
      {isValidStatus ? statuses[status as Status].label : status}
    </span>
  );
};
