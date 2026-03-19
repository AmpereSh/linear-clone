"use client";

import { useEffect } from 'react';
import { useAppStore } from '@/lib/store';

export const useKeyboard = () => {
  const openCreateModal = useAppStore(state => state.openCreateModal);
  const closeCreateModal = useAppStore(state => state.closeCreateModal);
  const toggleCommandPalette = useAppStore(state => state.toggleCommandPalette);
  const toggleSidebar = useAppStore(state => state.toggleSidebar);
  const setView = useAppStore(state => state.setView);
  const selectIssue = useAppStore(state => state.selectIssue);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      const activeElement = document.activeElement as HTMLElement;
      const isInput =
        activeElement.tagName === 'INPUT' ||
        activeElement.tagName === 'TEXTAREA' ||
        activeElement.isContentEditable;

      if (e.key === 'Escape') {
        closeCreateModal();
        selectIssue(null);
        if (useAppStore.getState().isCommandPaletteOpen) toggleCommandPalette();
        return;
      }

      if (isInput) return;

      if (e.key === 'c') {
        e.preventDefault();
        openCreateModal();
      } else if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggleCommandPalette();
      } else if (e.key === 'b' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggleSidebar();
      } else if (e.key === '1') {
        setView('list');
      } else if (e.key === '2') {
        setView('board');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openCreateModal, closeCreateModal, toggleCommandPalette, setView, toggleSidebar, selectIssue]);
};
