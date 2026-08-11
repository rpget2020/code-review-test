"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import type { StudyItem } from "@/types/study";
import { computeElapsedMs, formatDuration } from "@/lib/time";

interface StudyListItemProps {
  item: StudyItem;
  isAnyRunning: boolean;
  onStart: (id: string) => void;
  onStop: (id: string) => void;
  onResume: (id: string) => void;
  onDelete: (id: string) => void;
}

const REMOVE_ANIMATION_MS = 250;

export function StudyListItem({
  item,
  isAnyRunning,
  onStart,
  onStop,
  onResume,
  onDelete,
}: StudyListItemProps) {
  // Forces a re-render once per second while running so displayMs (derived below) ticks
  // forward; the counter itself also keys the time display to replay the tick-bump animation.
  const [tick, forceTick] = useReducer((n: number) => n + 1, 0);
  const [isRemoving, setIsRemoving] = useState(false);
  const removeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (item.status !== "running") return;
    const intervalId = setInterval(forceTick, 1000);
    return () => clearInterval(intervalId);
  }, [item.status, item.startedAt]);

  useEffect(() => {
    return () => {
      if (removeTimeoutRef.current) clearTimeout(removeTimeoutRef.current);
    };
  }, []);

  const displayMs = computeElapsedMs(item);

  const isRunning = item.status === "running";
  const isBlockedByOther = isAnyRunning && !isRunning;

  let actionLabel: string;
  let onAction: () => void;
  if (item.status === "idle") {
    actionLabel = "시작";
    onAction = () => onStart(item.id);
  } else if (item.status === "running") {
    actionLabel = "종료";
    onAction = () => onStop(item.id);
  } else {
    actionLabel = "재시작";
    onAction = () => onResume(item.id);
  }

  function handleDelete() {
    setIsRemoving(true);
    removeTimeoutRef.current = setTimeout(() => onDelete(item.id), REMOVE_ANIMATION_MS);
  }

  return (
    <li
      className={`flex items-center justify-between gap-3 overflow-hidden rounded border px-4 py-3 transition-colors duration-300 ${
        isRunning
          ? "animate-[pulse-glow_2s_ease-in-out_infinite] border-green-300 bg-green-50"
          : "border-gray-200 bg-white"
      } ${
        isRemoving
          ? "animate-[fade-shrink-out_250ms_ease-in_forwards]"
          : "animate-[fade-slide-in_300ms_ease-out]"
      }`}
    >
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 truncate text-sm font-medium text-gray-900">
          {isRunning && (
            <span className="inline-block h-2 w-2 shrink-0 animate-pulse rounded-full bg-green-500" />
          )}
          {item.name}
        </p>
        <p
          key={tick}
          className={`font-mono text-lg tabular-nums text-gray-700 ${
            isRunning ? "animate-[tick-bump_350ms_ease-out]" : ""
          }`}
        >
          {formatDuration(displayMs)}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onAction}
          disabled={isBlockedByOther || isRemoving}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white transition-transform duration-150 hover:enabled:scale-105 active:enabled:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {actionLabel}
        </button>
        <button
          type="button"
          onClick={handleDelete}
          disabled={isRemoving}
          className="rounded border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-600 transition-transform duration-150 hover:enabled:scale-105 hover:enabled:bg-gray-100 active:enabled:scale-95 disabled:opacity-40"
        >
          삭제
        </button>
      </div>
    </li>
  );
}
