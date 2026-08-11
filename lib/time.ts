import type { StudyItem } from "@/types/study";

export function formatDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

export function computeElapsedMs(item: StudyItem, now: number = Date.now()): number {
  if (item.status === "running" && item.startedAt != null) {
    return item.accumulatedMs + (now - item.startedAt);
  }
  return item.accumulatedMs;
}
