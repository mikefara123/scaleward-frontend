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
import { useGetTermsData } from "../_hooks";

export const TermsAndConditionsDialog = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="text-primary underline hover:no-underline"
        >
          terms and conditions
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <>
          <DialogHeader>
            <DialogTitle>Terms and Conditions</DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-[calc(80vh-300px)]">
            <TermsAndConditionsDialogContent />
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

const TermsAndConditionsDialogContent = () => {
  const { data: termsData, isPending } = useGetTermsData();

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
        <h3 className="text-lg font-semibold mb-2">Terms of Service</h3>
        <div className="text-sm text-muted-foreground space-y-2">
          <p>
            <Markdown>{termsData?.content}</Markdown>
          </p>
        </div>
      </div>
    </div>
  );
};
