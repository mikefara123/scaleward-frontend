/**
 * GitLab Integration Page
 * Coming soon feature
 */

import { GitBranch } from "lucide-react";
import { ComingSoonTab } from "../../_components";

export default function GitLabPage() {
  return (
    <ComingSoonTab
      provider="GitLab"
      icon={GitBranch}
      description="Connect your GitLab repositories and manage your source code with GitLab integration. This feature will be available soon."
    />
  );
}
