"use client";

import { PagesLayout } from "@layout";
import { LinkedRepositoriesView } from "../_components";

export default function LinkedRepositoriesPage() {
  return (
    <PagesLayout
      className="gap-4"
      title="Linked GitHub Repositories"
      description="View and manage GitHub repositories connected to your project."
    >
      <LinkedRepositoriesView />
    </PagesLayout>
  );
}

