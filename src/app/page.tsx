"use client";

import Link from "next/link";
import { useDayFlow } from "@/context/DayFlowContext";
import TaskItem from "@/components/TaskItem";
import ScheduleItem from "@/components/ScheduleItem";
import NoteCard from "@/components/NoteCard";

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function formatDisplayDate(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function HomePage() {
  const today = getToday();
  const { getTasksForDate, getNotesForDate, getScheduleForDate } = useDayFlow();

  const tasks = getTasksForDate(today);
  const notes = getNotesForDate(today);
  const schedule = getScheduleForDate(today);

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Today</h1>
        <p className="text-zinc-500 mt-1">{formatDisplayDate(today)}</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl bg-white p-4 shadow-sm border border-zinc-100 text-center">
          <p className="text-2xl font-bold text-zinc-900">{tasks.length}</p>
          <p className="text-xs text-zinc-500 mt-1">Tasks</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm border border-zinc-100 text-center">
          <p className="text-2xl font-bold text-emerald-600">{completedCount}</p>
          <p className="text-xs text-zinc-500 mt-1">Done</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm border border-zinc-100 text-center">
          <p className="text-2xl font-bold text-violet-600">{schedule.length}</p>
          <p className="text-xs text-zinc-500 mt-1">Events</p>
        </div>
      </div>

      {/* Schedule */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-zinc-800">Schedule</h2>
          <Link href="/add?type=schedule" className="text-sm text-violet-600 hover:text-violet-700 font-medium">
            + Add event
          </Link>
        </div>
        {schedule.length === 0 ? (
          <p className="text-sm text-zinc-400 bg-white rounded-xl p-6 text-center border border-zinc-100">
            No events scheduled for today.
          </p>
        ) : (
          <div className="space-y-2">
            {schedule.map((entry) => (
              <ScheduleItem key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </section>

      {/* Tasks */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-zinc-800">Tasks</h2>
          <Link href="/add?type=task" className="text-sm text-violet-600 hover:text-violet-700 font-medium">
            + Add task
          </Link>
        </div>
        {tasks.length === 0 ? (
          <p className="text-sm text-zinc-400 bg-white rounded-xl p-6 text-center border border-zinc-100">
            No tasks for today. <Link href="/add?type=task" className="text-violet-600 hover:underline">Add one?</Link>
          </p>
        ) : (
          <div className="space-y-2">
            {tasks.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </div>
        )}
      </section>

      {/* Notes */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-zinc-800">Notes</h2>
          <Link href="/add?type=note" className="text-sm text-violet-600 hover:text-violet-700 font-medium">
            + Add note
          </Link>
        </div>
        {notes.length === 0 ? (
          <p className="text-sm text-zinc-400 bg-white rounded-xl p-6 text-center border border-zinc-100">
            No notes for today.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {notes.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
