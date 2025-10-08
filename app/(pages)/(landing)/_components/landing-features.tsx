import { Card, CardDescription, CardHeader, CardTitle } from "@components/ui";
import {
  BarChart3,
  CheckSquare,
  GitBranch,
  MessageSquare,
  Users,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: CheckSquare,
    title: "Task Management",
    description:
      "Create, assign, and track tasks with ease. Keep your team aligned and projects on schedule.",
  },
  {
    icon: GitBranch,
    title: "Request Tracking",
    description:
      "Manage feature requests, bug reports, and support tickets in one centralized location.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Work together seamlessly with real-time updates, comments, and file sharing capabilities.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description:
      "Make data-driven decisions with powerful analytics and customizable reporting tools.",
  },
  {
    icon: MessageSquare,
    title: "Communication Hub",
    description:
      "Built-in chat and notification system keeps everyone in the loop and informed.",
  },
  {
    icon: Zap,
    title: "Integrations",
    description:
      "Connect with your favorite tools including GitHub, Slack, and more to streamline workflows.",
  },
];

export function LandingFeatures() {
  return (
    <section id="features" className="container mx-auto py-20 md:py-28">
      <div className="flex flex-col items-center gap-4 text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          Everything You Need to Succeed
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Powerful features designed to help your team work smarter, not harder.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card key={feature.title}>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
