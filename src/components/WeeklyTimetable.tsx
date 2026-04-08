"use client";

import { useDayFlow, ScheduleEntry } from "@/context/DayFlowContext";

const HOUR_HEIGHT = 48;
const START_HOUR = 0;
const END_HOUR = 24;
const VISIBLE_START = 7;
const VISIBLE_END = 22;

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const EVENT_COLORS = [
  "bg-violet-200/80 border-violet-400 text-violet-900",
  "bg-sky-200/80 border-sky-400 text-sky-900",
  "bg-rose-200/80 border-rose-400 text-rose-900",
  "bg-amber-200/80 border-amber-400 text-amber-900",
  "bg-emerald-200/80 border-emerald-400 text-emerald-900",
  "bg-fuchsia-200/80 border-fuchsia-400 text-fuchsia-900",
  "bg-teal-200/80 border-teal-400 text-teal-900",
  "bg-orange-200/80 border-orange-400 text-orange-900",
];

function formatHour(hour: number) {
  if (hour === 0 || hour === 24) return "12 AM";
  if (hour === 12) return "12 PM";
  if (hour < 12) return `${hour} AM`;
  return `${hour - 12} PM`;
}

function timeToMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

interface WeeklyTimetableProps {
  weekDates: string[];
}

export default function WeeklyTimetable({ weekDates }: WeeklyTimetableProps) {
  const { getScheduleForDate } = useDayFlow();

  // Gather all events per day
  const dayEvents: ScheduleEntry[][] = weekDates.map((date) =>
    getScheduleForDate(date)
  );

  const totalHeight = (END_HOUR - START_HOUR) * HOUR_HEIGHT;
  const scrollToTop = (VISIBLE_START - START_HOUR) * HOUR_HEIGHT;

  const todayStr = new Date().toISOString().split("T")[0];

  // Color map: assign consistent colors per event title
  const colorMap = new Map<string, string>();
  let colorIdx = 0;
  dayEvents.flat().forEach((ev) => {
    if (!colorMap.has(ev.title)) {
      colorMap.set(ev.title, EVENT_COLORS[colorIdx % EVENT_COLORS.length]);
      colorIdx++;
    }
  });

  return (
    <div className="rounded-2xl bg-white border border-zinc-100 shadow-sm overflow-hidden">
      {/* Header with day labels */}
      <div className="grid border-b border-zinc-100 bg-zinc-50/50" style={{ gridTemplateColumns: "56px repeat(7, 1fr)" }}>
        <div className="p-2" />
        {weekDates.map((date, i) => {
          const isToday = date === todayStr;
          const dayNum = new Date(date + "T00:00:00").getDate();
          return (
            <div
              key={date}
              className={`py-2 px-1 text-center border-l border-zinc-100 ${
                isToday ? "bg-violet-50" : ""
              }`}
            >
              <p className={`text-xs font-medium ${isToday ? "text-violet-600" : "text-zinc-500"}`}>
                {DAY_LABELS[i]}
              </p>
              <p className={`text-sm font-bold ${isToday ? "text-violet-700" : "text-zinc-800"}`}>
                {dayNum}
              </p>
            </div>
          );
        })}
      </div>

      {/* Scrollable grid body */}
      <div
        className="overflow-y-auto"
        style={{ maxHeight: (VISIBLE_END - VISIBLE_START) * HOUR_HEIGHT }}
        ref={(el) => {
          if (el && el.scrollTop === 0) {
            el.scrollTop = scrollToTop;
          }
        }}
      >
        <div className="relative grid" style={{ gridTemplateColumns: "56px repeat(7, 1fr)", height: totalHeight }}>
          {/* Time labels column */}
          <div className="relative">
            {Array.from({ length: END_HOUR - START_HOUR }, (_, i) => {
              const hour = START_HOUR + i;
              return (
                <div
                  key={hour}
                  className="absolute right-0 left-0 flex items-start justify-end pr-2"
                  style={{ top: i * HOUR_HEIGHT }}
                >
                  <span className="text-[10px] text-zinc-400 -translate-y-1/2">
                    {formatHour(hour)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Day columns */}
          {weekDates.map((date, dayIdx) => {
            const events = dayEvents[dayIdx];
            const isToday = date === todayStr;
            return (
              <div
                key={date}
                className={`relative border-l border-zinc-100 ${isToday ? "bg-violet-50/30" : ""}`}
              >
                {/* Hour grid lines */}
                {Array.from({ length: END_HOUR - START_HOUR }, (_, i) => (
                  <div
                    key={i}
                    className="absolute left-0 right-0 border-t border-zinc-50"
                    style={{ top: i * HOUR_HEIGHT }}
                  />
                ))}

                {/* Half-hour lines */}
                {Array.from({ length: END_HOUR - START_HOUR }, (_, i) => (
                  <div
                    key={`half-${i}`}
                    className="absolute left-0 right-0 border-t border-zinc-50/50 border-dashed"
                    style={{ top: i * HOUR_HEIGHT + HOUR_HEIGHT / 2 }}
                  />
                ))}

                {/* Event blocks */}
                {events.map((ev) => {
                  const startMin = timeToMinutes(ev.time);
                  const top = ((startMin - START_HOUR * 60) / 60) * HOUR_HEIGHT;
                  const height = Math.max((ev.duration / 60) * HOUR_HEIGHT, 20);
                  const color = colorMap.get(ev.title) || EVENT_COLORS[0];

                  return (
                    <div
                      key={ev.id}
                      className={`absolute left-0.5 right-0.5 rounded border-l-2 px-1 py-0.5 z-10 overflow-hidden cursor-default ${color}`}
                      style={{ top, height, minHeight: 20 }}
                      title={`${ev.title} (${ev.duration}min)`}
                    >
                      <p className="text-[10px] font-semibold leading-tight truncate">{ev.title}</p>
                      {height > 28 && (
                        <p className="text-[9px] opacity-60 truncate">
                          {ev.time}
                        </p>
                      )}
                    </div>
                  );
                })}

                {/* Current time line */}
                {isToday && (() => {
                  const now = new Date();
                  const mins = now.getHours() * 60 + now.getMinutes();
                  const pos = ((mins - START_HOUR * 60) / 60) * HOUR_HEIGHT;
                  return (
                    <div className="absolute left-0 right-0 z-20" style={{ top: pos }}>
                      <div className="h-0.5 bg-red-500 w-full" />
                    </div>
                  );
                })()}
              </div>
            );
          })}

          {/* Horizontal hour lines spanning full width */}
          {Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => (
            <div
              key={`line-${i}`}
              className="absolute left-14 right-0 border-t border-zinc-100"
              style={{ top: i * HOUR_HEIGHT, gridColumn: "1 / -1", pointerEvents: "none" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
