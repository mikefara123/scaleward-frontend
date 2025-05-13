import {
  RequestAttachments,
  RequestDetailHeader,
  RequestStatusTimeline,
  RequestTasksKanban,
} from "./_components";

export default async function RequestsPage({
  params,
}: {
  params: Promise<{ uuid: string }>;
}) {
  const { uuid } = await params;

  return (
    <div className="container py-6 space-y-6 flex-1 flex flex-col">
      <RequestDetailHeader requestUuid={uuid} />
      <RequestStatusTimeline requestUuid={uuid} />
      <RequestAttachments requestUuid={uuid} />
      <RequestTasksKanban requestUuid={uuid} />
    </div>
  );
}
