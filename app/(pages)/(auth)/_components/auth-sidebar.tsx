"use client";

import { LogoTypo } from "@components/layout/_components/logo";
import { AnimatedShinyText, Typography } from "@components/ui";
import { Ripple } from "@components/ui/backgrounds";
import { cn } from "@lib/utils";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const prompts = [
  "Generate API documentation",
  "Fix security vulnerabilities",
  "Optimize database queries",
  "Write comprehensive tests",
  "Refactor legacy components",
  "Create user stories",
  "Analyze code quality",
  "Generate deployment scripts",
];

const AuthSidebar = () => {
  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const prompt = prompts[currentPrompt];

    if (isTyping) {
      // Typing animation
      if (displayText.length < prompt.length) {
        const timer = setTimeout(() => {
          setDisplayText(prompt.slice(0, displayText.length + 1));
        }, 100);
        return () => clearTimeout(timer);
      } else {
        // Pause before erasing
        const timer = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
        return () => clearTimeout(timer);
      }
    } else {
      // Erasing animation
      if (displayText.length > 0) {
        const timer = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 50);
        return () => clearTimeout(timer);
      } else {
        // Move to next prompt
        setCurrentPrompt((prev) => (prev + 1) % prompts.length);
        setIsTyping(true);
      }
    }
  }, [currentPrompt, displayText, isTyping]);

  return (
    <div
      className={cn(
        "sticky top-0 hidden h-calc(100vh - 2rem) overflow-hidden m-2 rounded-xl lg:flex lg:flex-col",
        "bg-gradient-to-t",
        "from-fuchsia-500 via-fuchsia-700 to-fuchsia-900",
        "dark:from-background dark:via-gray-800 dark:to-fuchsia-600"
      )}
    >
      <Ripple />

      {/* Center Content */}
      <div className="relative w-[450px] m-auto flex-1 flex flex-col gap-6 justify-center items-center">
        {/* Animated Input */}
        <div className="relative w-full flex justify-center">
          <LogoTypo className="absolute top-[-60px]" />
          <div className="flex justify-between w-full h-[62px] items-center gap-4 rounded-full bg-white px-4 py-4 shadow-xl">
            <div className="flex items-center gap-2">
              <Typography variant="body_m_regular" className="text-black">
                {displayText}
              </Typography>
              <div className="w-px h-5 bg-primary" />
            </div>
            <div className="size-10 bg-black rounded-full flex items-center justify-center">
              <ArrowRight className="size-5 text-white" />
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-pulse" />
        </div>
        <div className="absolute bottom-40 left-0">
          <Typography variant="title_01" className="font-bold" as="div">
            <AnimatedShinyText className="text-white/70 dark:text-white/60 via-white/80 flex flex-col gap-2">
              <span>Build</span>
              <span>Everything</span>
              <span>You Want</span>
            </AnimatedShinyText>
          </Typography>
        </div>
      </div>
    </div>
  );
};

export default AuthSidebar;
