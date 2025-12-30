Project structure and notes

- src/app - Next.js App Router pages and layouts (primary routes).
  - /app/page.tsx - public home page
  - /app/auth - auth pages (login, signup) using `src/context/auth` client context
  - /app/employer - employer area (layout + dashboard + wrapped routes for contracts/onboard/workers)

- src/context - client auth context (`auth.tsx`) which now calls Next API routes `/api/auth/*` and persists session to localStorage

- components/ui - UI primitives (kept at project root `components/ui` for now; imports like `@/components/ui/*` are resolved via tsconfig)

- src/* - additional pages kept for developer convenience (e.g., `src/contracts/page.tsx`) — these are exposed to the app router at `/employer/*` via small wrappers under `src/app/employer/*`.

Notes & next steps
- You can (optionally) move `components/` into `src/components/` to keep everything under `src/`.
- Auth is backed by API routes which write to `data/users.json`. This is for demo only; replace with a real DB for production.
