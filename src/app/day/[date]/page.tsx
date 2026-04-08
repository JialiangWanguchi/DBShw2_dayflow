"use client";

import Link from "next/link";
import { use } from "react";
import { useDayFlow } from "@/context/DayFlowContext";
import TaskItem from "@/components/TaskItem";
import ScheduleItem from "@/components/ScheduleItem";
import NoteCard from "@/components/NoteCard";

function formatDisplayDate(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getAdjacentDates(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  const prev = new Date(date);
  prev.setDate(prev.getDate() - 1);
  const next = new Date(date);
  next.setDate(next.getDate() + 1);
  return {
    prev: prev.toISOString().split("T")[0],
    next: next.toISOString().split("T")[0],
  };
}

function isToday(dateStr: string) {
  return dateStr === new Date().toISOString().split("T")[0];
}

export default function DayPage({ params }: { params: Promise<{ date: string }> }) {
  const { date } = use(params);
  const { getTasksForDate, getNotesForDate, getScheduleForDate } = useDayFlow();

  const tasks = getTasksForDate(date);
  const notes = getNotesForDate(date);
  const schedule = getScheduleForDate(date);
  const { prev, next } = getAdjacentDates(date);

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="space-y-8">
      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href={`/day/${prev}`}
          className="flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Previous
        </Link>
        {!isToday(date) && (
          <Link
            href={`/day/${new Date().toISOString().split("T")[0]}`}
            className="text-sm text-violet-600 hover:text-violet-700 font-medium"
          >
            Go to today
          </Link>
        )}
        <Link
          href={`/day/${next}`}
          className="flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          Next
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </Link>
      </div>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">
          {isToday(date) ? "Today" : formatDisplayDate(date)}
        </h1>
        {isToday(date) && <p className="text-zinc-500 mt-1">{formatDisplayDate(date)}</p>}
      </div>

      {/* Stats bar */}
      <div className="flex gap-6 text-sm">
        <span className="text-zinc-500">
          <strong className="text-zinc-900">{tasks.length}</strong> tasks
        </span>
        <span className="text-zinc-500">
          <strong className="text-emerald-600">{completedCount}</strong> done
        </span>
        <span className="text-zinc-500">
          <strong className="text-violet-600">{schedule.length}</strong> events
        </span>
        <span className="text-zinc-500">
          <strong className="text-amber-600">{notes.length}</strong> notes
        </span>
      </div>

      {/* Schedule */}
      <section>
        <h2 className="text-lg font-semibold text-zinc-800 mb-3">Schedule</h2>
        {schedule.length === 0 ? (
          <p className="text-sm text-zinc-400 bg-white rounded-xl p-6 text-center border border-zinc-100">
            No events.{" "}
            <Link href={`/add?type=schedule`} className="text-violet-600 hover:underline">Add one?</Link>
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
        <h2 className="text-lg font-semibold text-zinc-800 mb-3">Tasks</h2>
        {tasks.length === 0 ? (
          <p className="text-sm text-zinc-400 bg-white rounded-xl p-6 text-center border border-zinc-100">
            No tasks.{" "}
            <Link href={`/add?type=task`} className="text-violet-600 hover:underline">Add one?</Link>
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
        <h2 className="text-lg font-semibold text-zinc-800 mb-3">Notes</h2>
        {notes.length === 0 ? (
          <p className="text-sm text-zinc-400 bg-white rounded-xl p-6 text-center border border-zinc-100">
            No notes.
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
