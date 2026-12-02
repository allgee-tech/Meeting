# Meeting deployment runbook

This release preserves the existing Node.js startup command, Railway health check, authentication/session model, JSON store, Socket.IO signaling, and invitation-link format.

## Pre-deployment checks

1. Review the final diff and confirm only the intended application files are included.
2. Run:

   ```sh
   node --check server.js
   node --check public/app.js
   npm start
   ```

3. Confirm `/api/health` returns `{"ok":true}` locally.
4. Confirm Railway variables are present and unchanged:
   - `NODE_ENV=production`
   - `SESSION_SECRET` with at least 32 random characters
   - `APP_BASE_URL` using the production HTTPS origin
   - `MEETING_DATA_DIR=/data`
   - SMTP or Brevo delivery settings
   - TURN settings when required by the target network
5. Confirm the Railway Volume is still mounted at `/data`.
6. Do not commit `.env`, `.data/`, credentials, or production JSON storage.

## Controlled release

1. Create a release commit or tag from the reviewed branch.
2. Deploy manually through Railway; automatic deployment is intentionally not part of this change.
3. Monitor the deployment logs and wait for the configured `/api/health` check to pass.
4. Perform smoke checks with two browser sessions:
   - Existing invitation link and guest join.
   - Registered-user join.
   - Camera/microphone lobby.
   - Waiting-room admission and rejection.
   - Lock/unlock and participant state updates.
   - Screen sharing, chat, whiteboard, and file transfer.
5. Confirm existing meeting history and authentication data remain available.

## Rollback

1. Stop the release if health checks fail, authentication breaks, or existing meeting links fail.
2. Redeploy the last known-good Railway deployment or revert the release commit.
3. Keep the existing Railway Volume and environment variables unchanged during rollback.
4. Do not delete or rewrite the production JSON store during rollback.
5. Re-run `/api/health`, authentication, guest join, and an existing invitation-link smoke test.
6. Investigate application logs and browser console errors before attempting another release.

## Current release boundary

No production deployment, database migration, storage rewrite, secret rotation, or environment-variable change has been performed by this work.
