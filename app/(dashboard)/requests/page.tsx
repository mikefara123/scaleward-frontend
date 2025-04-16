"use client";
import { useProjectStore } from "@/app/_store/useProjectStore";
import { CreateRequestDialog } from "./components/create-request-dialog";
import useGetRequests from "./hooks/useGetRequests";

export default function RequestsPage() {
  const { activeProject } = useProjectStore();
  const { data: requests, isLoading } = useGetRequests({
    project__uuid: activeProject?.uuid,
    offset: 0,
    limit: 10,
  });

  console.log(requests);
  if (activeProject)
    return (
      <div className="container py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Requests</h1>
          <CreateRequestDialog project={activeProject} />
        </div>
        <div className="grid gap-4">{/* Request list will go here */}</div>
      </div>
    );
}
