"use client";

import { Button } from "@components/ui";
import { ArrowRight } from "lucide-react";
import { motion, useAnimation } from "motion/react";
import Link from "next/link";
import { useEffect } from "react";

type NextStepButtonProps = {
  isCurrentStepCompleted: boolean;
  nextStepLink: string;
  nextStepTitle: string;
};

export function NextStepButton({
  isCurrentStepCompleted,
  nextStepLink,
  nextStepTitle,
}: NextStepButtonProps) {
  const textAnimation = useAnimation();

  useEffect(() => {
    if (isCurrentStepCompleted) {
      textAnimation.start({
        opacity: [0, 1],
        y: [10, 0],
        transition: { duration: 0.5 },
      });
    }
  }, [isCurrentStepCompleted, textAnimation]);

  if (!isCurrentStepCompleted) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 z-10"
    >
      <Button asChild className="gap-2 shadow-md" variant="secondary">
        <Link href={nextStepLink}>
          <span>Continue to</span>
          <motion.span animate={textAnimation} className="font-medium">
            {nextStepTitle}
          </motion.span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </motion.div>
  );
}
