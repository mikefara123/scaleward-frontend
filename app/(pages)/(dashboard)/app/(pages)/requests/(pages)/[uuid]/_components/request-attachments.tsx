"use client";

import { useGetRequest } from "../_hooks";
import { Button } from "@/app/_components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import { Skeleton } from "@/app/_components/ui/skeleton";
import { Download, File } from "lucide-react";
import { useProjectStore } from "@/app/_store/useProjectStore";
import { RequestAttachment } from "@/app/(pages)/(dashboard)/(pages)/requests/_types/types";
import Link from "next/link";

type RequestAttachmentsProps = {
  requestUuid: string;
};

export function RequestAttachments({ requestUuid }: RequestAttachmentsProps) {
  const { activeProject } = useProjectStore();
  const { data, isLoading } = useGetRequest({
    uuid: requestUuid,
    project__uuid: activeProject?.uuid as string,
  });

  const request = data?.result;

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40" />
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </CardContent>
      </Card>
    );
  }

  const hasAttachments = request?.attachments && request.attachments.length > 0;

  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>Attachments</CardTitle>
      </CardHeader>
      <CardContent>
        {!hasAttachments && (
          <div className="text-muted-foreground text-sm">
            No attachments available
          </div>
        )}
        {hasAttachments && (
          <div className="space-y-2">
            {request?.attachments.map((attachment: RequestAttachment) => (
              <div
                key={attachment.uuid}
                className="flex items-center justify-between p-3 rounded-md border"
              >
                <div className="flex items-center gap-2">
                  <File className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    {attachment.file_name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {attachment.file_size
                      ? `${Math.round(attachment.file_size / 1024)} KB`
                      : ""}
                  </span>
                </div>
                <Button variant="ghost" size="sm">
                  <Link href={attachment.file_url} target="_blank">
                    <Download className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
