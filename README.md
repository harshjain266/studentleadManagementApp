# Student Lead Management

A responsive intake board for tracking student inquiries built with Vite, React, TypeScript, Tailwind CSS, and Supabase. Use it to log leads, visualize conversion stats, and search or filter by status before routing them to the right program.

## Features

- Dashboard summarizing total, new, contacted, and enrolled leads.
- Lead table with search, status filter, and inline actions (edit/delete).
- Modal form for adding or editing lead details (contact info, program interest, notes).
- Supabase-backed persistence with supabase-js client and real-time-friendly schema.

## Tech stack & tooling

- **Frameworks**: Vite + React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: lucide-react
- **Backend**: Supabase (PostgreSQL + RLS)
- **Lint / typecheck**: ESLint + `tsc`

## Getting started

### Prerequisites

- Node.js 18+ (maintained LTS branch)
- npm (comes bundled with Node)
- Supabase CLI (optional for managing migrations)

### Install dependencies

```bash
npm install
```

### Environment variables

Create a `.env` or `.env.local` file with the following variables that point to your Supabase project:

```bash
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

The app uses these env vars via `import.meta.env` in `src/lib/supabase.ts` to instantiate the Supabase client.

### Supabase schema

The schema is defined in `supabase/migrations/20251227062124_create_student_leads_schema.sql`. It creates two tables:

| Table | Purpose |
| ----- | ------- |
| `leads` | Stores student contact info, status (`new`, `contacted`, `qualified`, `enrolled`, `lost`), source, program interest, and timestamps. |
| `activities` | Placeholder for lead-specific history (activity type, description, created_at). |

The migration also:

- Adds indexes on `leads.email`, `leads.status`, and `activities.lead_id`.
- Enables RLS while keeping permissive policies for demo use (adjust for production!).

Use the Supabase CLI (`supabase db push`) or dashboard SQL editor to apply this migration before running the app.

### Local development

```bash
npm run dev
```

Open `http://localhost:5173` (or the port printed in the terminal) to interact with the UI.

### Build & preview

```bash
npm run build
npm run preview
```

### Quality checks

- `npm run lint` – Run ESLint across the project.
- `npm run typecheck` – Run `tsc` against `tsconfig.app.json`.

## Project structure

```
├── src/
│   ├── App.tsx        # Entry component; wires dashboard, list, and form
│   ├── main.tsx       # Hydrates React and includes global styles
│   ├── components/    # UI primitives (Dashboard, LeadsList, LeadForm)
│   ├── lib/           # Supabase client helpers
│   └── types/         # Supabase database types
├── supabase/migrations/  # SQL schema + RLS policies
├── index.html         # Vite entry point
├── package.json       # Scripts + dependencies
└── tailwind.config.js # Tailwind setup
```

## Next steps

- 🧪 Add tests for the form validation and list filtering logic.
- 🔐 Replace the permissive RLS policies with scoped auth rules for production.
- 📦 Extend Supabase schema with teams or counselors for multi-user workflows.
