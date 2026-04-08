"use client";

import { Note, useDayFlow } from "@/context/DayFlowContext";

export default function NoteCard({ note }: { note: Note }) {
  const { deleteNote } = useDayFlow();

  return (
    <div className="rounded-xl bg-amber-50 p-4 shadow-sm border border-amber-100 group transition-all hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-zinc-800 truncate">{note.title}</h3>
          <p className="mt-1 text-sm text-zinc-600 whitespace-pre-wrap">{note.content}</p>
          <p className="mt-2 text-xs text-zinc-400">{note.date}</p>
        </div>
        <button
          onClick={() => deleteNote(note.id)}
          className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-red-500 transition-all flex-shrink-0"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
