"use client";

import { useState } from "react";
import Link from "next/link";
import { useDayFlow } from "@/context/DayFlowContext";
import TaskItem from "@/components/TaskItem";
import WeeklyTimetable from "@/components/WeeklyTimetable";

function getWeekDates() {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7));

  const days: string[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
}

function formatShortDate(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  return {
    day: date.toLocaleDateString("en-US", { weekday: "short" }),
    date: date.getDate(),
    month: date.toLocaleDateString("en-US", { month: "short" }),
  };
}

function isToday(dateStr: string) {
  return dateStr === new Date().toISOString().split("T")[0];
}

type ViewMode = "list" | "timetable";

export default function WeekPage() {
  const { getTasksForDate, getScheduleForDate, getNotesForDate } = useDayFlow();
  const weekDates = getWeekDates();
  const [expandedDays, setExpandedDays] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<ViewMode>("list");

  function toggleExpand(date: string) {
    setExpandedDays((prev) => {
      const next = new Set(prev);
      if (next.has(date)) {
        next.delete(date);
      } else {
        next.add(date);
      }
      return next;
    });
  }

  const weekStats = weekDates.map((date) => {
    const tasks = getTasksForDate(date);
    const schedule = getScheduleForDate(date);
    const notes = getNotesForDate(date);
    const completed = tasks.filter((t) => t.completed).length;
    return { date, tasks, taskCount: tasks.length, completed, events: schedule.length, notes: notes.length };
  });

  const totalTasks = weekStats.reduce((acc, d) => acc + d.taskCount, 0);
  const totalCompleted = weekStats.reduce((acc, d) => acc + d.completed, 0);
  const totalEvents = weekStats.reduce((acc, d) => acc + d.events, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">This Week</h1>
          <p className="text-zinc-500 mt-1">
            {formatShortDate(weekDates[0]).month} {formatShortDate(weekDates[0]).date} &ndash;{" "}
            {formatShortDate(weekDates[6]).month} {formatShortDate(weekDates[6]).date}
          </p>
        </div>
        {/* View toggle */}
        <div className="flex gap-1 bg-zinc-100 p-0.5 rounded-lg">
          <button
            onClick={() => setViewMode("list")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              viewMode === "list"
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-500 hover:text-zinc-700"
            }`}
          >
            List
          </button>
          <button
            onClick={() => setViewMode("timetable")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              viewMode === "timetable"
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-500 hover:text-zinc-700"
            }`}
          >
            Timetable
          </button>
        </div>
      </div>

      {/* Week summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-white p-3 shadow-sm border border-zinc-100 text-center">
          <p className="text-xl font-bold text-zinc-900">{totalTasks}</p>
          <p className="text-[11px] text-zinc-500">Total Tasks</p>
        </div>
        <div className="rounded-xl bg-white p-3 shadow-sm border border-zinc-100 text-center">
          <p className="text-xl font-bold text-emerald-600">{totalCompleted}</p>
          <p className="text-[11px] text-zinc-500">Completed</p>
        </div>
        <div className="rounded-xl bg-white p-3 shadow-sm border border-zinc-100 text-center">
          <p className="text-xl font-bold text-violet-600">{totalEvents}</p>
          <p className="text-[11px] text-zinc-500">Events</p>
        </div>
      </div>

      {/* TIMETABLE VIEW */}
      {viewMode === "timetable" && (
        <WeeklyTimetable weekDates={weekDates} />
      )}

      {/* LIST VIEW with expandable day cards */}
      {viewMode === "list" && (
        <div className="space-y-2">
          {weekStats.map((day) => {
            const { day: dayName, date } = formatShortDate(day.date);
            const today = isToday(day.date);
            const isExpanded = expandedDays.has(day.date);

            return (
              <div
                key={day.date}
                className={`rounded-xl shadow-sm border transition-all ${
                  today
                    ? "bg-violet-50 border-violet-200 ring-2 ring-violet-300"
                    : "bg-white border-zinc-100"
                }`}
              >
                {/* Compact header — clickable to expand */}
                <button
                  onClick={() => toggleExpand(day.date)}
                  className="w-full p-4 text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 text-center ${today ? "text-violet-700" : "text-zinc-600"}`}>
                        <p className="text-xs font-medium uppercase">{dayName}</p>
                        <p className="text-xl font-bold">{date}</p>
                      </div>
                      <div className="h-10 w-px bg-zinc-200" />
                      <div className="flex gap-4 text-sm">
                        <span className="text-zinc-500">
                          <strong className={today ? "text-violet-700" : "text-zinc-900"}>{day.taskCount}</strong> tasks
                        </span>
                        {day.completed > 0 && (
                          <span className="text-emerald-600">{day.completed} done</span>
                        )}
                        {day.events > 0 && (
                          <span className="text-violet-600">{day.events} events</span>
                        )}
                        {day.notes > 0 && (
                          <span className="text-amber-600">{day.notes} notes</span>
                        )}
                      </div>
                    </div>
                    <svg
                      className={`h-5 w-5 text-zinc-400 transition-transform duration-200 ${
                        isExpanded ? "rotate-90" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </div>
                  {/* Progress bar */}
                  {day.taskCount > 0 && (
                    <div className="mt-3 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all"
                        style={{ width: `${(day.completed / day.taskCount) * 100}%` }}
                      />
                    </div>
                  )}
                </button>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-zinc-100 pt-3 space-y-3">
                    {day.tasks.length === 0 ? (
                      <p className="text-sm text-zinc-400 text-center py-2">No tasks for this day.</p>
                    ) : (
                      <div className="space-y-2">
                        {day.tasks.map((task) => (
                          <TaskItem key={task.id} task={task} />
                        ))}
                      </div>
                    )}
                    <Link
                      href={`/day/${day.date}`}
                      className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg text-sm font-medium text-violet-600 bg-violet-50 hover:bg-violet-100 transition-colors"
                    >
                      View full day
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
