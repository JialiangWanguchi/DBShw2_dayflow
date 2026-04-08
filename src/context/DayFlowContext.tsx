"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export interface Task {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
  priority: "low" | "medium" | "high";
}

export interface Note {
  id: string;
  content: string;
  date: string; // YYYY-MM-DD
  title: string;
}

export interface ScheduleEntry {
  id: string;
  title: string;
  time: string; // HH:MM
  duration: number; // minutes
  date: string; // YYYY-MM-DD
}

interface DayFlowContextType {
  tasks: Task[];
  notes: Note[];
  schedule: ScheduleEntry[];
  addTask: (task: Omit<Task, "id">) => void;
  addNote: (note: Omit<Note, "id">) => void;
  addScheduleEntry: (entry: Omit<ScheduleEntry, "id">) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  deleteNote: (id: string) => void;
  deleteScheduleEntry: (id: string) => void;
  getTasksForDate: (date: string) => Task[];
  getNotesForDate: (date: string) => Note[];
  getScheduleForDate: (date: string) => ScheduleEntry[];
}

const DayFlowContext = createContext<DayFlowContextType | undefined>(undefined);

function generateId() {
  return Math.random().toString(36).substring(2, 11);
}

export function DayFlowProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [schedule, setSchedule] = useState<ScheduleEntry[]>([]);

  const addTask = (task: Omit<Task, "id">) => {
    setTasks((prev) => [...prev, { ...task, id: generateId() }]);
  };

  const addNote = (note: Omit<Note, "id">) => {
    setNotes((prev) => [...prev, { ...note, id: generateId() }]);
  };

  const addScheduleEntry = (entry: Omit<ScheduleEntry, "id">) => {
    setSchedule((prev) => [...prev, { ...entry, id: generateId() }]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const deleteScheduleEntry = (id: string) => {
    setSchedule((prev) => prev.filter((s) => s.id !== id));
  };

  const getTasksForDate = (date: string) =>
    tasks.filter((t) => t.date === date);

  const getNotesForDate = (date: string) =>
    notes.filter((n) => n.date === date);

  const getScheduleForDate = (date: string) =>
    schedule
      .filter((s) => s.date === date)
      .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <DayFlowContext.Provider
      value={{
        tasks,
        notes,
        schedule,
        addTask,
        addNote,
        addScheduleEntry,
        toggleTask,
        deleteTask,
        deleteNote,
        deleteScheduleEntry,
        getTasksForDate,
        getNotesForDate,
        getScheduleForDate,
      }}
    >
      {children}
    </DayFlowContext.Provider>
  );
}

export function useDayFlow() {
  const context = useContext(DayFlowContext);
  if (!context) {
    throw new Error("useDayFlow must be used within a DayFlowProvider");
  }
  return context;
}
