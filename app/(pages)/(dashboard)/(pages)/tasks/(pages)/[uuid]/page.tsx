import {
  TaskDetailHeader,
  TaskStatusTimeline,
  TaskDetailInfo,
  TaskSubTasks,
} from "./_components";

export default async function TaskPage({
  params,
}: {
  params: Promise<{ uuid: string }>;
}) {
  const { uuid } = await params;

  return (
    <div className="container py-6 space-y-6 flex-1 flex flex-col">
      <TaskDetailHeader taskUuid={uuid} />
      <TaskStatusTimeline taskUuid={uuid} />
      <TaskDetailInfo taskUuid={uuid} />
      <TaskSubTasks taskUuid={uuid} />
    </div>
  );
}
