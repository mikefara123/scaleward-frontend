import { PagesLayout } from "@/app/_layouts";
import { Metadata } from "next";
import {
  TaskDetailHeader,
  TaskDetailInfo,
  TaskStatusTimeline,
  TaskSubTasks,
} from "./_components";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ uuid: string }>;
}): Promise<Metadata> {
  const { uuid } = await params;

  return {
    title: "Task Details",
    description: `View task details, status timeline, information and subtasks for task ${uuid} in Scaleward.`,
    keywords: [
      "task details",
      "task management",
      "subtasks",
      "task timeline",
      "project tasks",
    ],
    alternates: {
      canonical: `/tasks/${uuid}`,
    },
  };
}

export default async function TaskPage({
  params,
}: {
  params: Promise<{ uuid: string }>;
}) {
  const { uuid } = await params;

  return (
    <PagesLayout>
      <div className="container py-6 space-y-6 flex-1 flex flex-col">
        <TaskDetailHeader taskUuid={uuid} />
        <TaskStatusTimeline taskUuid={uuid} />
        <TaskDetailInfo taskUuid={uuid} />
        <TaskSubTasks taskUuid={uuid} />
      </div>
    </PagesLayout>
  );
}
