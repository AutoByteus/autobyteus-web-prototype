# UI Reference Runbook: application-full-mode-exit-732

## Start

```bash
cd /Users/normy/autobyteus_org/autobyteus-web-design   # branch personal; the ticket worktree is removed
corepack pnpm install   # first time only
corepack pnpm dev --port 4732 --host 127.0.0.1
```

Open `http://127.0.0.1:4732/applications`. Port 4732 was this ticket's port.

## Walk the journeys

1. Open Signal Desk and press **Enter**. The app starts beside the navigation. "N agents working" appears after about 4 s and about 9 s.
2. Click Agent Teams, then click the **Signal Desk** row under Applications. The app comes back as it was left.
3. Use the **Full screen** button (arrows) in the bar. Then use **← AutoByteus** or **Exit full screen**.
4. Click "N agents working" to open Agent activity. Click a row to open the read-only run view.
5. Open ⋯ to see Configure, Reload page and **Stop application** (the dialog shows the count).
6. Settings → Server Settings → Basics → Applications → **Show application runs**. Then use Back to Workspace and expand `prototype-workspace`.

## Other states

Set each switch in the browser console, then reload:

- **Couldn't start:** `localStorage.setItem('autobyteus.prototype.scenario','apps_start_fails')`, then Enter Signal Desk.
- **Browse button (desktop app):** `localStorage.setItem('autobyteus.prototype.context','electron_internal')`.
- **Setup incomplete:** open Tide Planner.
- **Two slots and an optional team:** open Atlas Notebook.
- **Chinese:** set the browser language to zh-CN.

## Reset

Clear the site's local storage. That removes the running apps, the Full screen choice and the switches above.
