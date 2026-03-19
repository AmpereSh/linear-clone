"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { BoardView } from "@/components/board/BoardView";

export default function BoardPage() {
  const setView = useAppStore(state => state.setView);
  
  useEffect(() => {
    setView("board");
  }, [setView]);

  return <BoardView />;
}
