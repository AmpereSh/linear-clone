"use client";

import { CreateIssueModal } from "@/components/issues/CreateIssueModal";
import { CommandPalette } from "@/components/command/CommandPalette";
import { IssueDetailPanel } from "@/components/issues/IssueDetailPanel";

export const GlobalModals = () => {
  return (
    <>
      <CreateIssueModal />
      <CommandPalette />
      <IssueDetailPanel />
    </>
  );
};
