"use client";

import { useEffect, useRef, useState } from "react";
import type { StudyItem } from "@/types/study";
import { loadState, saveState } from "@/lib/storage";

export function useStudyStopwatches() {
  const [items, setItems] = useState<StudyItem[]>([]);
  const isFirstPersistRef = useRef(true);

  useEffect(() => {
    const loaded = loadState();
    // One-time sync from localStorage after hydration; reading it during render/init
    // would mismatch the server-rendered (window-less) markup.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (loaded) setItems(loaded.items);
  }, []);

  useEffect(() => {
    if (isFirstPersistRef.current) {
      isFirstPersistRef.current = false;
      return;
    }
    saveState({ items });
  }, [items]);

  const isAnyRunning = items.some((i) => i.status === "running");

  function addItem(name: string) {
    const trimmed = name.trim();
    if (!trimmed) return;
    setItems((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: trimmed,
        accumulatedMs: 0,
        status: "idle",
        startedAt: null,
      },
    ]);
  }

  function deleteItem(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function start(id: string) {
    setItems((prev) => {
      if (prev.some((i) => i.status === "running")) return prev;
      return prev.map((i) =>
        i.id === id ? { ...i, status: "running", startedAt: Date.now() } : i
      );
    });
  }

  function stop(id: string) {
    setItems((prev) =>
      prev.map((i) => {
        if (i.id !== id || i.status !== "running" || i.startedAt == null) return i;
        const elapsed = Date.now() - i.startedAt;
        return {
          ...i,
          status: "stopped",
          accumulatedMs: i.accumulatedMs + elapsed,
          startedAt: null,
        };
      })
    );
  }

  function resume(id: string) {
    start(id);
  }

  return { items, isAnyRunning, addItem, deleteItem, start, stop, resume };
}
