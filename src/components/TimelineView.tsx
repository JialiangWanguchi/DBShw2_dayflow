"use client";

import { ScheduleEntry, useDayFlow } from "@/context/DayFlowContext";
import Link from "next/link";

const HOUR_HEIGHT = 60; // px per hour
const START_HOUR = 6;
const END_HOUR = 23;
const TOTAL_HOURS = END_HOUR - START_HOUR;

const EVENT_COLORS = [
  "bg-violet-100 border-violet-300 text-violet-800",
  "bg-sky-100 border-sky-300 text-sky-800",
  "bg-rose-100 border-rose-300 text-rose-800",
  "bg-amber-100 border-amber-300 text-amber-800",
  "bg-emerald-100 border-emerald-300 text-emerald-800",
  "bg-fuchsia-100 border-fuchsia-300 text-fuchsia-800",
];

function getEventColor(index: number) {
  return EVENT_COLORS[index % EVENT_COLORS.length];
}

function formatHour(hour: number) {
  if (hour === 0) return "12 AM";
  if (hour === 12) return "12 PM";
  if (hour < 12) return `${hour} AM`;
  return `${hour - 12} PM`;
}

function formatTime(time: string) {
  const [h, m] = time.split(":");
  const hour = parseInt(h);
  const ampm = hour >= 12 ? "PM" : "AM";
  const display = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${display}:${m} ${ampm}`;
}

function timeToMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function getCurrentTimePosition(): number | null {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  if (hours < START_HOUR || hours >= END_HOUR) return null;
  return (hours - START_HOUR) * HOUR_HEIGHT + (minutes / 60) * HOUR_HEIGHT;
}

interface TimelineViewProps {
  date: string;
}

export default function TimelineView({ date }: TimelineViewProps) {
  const { getScheduleForDate, deleteScheduleEntry } = useDayFlow();
  const schedule = getScheduleForDate(date);
  const isToday = date === new Date().toISOString().split("T")[0];
  const currentTimePos = isToday ? getCurrentTimePosition() : null;

  return (
    <div className="rounded-2xl bg-white border border-zinc-100 shadow-sm overflow-hidden">
      {/* Timeline header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-100 bg-zinc-50/50">
        <h2 className="text-sm font-semibold text-zinc-700 uppercase tracking-wider">Timeline</h2>
        <Link
          href="/add?type=schedule"
          className="text-xs font-medium text-violet-600 hover:text-violet-700 transition-colors"
        >
          + Add event
        </Link>
      </div>

      {/* Timeline body */}
      <div className="relative overflow-y-auto max-h-[600px]" style={{ scrollbarGutter: "stable" }}>
        <div className="relative" style={{ height: TOTAL_HOURS * HOUR_HEIGHT }}>
          {/* Hour lines */}
          {Array.from({ length: TOTAL_HOURS + 1 }, (_, i) => {
            const hour = START_HOUR + i;
            return (
              <div
                key={hour}
                className="absolute left-0 right-0 flex items-start"
                style={{ top: i * HOUR_HEIGHT }}
              >
                <span className="w-16 pr-3 text-right text-xs text-zinc-400 -translate-y-1/2 flex-shrink-0">
                  {formatHour(hour)}
                </span>
                <div className="flex-1 border-t border-zinc-100" />
              </div>
            );
          })}

          {/* Current time indicator */}
          {currentTimePos !== null && (
            <div
              className="absolute left-14 right-0 z-20 flex items-center"
              style={{ top: currentTimePos }}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-red-500 -ml-1.5 flex-shrink-0" />
              <div className="flex-1 h-px bg-red-500" />
            </div>
          )}

          {/* Event blocks */}
          {schedule.map((entry, idx) => {
            const startMin = timeToMinutes(entry.time);
            const startFromView = startMin - START_HOUR * 60;
            const top = (startFromView / 60) * HOUR_HEIGHT;
            const height = Math.max((entry.duration / 60) * HOUR_HEIGHT, 28);

            if (startMin < START_HOUR * 60 || startMin >= END_HOUR * 60) return null;

            return (
              <div
                key={entry.id}
                className={`absolute left-18 right-3 rounded-lg border-l-3 px-3 py-1.5 z-10 group cursor-default transition-shadow hover:shadow-md ${getEventColor(idx)}`}
                style={{ top, height, minHeight: 28 }}
              >
                <div className="flex items-start justify-between gap-2 h-full">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate leading-tight">{entry.title}</p>
                    {height > 36 && (
                      <p className="text-xs opacity-70 mt-0.5">
                        {formatTime(entry.time)} · {entry.duration}min
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => deleteScheduleEntry(entry.id)}
                    className="opacity-0 group-hover:opacity-100 text-current/40 hover:text-red-600 transition-all flex-shrink-0 mt-0.5"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}

          {/* Empty state overlay */}
          {schedule.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-sm text-zinc-400">No events scheduled</p>
                <Link
                  href="/add?type=schedule"
                  className="text-sm text-violet-600 hover:underline mt-1 inline-block"
                >
                  Add your first event
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
