"use client";

import { useSyncExternalStore } from "react";
import { progressEvent, progressStorageKey } from "@/lib/course";

const emptyProgress = "[]";

function subscribe(callback: () => void) {
  window.addEventListener(progressEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(progressEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  return window.localStorage.getItem(progressStorageKey) ?? emptyProgress;
}

function getServerSnapshot() {
  return emptyProgress;
}

export function useCourseProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return JSON.parse(progress) as string[];
}

export function setCourseProgress(completed: string[]) {
  window.localStorage.setItem(progressStorageKey, JSON.stringify(completed));
  window.dispatchEvent(new Event(progressEvent));
}
