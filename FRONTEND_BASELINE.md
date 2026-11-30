# Meeting frontend baseline

## Architecture and entry points

- The application is a Node.js 20+ service using the built-in HTTP server in `server.js`; the frontend is plain HTML, CSS, and browser JavaScript.
- `npm start` runs `node server.js`. Railway uses this command and checks `/api/health`.
- `/`, `/admin`, and `/admin/setup` serve `public/index.html`. Admin routes are protected in the client and by `/api/admin/overview` on the server.
- `/` also accepts `?room=<code>` invite links, `?verify=<token>` / `#verify=<token>` email verification, and `?reset=<token>` / `#reset=<token>` password recovery.
- `public/app.js` owns authentication state, client-side view changes, workspace rendering, meeting lifecycle, and collaboration UI. `data-view` navigation renders Dashboard, Meetings, History, Whiteboard, Files, Settings, and Admin views; the meeting room is another in-app view.
- `public/styles.css`, `public/overrides.css`, and `public/design-system.css` are all loaded by `index.html`, in that order. The public assets include two PNG references and a looping MP4 auth background.
- `package.json` has no lint, test, or build scripts. `socket.io` is optional; the frontend falls back to HTTP signaling when it is unavailable.

## Existing API and communication contracts

- Auth: `POST /api/auth/register`, `/login`, `/verify-email`, `/resend-verification`, `/forgot-password`, `/reset-password`, and `/logout`; `POST /api/guest/session`; `GET /api/session`.
- Workspace/admin: `GET /api/health`, `/api/rooms`, `/api/admin/overview`, and `/api/ice-config`; `POST /api/rooms` creates a room.
- Room lifecycle and polling: `/api/rooms/:id` supports room lookup and `join`, `leave`, `peers`, `presence`, and `signals` actions.
- Mutating authenticated requests use the existing CSRF token and same-origin checks. Session cookies, verification/reset token handling, rate limits, email delivery, persistence, and production validation live in `server.js`.
- Socket.IO events `room:join`, `room:signal`, `room:leave`, `room:peer-joined`, `room:peer-left`, and `room:signal` coordinate WebRTC signaling. HTTP signals and presence polling remain the fallback.

## Functionality to preserve

- [x] Email/password registration, login, verification, resend verification, password reset, and logout.
- [x] Temporary guest access to an existing room by name and 12-character code; guests cannot create rooms.
- [x] Room creation, invite links/codes, room history, active room counts, and admin-only overview with filters and CSV export.
- [x] Camera/microphone capture, per-peer WebRTC connections, Socket.IO signaling with HTTP fallback, participant synchronization, and connection status.
- [x] Screen sharing via `getDisplayMedia`, replacing video sender tracks and restoring camera tracks when sharing ends.
- [x] Room chat, whiteboard stroke/snapshot/clear synchronization, and chunked WebRTC data-channel file transfers capped at 10 MB.
- [x] Browser-local shared file library in IndexedDB, account/settings view, help/privacy dialogs, invite dialogs, and service health status.
- [x] Existing `npm start`, Railway startup/health-check configuration, environment variables, and the JSON data store remain unchanged.

## Baseline implementation notes

- Theme handling currently supports only an explicit light/dark toggle, defaults to dark, and stores `meeting-theme` in localStorage. Theme initialization currently runs from deferred `app.js`, after the stylesheets can paint.
- The base styles are followed by multiple layered palettes and component overrides. All three stylesheets are actively linked from the HTML and contain live selectors.
- The HTML already has responsive breakpoints, dialogs with dialog roles, labels for most form inputs, and focus-visible outlines. Meeting controls currently expose visual state but do not consistently set `aria-pressed` or accessible state labels.
- Existing room, auth, session, Socket.IO/WebRTC, email, Railway, and persistence code is the functional baseline; the redesign should avoid changing those contracts.
