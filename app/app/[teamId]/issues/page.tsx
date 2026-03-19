"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { IssueList } from "@/components/issues/IssueList";

export default function IssuesPage() {
  const setView = useAppStore(state => state.setView);
  
  useEffect(() => {
    setView("list");
  }, [setView]);

  return <IssueList />;
}
