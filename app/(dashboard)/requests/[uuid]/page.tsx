import { useProjectStore } from "@/app/_store/useProjectStore";

export default async function RequestsPage({
  params,
}: {
  params: Promise<{ uuid: string }>;
}) {
  const { uuid } = await params;

  return (
    <div className="container py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Request ${uuid}</h1>
      </div>
    </div>
  );
}
