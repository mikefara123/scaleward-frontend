import { useProjectStore } from "@/app/_store/useProjectStore";

export default function RequestsPage({
  params: { uuid },
}: {
  params: { uuid: string };
}) {
  return (
    <div className="container py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Request ${uuid}</h1>
      </div>
    </div>
  );
}
