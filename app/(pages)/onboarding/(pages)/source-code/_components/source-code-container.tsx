"use client";

import { ScrollArea } from "@components/ui";
import { GithubOption } from "./github-option";
import { ManualCollaboratorOption } from "./manual-collaborator-option";
import { UploadZipOption } from "./upload-zip-option";

export const SourceCodeContainer = () => {
  return (
    <div className="container mx-auto max-w-5xl overflow-hidden">
      <ScrollArea className="h-[calc(100vh-var(--header-height)-var(--onboarding-statusbar-height))] w-full py-8 px-4">
        <>
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Add Source Code</h1>
            <p className="text-gray-500">
              Choose one of the following methods to add your project source
              code.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            <UploadZipOption />
            <GithubOption />
            <ManualCollaboratorOption />
          </div>
        </>
      </ScrollArea>
    </div>
  );
};
