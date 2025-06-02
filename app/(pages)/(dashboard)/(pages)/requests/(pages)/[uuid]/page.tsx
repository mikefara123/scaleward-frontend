import { PagesLayout } from "@layout";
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
