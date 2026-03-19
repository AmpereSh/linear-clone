import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, onSnapshot, doc, setDoc, deleteDoc } from "firebase/firestore";
import { Issue } from "./types";
import { useAppStore } from "./store";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase only if config is present and app hasn't been initialized
const isConfigured = !!firebaseConfig.projectId;
const app = isConfigured ? (!getApps().length ? initializeApp(firebaseConfig) : getApp()) : null;
export const db = app ? getFirestore(app) : null;

/**
 * Strips all undefined values from an object before sending to Firestore
 */
export const cleanData = <T extends Record<string, any>>(obj: T): Partial<T> => {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined)
  ) as Partial<T>;
};

/**
 * Subscribes to the linear_issues collection and syncs with Zustand store
 */
export const subscribeToIssues = () => {
  if (!db) return () => {};

  return onSnapshot(collection(db, "linear_issues"), (snapshot) => {
    const issues: Issue[] = [];
    snapshot.forEach((doc) => {
      issues.push({ id: doc.id, ...doc.data() } as Issue);
    });
    
    // Sort array by 'order' or 'createdAt' if you want
    issues.sort((a, b) => a.order - b.order);
    
    useAppStore.setState({ issues });
  });
};
