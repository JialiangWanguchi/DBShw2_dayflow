"use client";

import { Task, useDayFlow } from "@/context/DayFlowContext";

const priorityColors = {
  low: "bg-blue-100 text-blue-700",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-red-100 text-red-700",
};

export default function TaskItem({ task }: { task: Task }) {
  const { toggleTask, deleteTask } = useDayFlow();

  return (
    <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm border border-zinc-100 group transition-all hover:shadow-md">
      <button
        onClick={() => toggleTask(task.id)}
        className={`h-5 w-5 rounded-full border-2 flex-shrink-0 transition-colors ${
          task.completed
            ? "bg-emerald-500 border-emerald-500"
            : "border-zinc-300 hover:border-zinc-400"
        }`}
      >
        {task.completed && (
          <svg className="h-full w-full text-white p-0.5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
      </button>
      <span
        className={`flex-1 text-sm ${
          task.completed ? "line-through text-zinc-400" : "text-zinc-800"
        }`}
      >
        {task.title}
      </span>
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColors[task.priority]}`}>
        {task.priority}
      </span>
      <button
        onClick={() => deleteTask(task.id)}
        className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-red-500 transition-all"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
