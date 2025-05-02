import { File } from "lucide-react";
import { Type } from "@types";
import { types } from "@constants/task-and-request";

export const TypeBadge = ({ type }: { type: string }) => {
  const isValidType = type in types;

  return (
    <span
      className={`px-4 py-2 rounded-lg flex items-center gap-1 text-xs ${
        isValidType ? types[type as Type].bgColor : "bg-gray-50"
      } ${isValidType ? types[type as Type].textColor : "text-gray-500"}`}
    >
      {isValidType ? types[type as Type].icon : <File size={16} />}
      {isValidType ? types[type as Type].label : type}
    </span>
  );
};
