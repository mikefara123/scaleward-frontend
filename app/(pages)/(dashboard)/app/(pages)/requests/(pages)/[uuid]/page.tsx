import { PagesLayout } from "@layout";
import { Metadata } from "next";
import {
  RequestAttachments,
  RequestDetailHeader,
  RequestStatusTimeline,
  RequestTasksKanban,
} from "./_components";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ uuid: string }>;
}): Promise<Metadata> {
  const { uuid } = await params;

  return {
    title: "Request Details",
    description: `View details, timeline, attachments and tasks for request ${uuid} in Scaleward.`,
    keywords: [
      "request details",
      "project request",
      "task management",
      "request timeline",
      "attachments",
    ],
    alternates: {
      canonical: `/requests/${uuid}`,
    },
  };
}

export default async function RequestsPage({
  params,
}: {
  params: Promise<{ uuid: string }>;
}) {
  const { uuid } = await params;

  return (
    <PagesLayout>
      <div className="flex flex-col gap-4">
        <RequestDetailHeader requestUuid={uuid} />
        <RequestStatusTimeline requestUuid={uuid} />
        <RequestAttachments requestUuid={uuid} />
        <RequestTasksKanban requestUuid={uuid} />
      </div>
    </PagesLayout>
  );
}
