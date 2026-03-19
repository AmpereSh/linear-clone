"use client";

import { useAppStore } from '@/lib/store';
import { Issue } from '@/lib/types';
import { db, cleanData } from '@/lib/firebase';
import { doc, setDoc, deleteDoc, updateDoc } from 'firebase/firestore';

export const useIssues = () => {
  const addIssueStore = useAppStore(state => state.addIssue);
  const updateIssueStore = useAppStore(state => state.updateIssue);
  const deleteIssueStore = useAppStore(state => state.deleteIssue);

  const createIssue = async (issue: Omit<Issue, "id" | "identifier" | "createdAt" | "updatedAt" | "order">) => {
    const issues = useAppStore.getState().issues;
    const maxNum = issues.reduce((max, i) => {
      const num = parseInt(i.identifier.split("-")[1] ?? "0", 10);
      return num > max ? num : max;
    }, 0);
    const identifier = `ENG-${maxNum + 1}`;
    const newIssue: Partial<Issue> = {
      ...issue,
      identifier,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      order: issues.length,
    };
    
    // Optimistic UI
    const id = addIssueStore(newIssue);
    newIssue.id = id;

    if (db) {
      try {
        await setDoc(doc(db, "linear_issues", id), cleanData(newIssue));
      } catch (err) {
        console.error("Failed to sync issue creation", err);
      }
    }
    return id;
  };

  const updateIssue = async (id: string, patch: Partial<Issue>) => {
    patch.updatedAt = Date.now();
    updateIssueStore(id, patch);
    if (db) {
      try {
        await updateDoc(doc(db, "linear_issues", id), cleanData(patch));
      } catch (err) {
        console.error("Failed to sync issue update", err);
      }
    }
  };

  const deleteIssue = async (id: string) => {
    deleteIssueStore(id);
    if (db) {
      try {
        await deleteDoc(doc(db, "linear_issues", id));
      } catch (err) {
        console.error("Failed to sync issue deletion", err);
      }
    }
  };

  return { createIssue, updateIssue, deleteIssue };
};
