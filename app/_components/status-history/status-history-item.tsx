import { Tooltip, TooltipContent, TooltipTrigger } from "@components/ui";
import { statuses } from "@constants/task-and-request";
import { cn } from "@lib/utils";
import { format } from "date-fns";
import { StatusHistoryType } from "@types";

type StatusHistoryItemProps = {
  item: StatusHistoryType;
  isLast: boolean;
};

function StatusHistoryItem({ item, isLast }: StatusHistoryItemProps) {
  const statusInfo = statuses[item.new_status];
  const dateFormatted = format(new Date(item.created_at), "MMM d");

  return (
    <>
      <div className={"flex flex-col items-center space-y-2"}>
        {/* Date above */}
        <div className="text-xs text-gray-500">{dateFormatted}</div>

        {/* Status circle with icon */}
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center",
                statusInfo.bgColor,
                "cursor-pointer"
              )}
            >
              <span className={statusInfo.textColor}>{statusInfo.icon}</span>
            </div>
          </TooltipTrigger>

          <TooltipContent side="bottom" className="p-4 max-w-xs">
            <div className="space-y-2 min-w-40">
              <div className="flex justify-between">
                <h4 className={cn("font-medium", statusInfo.textColor)}>
                  {statusInfo.label}
                </h4>
                <span className="text-xs text-gray-400">
                  {format(new Date(item.created_at), "h:mm a")}
                </span>
              </div>

              {item.comment && (
                <p className="text-xs text-gray-600">{item.comment}</p>
              )}

              {item.changed_by && (
                <div className="text-xs text-gray-500">
                  Changed by {item.changed_by.first_name}{" "}
                  {item.changed_by.last_name}
                </div>
              )}
            </div>
          </TooltipContent>
        </Tooltip>

        {/* Status label below */}
        <div className={cn("text-xs font-medium", statusInfo.textColor)}>
          {statusInfo.label}
        </div>
      </div>

      {/* Connector line */}
      {!isLast && <div className="h-0.5 w-12 bg-gray-200" />}
    </>
  );
}

export default StatusHistoryItem;
