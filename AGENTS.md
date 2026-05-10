<!-- BEGIN:nextjs-agent-rules -->
# Next.js notes for agents

This project uses **Next.js App Router** (v16). Key things that differ from older Next.js:

- `"use client"` is required at the top of any component that uses hooks, Zustand, or React Query.
- Route groups like `(trustee)` and `(student)` are layout-only groupings — they don't appear in URLs.
- `redirect()` from `next/navigation` works inside server components and layout files; use `useRouter().push()` in client components.
- `params` and `searchParams` in page components are now async — always `await` them before use.
- There is no `pages/` directory — everything is under `app/`.

Read CLAUDE.md for full project context before making changes.
<!-- END:nextjs-agent-rules -->
