"use client";

import { ScrollArea, Typography } from "@components/ui";
import { routes } from "@constants/routes";
import { cn } from "@lib/utils";
import { usePathname } from "next/navigation";

type PagesLayoutProps = {
  children: React.ReactNode;
  className?: string;
  title?: string;
  headerActions?: React.ReactNode;
  description?: string;
};

export const PagesLayout = ({
  children,
  className,
  title,
  headerActions,
  description,
}: PagesLayoutProps) => {
  const pathname = usePathname();
  const isDashboard = pathname === routes.dashboard;

  return (
    <ScrollArea
      className={cn(
        "h-[calc(100vh-16px-var(--header-height))] @md:h-[calc(100vh-32px-48px-var(--header-height))]",
        isDashboard && "h-[calc(100vh-32px-var(--header-height))]"
      )}
    >
      <div
        className={cn(
          " mx-auto w-full overflow-hidden",
          // "@min-7xl:bg-purple-500 @min-6xl:bg-red-400  @min-5xl:bg-purple-300 @min-4xl:bg-purple-200 @min-3xl:bg-purple-100 @min-2xl:bg-purple-50",
          "@min-7xl:max-w-6xl @min-6xl:max-w-5xl @min-5xl:w-full @min-4xl:max-w-[50rem] @min-3xl:max-w-[45rem] @min-2xl:max-w-[40rem]",
          // "@min-md:bg-green-500 @max-md:bg-red-500 @max-sm:bg-yellow-400 @max-3xs:bg-blue-500",
          // "@min-md:max-w-full @max-md:w-full @max-sm:max-w-lg @max-3xs:max-w-md",
          className
        )}
      >
        {(title || headerActions) && (
          <div className="flex items-center justify-between my-4">
            <div className="flex flex-col gap-2">
              {title && <Typography variant="title_02">{title}</Typography>}
              {description && (
                <Typography variant="body_s_regular">{description}</Typography>
              )}
            </div>
            {headerActions}
          </div>
        )}

        {children}
      </div>
    </ScrollArea>
  );
};
