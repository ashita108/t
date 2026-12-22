# Project memory

## Product intent & audience

- App tracks fines/violations with uploads; currently a local, browser-storage-based tool the user wants live and shareable via a public link.
- User goal at this stage: deployment/publishing rather than new features.

## Brand personality & voice

- No explicit brand inputs yet; product voice is functional/administrative (fines, violations tracking).

## Visual design & UX direction

- Built with Vite + React, Tailwind CSS, lucide-react icons; JSX with React hooks.
- Aesthetic expectations lean toward polished, production-quality UI (per `.bolt/prompt` design guidance; not restated here).

## Decisions, constraints & rationale

- Data persistence is browser-local only (no database connected yet); acceptable for the current published state.
- Supabase is the planned/available path for permanent, cross-device storage of fines, violations, and uploads — flagged as optional follow-up.
- Deployment handled via Bolt's built-in publish flow (no custom deployment config in project).
- Publishing is manual per release: subsequent changes require an explicit "Update" to go live.

## Open questions & assumptions

- Assumed: user is satisfied with local storage for now; persistence to Supabase not yet requested.
- Unconfirmed: whether custom domain, auth, or multi-user sharing is needed after initial publish.
- Unknown: scale of data or number of concurrent users expected once live.