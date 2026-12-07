# UI Reference Runbook: application-link-confirmation-749

## Start

```bash
cd /Users/normy/autobyteus_org/autobyteus-web-design-worktrees/application-link-confirmation-749   # after integration: /Users/normy/autobyteus_org/autobyteus-web-design (branch personal)
corepack pnpm install --ignore-workspace --frozen-lockfile   # first time only
corepack pnpm dev --port 4759 --host 127.0.0.1
```

Open `http://127.0.0.1:4759/applications`. Port 4759 is this ticket's port.

## Walk the journeys

1. Open Signal Desk and press **Enter**. Its page has "Latest signals" with three links (x.com and The Verge open in a new tab; Hacker News is a plain link).
2. Click a link: the box. **Esc** opens nothing; click again and press **Enter**: one new tab.
3. Click a link, tick **Don't ask again for Signal Desk**, **Open**. The next link opens at once.
4. ⋯ → **Configure**: Links · Ask before opening is off. Switch it on; the next link shows the box again.
5. Open the ⋯ menu and click a link through the keyboard or a script: no box (refused while a menu is open).
6. Narrow (390 px) and zh-CN (browser language) for the box's layout and copy.
7. Atlas Notebook (built with today's SDK in this fixture) has no links; its Configure still shows the Links section, as every application does.

## Reset

Clear the site's local storage (`autobyteus.prototype.linkTrust` holds the "Don't ask again" choices).
