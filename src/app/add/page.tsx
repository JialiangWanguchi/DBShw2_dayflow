"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useDayFlow } from "@/context/DayFlowContext";

function getToday() {
  return new Date().toISOString().split("T")[0];
}

type FormType = "task" | "note" | "schedule";

export default function AddPage() {
  return (
    <Suspense>
      <AddPageInner />
    </Suspense>
  );
}

function AddPageInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addTask, addNote, addScheduleEntry } = useDayFlow();

  const initialType = (searchParams.get("type") as FormType) || "task";
  const [activeTab, setActiveTab] = useState<FormType>(initialType);

  // Task form
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState(getToday());
  const [taskPriority, setTaskPriority] = useState<"low" | "medium" | "high">("medium");

  // Note form
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [noteDate, setNoteDate] = useState(getToday());

  // Schedule form
  const [scheduleTitle, setScheduleTitle] = useState("");
  const [scheduleTime, setScheduleTime] = useState("09:00");
  const [scheduleDuration, setScheduleDuration] = useState(30);
  const [scheduleDate, setScheduleDate] = useState(getToday());

  const [showSuccess, setShowSuccess] = useState(false);

  function handleSubmitTask(e: React.FormEvent) {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    addTask({ title: taskTitle.trim(), date: taskDate, completed: false, priority: taskPriority });
    setTaskTitle("");
    flash();
  }

  function handleSubmitNote(e: React.FormEvent) {
    e.preventDefault();
    if (!noteTitle.trim()) return;
    addNote({ title: noteTitle.trim(), content: noteContent.trim(), date: noteDate });
    setNoteTitle("");
    setNoteContent("");
    flash();
  }

  function handleSubmitSchedule(e: React.FormEvent) {
    e.preventDefault();
    if (!scheduleTitle.trim()) return;
    addScheduleEntry({ title: scheduleTitle.trim(), time: scheduleTime, duration: scheduleDuration, date: scheduleDate });
    setScheduleTitle("");
    flash();
  }

  function flash() {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  }

  const tabs: { key: FormType; label: string }[] = [
    { key: "task", label: "Task" },
    { key: "note", label: "Note" },
    { key: "schedule", label: "Event" },
  ];

  const inputClass =
    "w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-shadow";
  const labelClass = "block text-sm font-medium text-zinc-700 mb-1.5";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Add New</h1>
        <p className="text-zinc-500 mt-1">Create a task, note, or schedule event</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-zinc-100 p-1 rounded-lg">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === tab.key
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-500 hover:text-zinc-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Success banner */}
      {showSuccess && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700 font-medium">
          Added successfully!
        </div>
      )}

      {/* Task form */}
      {activeTab === "task" && (
        <form onSubmit={handleSubmitTask} className="space-y-4 bg-white rounded-xl p-6 shadow-sm border border-zinc-100">
          <div>
            <label className={labelClass}>Task title</label>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="What needs to be done?"
              className={inputClass}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Date</label>
              <input
                type="date"
                value={taskDate}
                onChange={(e) => setTaskDate(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Priority</label>
              <select
                value={taskPriority}
                onChange={(e) => setTaskPriority(e.target.value as "low" | "medium" | "high")}
                className={inputClass}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
          >
            Add Task
          </button>
        </form>
      )}

      {/* Note form */}
      {activeTab === "note" && (
        <form onSubmit={handleSubmitNote} className="space-y-4 bg-white rounded-xl p-6 shadow-sm border border-zinc-100">
          <div>
            <label className={labelClass}>Title</label>
            <input
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="Note title"
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className={labelClass}>Content</label>
            <textarea
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Write your note..."
              rows={4}
              className={inputClass + " resize-none"}
            />
          </div>
          <div>
            <label className={labelClass}>Date</label>
            <input
              type="date"
              value={noteDate}
              onChange={(e) => setNoteDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
          >
            Add Note
          </button>
        </form>
      )}

      {/* Schedule form */}
      {activeTab === "schedule" && (
        <form onSubmit={handleSubmitSchedule} className="space-y-4 bg-white rounded-xl p-6 shadow-sm border border-zinc-100">
          <div>
            <label className={labelClass}>Event title</label>
            <input
              type="text"
              value={scheduleTitle}
              onChange={(e) => setScheduleTitle(e.target.value)}
              placeholder="Meeting, class, appointment..."
              className={inputClass}
              required
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Date</label>
              <input
                type="date"
                value={scheduleDate}
                onChange={(e) => setScheduleDate(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Time</label>
              <input
                type="time"
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Duration (min)</label>
              <input
                type="number"
                value={scheduleDuration}
                onChange={(e) => setScheduleDuration(Number(e.target.value))}
                min={5}
                step={5}
                className={inputClass}
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
          >
            Add Event
          </button>
        </form>
      )}

      {/* Quick link */}
      <button
        onClick={() => router.push(`/day/${getToday()}`)}
        className="w-full text-center text-sm text-zinc-400 hover:text-violet-600 transition-colors"
      >
        View today&apos;s plan &rarr;
      </button>
    </div>
  );
}
