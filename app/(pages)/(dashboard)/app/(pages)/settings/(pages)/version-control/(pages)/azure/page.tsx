/**
 * Azure DevOps Integration Page
 * Coming soon feature
 */

import { Server } from "lucide-react";
import { ComingSoonTab } from "../../_components";

export default function AzurePage() {
  return (
    <ComingSoonTab
      provider="Azure DevOps"
      icon={Server}
      description="Integrate with Azure DevOps repositories and manage your source code with Azure integration. This feature will be available soon."
    />
  );
}
