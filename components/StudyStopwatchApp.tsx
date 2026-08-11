"use client";

import { useStudyStopwatches } from "@/hooks/useStudyStopwatches";
import { AddItemForm } from "@/components/AddItemForm";
import { StudyList } from "@/components/StudyList";

export function StudyStopwatchApp() {
  const { items, isAnyRunning, addItem, deleteItem, start, stop, resume } =
    useStudyStopwatches();

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 p-6">
      <h1 className="text-xl font-semibold text-gray-900">공부 스탑워치</h1>
      <AddItemForm onAdd={addItem} />
      <StudyList
        items={items}
        isAnyRunning={isAnyRunning}
        onStart={start}
        onStop={stop}
        onResume={resume}
        onDelete={deleteItem}
      />
    </main>
  );
}
