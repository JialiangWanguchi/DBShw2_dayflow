"use client";

import Link from "next/link";
import { useDayFlow } from "@/context/DayFlowContext";
import TaskItem from "@/components/TaskItem";
import NoteCard from "@/components/NoteCard";
import TimelineView from "@/components/TimelineView";

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function formatDisplayDate(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function HomePage() {
  const today = getToday();
  const { getTasksForDate, getNotesForDate, getScheduleForDate } = useDayFlow();

  const tasks = getTasksForDate(today);
  const notes = getNotesForDate(today);
  const schedule = getScheduleForDate(today);

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingTasks = tasks.filter((t) => !t.completed);

  return (
    <div className="space-y-8">
      {/* Compact header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm text-zinc-400 font-medium">{getGreeting()}</p>
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight mt-0.5">
            {formatDisplayDate(today)}
          </h1>
        </div>
        <Link
          href={`/day/${today}`}
          className="text-sm text-violet-600 hover:text-violet-700 font-medium"
        >
          Full day view &rarr;
        </Link>
      </div>

      {/* TIMELINE — primary visual element */}
      <TimelineView date={today} />

      {/* Tasks section */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-zinc-800">Tasks</h2>
            {tasks.length > 0 && (
              <span className="text-xs font-medium text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-full">
                {completedCount}/{tasks.length} done
              </span>
            )}
          </div>
          <Link href="/add?type=task" className="text-sm text-violet-600 hover:text-violet-700 font-medium">
            + Add
          </Link>
        </div>
        {tasks.length === 0 ? (
          <p className="text-sm text-zinc-400 bg-white rounded-xl p-6 text-center border border-zinc-100">
            No tasks for today.{" "}
            <Link href="/add?type=task" className="text-violet-600 hover:underline">Add one?</Link>
          </p>
        ) : (
          <div className="space-y-2">
            {/* Show pending first, then completed */}
            {pendingTasks.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
            {tasks.filter((t) => t.completed).map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </div>
        )}
      </section>

      {/* Quick stats row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-white p-3 shadow-sm border border-zinc-100 text-center">
          <p className="text-xl font-bold text-zinc-900">{tasks.length}</p>
          <p className="text-[11px] text-zinc-500">Tasks</p>
        </div>
        <div className="rounded-xl bg-white p-3 shadow-sm border border-zinc-100 text-center">
          <p className="text-xl font-bold text-emerald-600">{completedCount}</p>
          <p className="text-[11px] text-zinc-500">Done</p>
        </div>
        <div className="rounded-xl bg-white p-3 shadow-sm border border-zinc-100 text-center">
          <p className="text-xl font-bold text-violet-600">{schedule.length}</p>
          <p className="text-[11px] text-zinc-500">Events</p>
        </div>
      </div>

      {/* Notes */}
      {notes.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-zinc-800">Notes</h2>
            <Link href="/add?type=note" className="text-sm text-violet-600 hover:text-violet-700 font-medium">
              + Add
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {notes.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        </section>
      )}

      {/* Week preview link */}
      <Link
        href="/week"
        className="block rounded-xl bg-zinc-900 p-4 text-center text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
      >
        View this week &rarr;
      </Link>
    </div>
  );
}
