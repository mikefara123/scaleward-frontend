"use client";

import { DashboardHeader } from "./dashboard-header";

type Props = {
  hideNavUser?: boolean;
  hideProjectSwitch?: boolean;
  hideLogo?: boolean;
};

export function Header({
  hideProjectSwitch = false,
  hideNavUser = false,
  hideLogo = false,
}: Props) {
  return (
    <DashboardHeader
      hideProjectChip={hideProjectSwitch}
      hideProfile={hideNavUser}
      hideLogo={hideLogo}
    />
  );
}
