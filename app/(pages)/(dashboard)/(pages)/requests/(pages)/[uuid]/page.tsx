import { RequestDetailHeader, RequestStatusTimeline } from "./_components";

export default async function RequestsPage({
  params,
}: {
  params: Promise<{ uuid: string }>;
}) {
  const { uuid } = await params;

  return (
    <div className="container py-6 space-y-6">
      <RequestDetailHeader requestUuid={uuid} />
      <RequestStatusTimeline requestUuid={uuid} />
    </div>
  );
}
