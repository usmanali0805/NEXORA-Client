# NEXORA — Frontend

A responsive React + Vite prototype for a human-and-AI collaboration workspace.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Demo access

- Open `/register` to create a local demo account, or `/login` with any valid email and a password.
- The demo account and workspace/message data are stored in `localStorage`.
- Workspace joining accepts any invitation code with at least four characters.
- Use `@AI` in a workspace message to trigger a deterministic mock response.
- The dedicated AI page also responds with mock content.

## Included routes

- Public: `/`, `/404`
- Authentication: `/login`, `/register`, `/forgot-password`, `/reset-password`
- App: `/dashboard`, `/workspaces/create`, `/workspaces/join`, `/workspace/:workspaceId`, `/workspace/:workspaceId/members`, `/ai`, `/messages`, `/notifications`, `/settings/profile`, `/settings`

Private routes redirect to `/login` until a local demo user exists.

## Architecture

- `src/context/AppContext.jsx` — shared auth, workspace, messages and notification state
- `src/data/mockData.js` — sample workspaces, members, messages and activity
- `src/services/mockServices.js` — mock auth/AI services and a Socket.IO-ready adapter placeholder
- `src/layouts/` — public, auth, app and workspace layouts
- `src/pages/` — public, auth and private application screens
- `src/components/` — reusable UI primitives
- `src/styles.css` — responsive visual system and component styling

## Integration boundary

This is intentionally frontend-only. No API, database, Google OAuth provider, file upload endpoint or Socket.IO server is connected. `socketService` is an adapter placeholder and does **not** claim a live connection. Replace the mock services with real API calls and wire the documented event adapter when the backend is ready.

## Notes

- The landing page uses GSAP for its initial reveal; Motion is used for page and message transitions.
- Reduced-motion preferences are respected in CSS.
- Tailwind is configured and available; most visual styling currently lives in the design-system stylesheet for easier global tuning.
