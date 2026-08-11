"use client";

import { useEffect, useReducer } from "react";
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

export function StudyListItem({
  item,
  isAnyRunning,
  onStart,
  onStop,
  onResume,
  onDelete,
}: StudyListItemProps) {
  // Forces a re-render once per second while running so displayMs (derived below) ticks forward.
  const [, forceTick] = useReducer((n: number) => n + 1, 0);

  useEffect(() => {
    if (item.status !== "running") return;
    const intervalId = setInterval(forceTick, 1000);
    return () => clearInterval(intervalId);
  }, [item.status, item.startedAt]);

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

  return (
    <li
      className={`flex items-center justify-between gap-3 rounded border px-4 py-3 ${
        isRunning ? "border-green-300 bg-green-50" : "border-gray-200 bg-white"
      }`}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-gray-900">{item.name}</p>
        <p className="font-mono text-lg tabular-nums text-gray-700">
          {formatDuration(displayMs)}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onAction}
          disabled={isBlockedByOther}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {actionLabel}
        </button>
        <button
          type="button"
          onClick={() => onDelete(item.id)}
          className="rounded border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100"
        >
          삭제
        </button>
      </div>
    </li>
  );
}
