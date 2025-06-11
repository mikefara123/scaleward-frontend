import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tasks | Scaleward",
  description:
    "View and manage your assigned tasks, track progress, and collaborate with team members on project deliverables.",
  keywords: [
    "tasks",
    "task management",
    "project tasks",
    "assignment",
    "progress tracking",
    "team collaboration",
  ],
};

export default function TasksPage() {
  return (
    <div className="container py-6">
      <h1 className="text-2xl font-bold mb-6">Tasks</h1>
      <div className="grid gap-4">{/* Task content will go here */}</div>
    </div>
  );
}
