"use client";

import Link from "next/link";
import { useDayFlow } from "@/context/DayFlowContext";

function getWeekDates() {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 = Sunday
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7)); // go to Monday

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

export default function WeekPage() {
  const { getTasksForDate, getScheduleForDate, getNotesForDate } = useDayFlow();
  const weekDates = getWeekDates();

  const weekStats = weekDates.map((date) => {
    const tasks = getTasksForDate(date);
    const schedule = getScheduleForDate(date);
    const notes = getNotesForDate(date);
    const completed = tasks.filter((t) => t.completed).length;
    return { date, tasks: tasks.length, completed, events: schedule.length, notes: notes.length };
  });

  const totalTasks = weekStats.reduce((acc, d) => acc + d.tasks, 0);
  const totalCompleted = weekStats.reduce((acc, d) => acc + d.completed, 0);
  const totalEvents = weekStats.reduce((acc, d) => acc + d.events, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">This Week</h1>
        <p className="text-zinc-500 mt-1">
          {formatShortDate(weekDates[0]).month} {formatShortDate(weekDates[0]).date} &ndash;{" "}
          {formatShortDate(weekDates[6]).month} {formatShortDate(weekDates[6]).date}
        </p>
      </div>

      {/* Week summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl bg-white p-4 shadow-sm border border-zinc-100 text-center">
          <p className="text-2xl font-bold text-zinc-900">{totalTasks}</p>
          <p className="text-xs text-zinc-500 mt-1">Total Tasks</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm border border-zinc-100 text-center">
          <p className="text-2xl font-bold text-emerald-600">{totalCompleted}</p>
          <p className="text-xs text-zinc-500 mt-1">Completed</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm border border-zinc-100 text-center">
          <p className="text-2xl font-bold text-violet-600">{totalEvents}</p>
          <p className="text-xs text-zinc-500 mt-1">Events</p>
        </div>
      </div>

      {/* Day cards */}
      <div className="space-y-3">
        {weekStats.map((day) => {
          const { day: dayName, date } = formatShortDate(day.date);
          const today = isToday(day.date);
          return (
            <Link
              key={day.date}
              href={`/day/${day.date}`}
              className={`block rounded-xl p-4 shadow-sm border transition-all hover:shadow-md ${
                today
                  ? "bg-violet-50 border-violet-200 ring-2 ring-violet-300"
                  : "bg-white border-zinc-100"
              }`}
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
                      <strong className={today ? "text-violet-700" : "text-zinc-900"}>{day.tasks}</strong> tasks
                    </span>
                    {day.completed > 0 && (
                      <span className="text-emerald-600">
                        {day.completed} done
                      </span>
                    )}
                    {day.events > 0 && (
                      <span className="text-violet-600">
                        {day.events} events
                      </span>
                    )}
                    {day.notes > 0 && (
                      <span className="text-amber-600">
                        {day.notes} notes
                      </span>
                    )}
                  </div>
                </div>
                <svg className="h-5 w-5 text-zinc-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </div>
              {/* Progress bar */}
              {day.tasks > 0 && (
                <div className="mt-3 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all"
                    style={{ width: `${(day.completed / day.tasks) * 100}%` }}
                  />
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
