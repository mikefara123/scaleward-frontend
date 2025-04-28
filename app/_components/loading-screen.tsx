import { cn } from "@lib/utils";
import { Spinner } from "@components/ui/spinner";

const LoadingScreen = ({
  wrapperClassName,
  spinnerClassName,
}: {
  wrapperClassName?: string;
  spinnerClassName?: string;
}) => {
  return (
    <div
      className={cn(
        "flex h-screen w-screen items-center justify-center",
        wrapperClassName
      )}
    >
      <Spinner className={cn("size-10", spinnerClassName)} />
    </div>
  );
};

export default LoadingScreen;
