export type StudyStatus = "idle" | "running" | "stopped";

export interface StudyItem {
  id: string;
  name: string;
  accumulatedMs: number;
  status: StudyStatus;
  startedAt: number | null;
}

export interface StudyState {
  items: StudyItem[];
}
