import { ClockIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  TooltipProvider,
} from "@components/ui";
import { StatusHistoryType } from "@types";
import StatusHistoryItem from "./status-history-item";

type StatusHistoryProps = {
  label: string;
  data: StatusHistoryType[];
};

export function StatusHistory({ data, label }: Readonly<StatusHistoryProps>) {
  if (data.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-medium mb-8">{label}</h3>

        <div className="flex flex-col items-center justify-center py-10 text-gray-500">
          <ClockIcon className="h-12 w-12 text-gray-300 mb-2" />
          <p className="font-medium text-sm">No status history available</p>
        </div>
      </div>
    );
  }
  // Sort history by created_at date (oldest first for horizontal display)
  const sortedHistory = data.sort((a, b) => {
    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
  });

  return (
    <TooltipProvider>
      <Card className="shadow-none pb-0">
        <CardHeader>
          <CardTitle className="capitalize">{label}</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto pb-6 px-6">
            <div className="flex items-center gap-1 min-w-max">
              {sortedHistory.map((item, index) => (
                <StatusHistoryItem
                  key={item.uuid}
                  item={item}
                  isLast={index === sortedHistory.length - 1}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  );
}
