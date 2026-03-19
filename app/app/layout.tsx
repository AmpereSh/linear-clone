"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { useKeyboard } from "@/hooks/useKeyboard";
import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { GlobalModals } from "./GlobalModals";
import { subscribeToIssues } from "@/lib/firebase";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  useKeyboard();
  const { darkMode } = useAppStore();

  // Sync theme
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (darkMode) {
        document.documentElement.removeAttribute('data-theme');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
      }
    }
  }, [darkMode]);

  // Wire Firebase real-time subscription (no-op if Firebase not configured)
  useEffect(() => {
    const unsubscribe = subscribeToIssues();
    return () => unsubscribe();
  }, []);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[var(--bg-app)] text-[var(--text-primary)]">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 bg-[var(--bg-app)]">
        <TopBar />
        <div className="flex-1 overflow-hidden relative">
          {children}
        </div>
      </main>
      <GlobalModals />
    </div>
  );
}
