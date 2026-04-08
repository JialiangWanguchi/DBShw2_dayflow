"use client";

import { ScheduleEntry, useDayFlow } from "@/context/DayFlowContext";

function formatTime(time: string) {
  const [h, m] = time.split(":");
  const hour = parseInt(h);
  const ampm = hour >= 12 ? "PM" : "AM";
  const display = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${display}:${m} ${ampm}`;
}

export default function ScheduleItem({ entry }: { entry: ScheduleEntry }) {
  const { deleteScheduleEntry } = useDayFlow();

  return (
    <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm border border-zinc-100 group transition-all hover:shadow-md">
      <div className="text-right w-20 flex-shrink-0">
        <p className="text-sm font-semibold text-zinc-900">{formatTime(entry.time)}</p>
        <p className="text-xs text-zinc-400">{entry.duration} min</p>
      </div>
      <div className="w-px h-10 bg-violet-300 flex-shrink-0" />
      <p className="flex-1 text-sm text-zinc-700">{entry.title}</p>
      <button
        onClick={() => deleteScheduleEntry(entry.id)}
        className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-red-500 transition-all"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
