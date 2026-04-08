@AGENTS.md

# DayFlow - Day Planner

A personal day planner for managing tasks, notes, and schedule events. Built with Next.js 16 (App Router) + Tailwind CSS v4.

## Pages

1. **`/`** (Home/Today) - Shows today's tasks, schedule, and notes with quick stats
2. **`/add`** - Form page to create tasks, notes, or schedule events (tabbed UI)
3. **`/day/[date]`** - Dynamic route for any specific day with prev/next navigation
4. **`/week`** - Week overview showing Mon-Sun with task counts and progress bars
5. **`/notes`** - All notes view with search/filter, grouped by date

## Data Model (client-side state via React Context)

- **Task**: `{ id, title, date, completed, priority: "low"|"medium"|"high" }`
- **Note**: `{ id, title, content, date }`
- **ScheduleEntry**: `{ id, title, time, duration, date }`

All data lives in memory via `DayFlowContext` and resets on page refresh.

## Style

- Clean, minimal design with zinc color palette
- Violet accents for interactive elements
- Amber tones for notes
- Emerald for completed/success states
- Rounded cards with subtle shadows and borders
- Geist font family

## Key Files

- `src/context/DayFlowContext.tsx` - All state management
- `src/components/Nav.tsx` - Shared navigation bar
- `src/components/TaskItem.tsx` - Task display with toggle/delete
- `src/components/ScheduleItem.tsx` - Schedule entry display
- `src/components/NoteCard.tsx` - Note card display
- `src/app/layout.tsx` - Root layout with nav and provider

## Commands

- `npm run dev` - Start development server
- `npm run build` - Production build
- `npm run lint` - Run ESLint
