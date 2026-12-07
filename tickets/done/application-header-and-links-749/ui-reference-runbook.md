# UI Reference Runbook: application-header-and-links-749

## Start

```bash
cd /Users/normy/autobyteus_org/autobyteus-web-design-worktrees/application-header-and-links-749   # after integration: /Users/normy/autobyteus_org/autobyteus-web-design (branch personal)
corepack pnpm install --ignore-workspace --frozen-lockfile   # first time only
corepack pnpm dev --port 4749 --host 127.0.0.1
```

Open `http://127.0.0.1:4749/applications`. Port 4749 is this ticket's port.

## Walk the journeys

1. Open Signal Desk and press **Enter**. The row "Signal Desk ⋯" appears under Applications with a spinner, then a green dot that pulses once its agents work (about 4 s and 9 s).
2. Click ⋯: Full screen │ Agent activity ("2 working") · Configure · Reload page │ Stop application.
3. ⋯ → **Full screen**: the browser goes to full screen with the application alone. Press **Esc** to come back; focus is on ⋯.
4. Collapse the panel (the panel icon on the Chat row): the Signal Desk tile under Applications opens the same menu.
5. Narrow (390 px): the strip tile; the Applications icon opens the drawer, whose Signal Desk row has ⋯.
6. Enter Atlas Notebook too: two running rows; only the shown one has ⋯.

## Other states

- **Couldn't start:** `localStorage.setItem('autobyteus.prototype.scenario','apps_start_fails')`, reload, Enter Signal Desk.
- **Chinese:** set the browser language to zh-CN.

## Reset

Clear the site's local storage.
