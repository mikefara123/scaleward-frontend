"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Button,
} from "@/components/ui";
import { SquareKanban } from "lucide-react";
import { Project } from "@/dashboard/projects/types";
import { routes } from "@/constants/routes";
import Link from "next/link";
import useGetProjects from "@/dashboard/projects/hooks/useGetProjects";
const projectStatusColors: Record<Project["status"], string> = {
  active: "bg-green-100 text-green-800",
  paused: "bg-orange-100 text-orange-800",
  onboarding: "bg-blue-100 text-blue-800",
  created: "bg-gray-100 text-gray-800",
  pause_request: "bg-yellow-100 text-yellow-800",
};

export function UserProjects() {
  const { data, isLoading, error } = useGetProjects();
  const projects = data?.result || [];

  if (isLoading) {
    return <UserProjectsSkeleton />;
  }

  if (error) {
    return (
      <Card className="shadow-none">
        <CardHeader>
          <CardTitle>My Projects</CardTitle>
          <CardDescription>
            Projects you&apos;re contributing to
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-muted-foreground">
            Error loading projects. Please try again later.
          </div>
        </CardContent>
      </Card>
    );
  }

  if (projects.length === 0) {
    return (
      <Card className="shadow-none">
        <CardHeader>
          <CardTitle>My Projects</CardTitle>
          <CardDescription>
            Projects you&apos;re contributing to
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-muted-foreground">
            You are not contributing to any projects yet.
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">My Projects</CardTitle>
        <CardDescription className="text-muted-foreground">
          Projects you&apos;re contributing to
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project.uuid}
              className="border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex gap-2">
                  <SquareKanban size={32} />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{project.name}</h3>
                      <span
                        className={`text-xs px-2 py-1 rounded-full inline-flex items-center justify-center ${
                          projectStatusColors[project.status] || "bg-gray-100"
                        }`}
                      >
                        {project.status.replace("_", " ")}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {project.software_introduction}
                    </p>
                  </div>
                </div>
              </div>
              <Button asChild variant="outline" size="sm" className="shrink-0">
                <Link href={`${routes.projects}/${project.uuid}`}>
                  View Project
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function UserProjectsSkeleton() {
  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>My Projects</CardTitle>
        <CardDescription>Projects you&apos;re contributing to</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {Array(3)
            .fill(null)
            .map((_, i) => (
              <div
                key={i}
                className="border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-2 w-full">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <div className="h-5 w-40 bg-primary/10 animate-pulse rounded" />
                    <div className="h-5 w-16 bg-primary/10 animate-pulse rounded-full" />
                  </div>
                  <div className="h-4 w-full bg-primary/10 animate-pulse rounded" />
                  <div className="h-4 w-3/4 bg-primary/10 animate-pulse rounded" />
                </div>
                <div className="h-9 w-28 bg-primary/10 animate-pulse rounded" />
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
