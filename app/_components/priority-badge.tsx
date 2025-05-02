import { priorities } from "@constants/task-and-request";
import { Priority } from "@types";
import { ChevronDown } from "lucide-react";

export const PriorityBadge = ({ priority }: { priority: string }) => {
  const isValidPriority = priority in priorities;
  return (
    <span
      className={`px-4 py-2 rounded-lg flex items-center gap-1 text-xs ${
        isValidPriority
          ? priorities[priority as Priority].bgColor
          : "bg-gray-50"
      } ${
        isValidPriority
          ? priorities[priority as Priority].textColor
          : "text-gray-500"
      }`}
    >
      {isValidPriority ? (
        priorities[priority as Priority].icon
      ) : (
        <ChevronDown size={16} />
      )}
      {isValidPriority ? priorities[priority as Priority].label : priority}
    </span>
  );
};
