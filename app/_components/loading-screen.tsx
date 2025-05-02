"use client";

import { Spinner } from "@components/ui/spinner";
import { cn } from "@lib/utils";
import { motion, useAnimation } from "motion/react";
import { useEffect } from "react";

const LoadingScreen = ({
  wrapperClassName,
  spinnerClassName,
  text,
}: {
  wrapperClassName?: string;
  spinnerClassName?: string;
  text?: string;
}) => {
  const threeDotAnimation = useAnimation();
  useEffect(() => {
    threeDotAnimation.start({
      opacity: [1, 0],
      transition: { duration: 1, repeat: Infinity },
    });
  }, [threeDotAnimation]);
  return (
    <div
      className={cn(
        "flex flex-col gap-4 h-screen w-screen items-center justify-center",
        wrapperClassName
      )}
    >
      <Spinner className={cn("size-10", spinnerClassName)} />
      {text && (
        <span className="text-md text-muted-foreground">
          <motion.span animate={threeDotAnimation}>{text}</motion.span>
        </span>
      )}
    </div>
  );
};

export default LoadingScreen;
