"use client";

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Typography,
} from "@components/ui";
import {
  Sidebar,
  SidebarContent,
  SidebarGroupLabel,
  SidebarRail,
} from "@components/ui/sidebar";
import { useOnboardingStore } from "@store/useOnboardingStore";
import {
  Bot,
  Check,
  PanelRightOpen,
  Settings2,
  SquareTerminal,
} from "lucide-react";
import * as React from "react";
import { useState } from "react";
import { MetaDataOptions, OnboardingMetaData } from "../types";

const OnboardingDataList = ({
  data,
  title,
  isRequired = false,
}: {
  data: MetaDataOptions[];
  title: string;
  isRequired?: boolean;
}) => {
  if (data?.length === 0) return null;

  const iconMap = {
    project_name: Bot,
    project_description: Settings2,
    technology_stack: SquareTerminal,
  };
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{title}</SidebarGroupLabel>
      <SidebarMenu>
        {data?.map((item) => (
          <SidebarMenuItem key={item.title} className="border-b mx-2 py-3">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {iconMap[item.key as keyof typeof iconMap] &&
                    React.createElement(
                      iconMap[item.key as keyof typeof iconMap],
                      {
                        className: "size-4",
                      }
                    )}
                  <Typography variant="label_m_bold">{item.title}</Typography>
                  {isRequired && (
                    <Typography variant="label_m_bold" className="text-red-500">
                      *
                    </Typography>
                  )}
                </div>
                {item.is_collected && (
                  <Check className="size-4 text-green-500" />
                )}
              </div>
              <Typography variant="body_s_regular">
                {item.information}
              </Typography>
            </div>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
};

export function OnboardingSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const [isOpen, setIsOpen] = useState(true);
  const metaData = useOnboardingStore(
    (state) => state.metaData
  ) as OnboardingMetaData;

  const requiredData =
    metaData?.project_status?.collected_data?.meta_data?.collected_data
      ?.required;
  const optionalData =
    metaData?.project_status?.collected_data?.meta_data?.collected_data
      ?.optional;
  return (
    <Sidebar
      data-testid="onboarding-sidebar"
      collapsible="offcanvas"
      variant="sidebar"
      sidebarState={isOpen ? "expanded" : "collapsed"}
      side="right"
      className="top-[var(--header-height)] !h-[calc(100svh-var(--header-height))]"
      {...props}
    >
      <SidebarContent>
        <OnboardingDataList
          data={requiredData}
          title="Required Data"
          isRequired
        />
        <OnboardingDataList data={optionalData} title="Optional Data" />
      </SidebarContent>
      <SidebarRail onClick={() => setIsOpen(!isOpen)}>
        {!isOpen && (
          <Tooltip>
            <TooltipTrigger asChild>
              <PanelRightOpen className="size-7 absolute right-2 top-6 bg-sidebar text-primary-foreground rounded-tl-2xl rounded-bl-2xl p-1" />
            </TooltipTrigger>
            <TooltipContent side="left">Open Sidebar</TooltipContent>
          </Tooltip>
        )}
      </SidebarRail>
    </Sidebar>
  );
}
