/**
 * Coming Soon Tab Component
 * Displays coming soon message for GitLab and Azure integrations
 */

import { Card, CardContent } from "@components/ui/card";
import { Clock, LucideIcon } from "lucide-react";

type ComingSoonTabProps = {
  provider: string;
  icon: LucideIcon;
  description: string;
};

export function ComingSoonTab({
  provider,
  icon: Icon,
  description,
}: ComingSoonTabProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-16 text-center">
        <div className="relative">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Icon className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Clock className="h-4 w-4" />
          </div>
        </div>
        <h3 className="mt-6 text-xl font-semibold">{provider} Integration</h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-md">
          {description}
        </p>
        <div className="mt-6 rounded-lg bg-muted/50 px-4 py-2">
          <p className="text-xs font-medium text-muted-foreground">
            Coming Soon
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
