"use client";

import type { StudyItem } from "@/types/study";
import { StudyListItem } from "@/components/StudyListItem";

interface StudyListProps {
  items: StudyItem[];
  isAnyRunning: boolean;
  onStart: (id: string) => void;
  onStop: (id: string) => void;
  onResume: (id: string) => void;
  onDelete: (id: string) => void;
}

export function StudyList({
  items,
  isAnyRunning,
  onStart,
  onStop,
  onResume,
  onDelete,
}: StudyListProps) {
  if (items.length === 0) {
    return <p className="text-sm text-gray-500">아직 등록된 공부 항목이 없어요.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <StudyListItem
          key={item.id}
          item={item}
          isAnyRunning={isAnyRunning}
          onStart={onStart}
          onStop={onStop}
          onResume={onResume}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
