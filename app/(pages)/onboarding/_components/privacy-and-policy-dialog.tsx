import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  ScrollArea,
  Skeleton,
} from "@components/ui";
import Markdown from "react-markdown";
import { useGetPrivacyData } from "../_hooks";

export const PrivacyAndPolicyDialog = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="text-primary underline hover:no-underline"
        >
          privacy and policy
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <>
          <DialogHeader>
            <DialogTitle>Privacy and Policy</DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-[calc(80vh-300px)]">
            <PrivacyAndPolicyDialogContent />
          </ScrollArea>
          <div className="flex justify-end">
            <DialogTrigger asChild>
              <Button>Close</Button>
            </DialogTrigger>
          </div>
        </>
      </DialogContent>
    </Dialog>
  );
};

const PrivacyAndPolicyDialogContent = () => {
  const { data: privacyData, isPending } = useGetPrivacyData();

  if (isPending)
    return (
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>
    );

  return (
    <div>
      <div>
        <h3 className="text-lg font-semibold mb-2">Privacy Policy</h3>
        <div className="text-sm text-muted-foreground space-y-2">
          <p>
            <Markdown>{privacyData?.content}</Markdown>
          </p>
        </div>
      </div>
    </div>
  );
};
