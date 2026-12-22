# Product Ticket: settings-narrow-navigation (Settings on narrow widths: breadcrumb and section sheet)

## Identity And Scope

- Ticket / request ID: `settings-narrow-navigation`. Split out of `extensions-ui-516` (its DC-064) at the Solution Designer's request (2026-11-25): it changes the Settings page for every section, not the extension functionality of autobyteus-516. Recorded on the Software Engineering side as follow-up **FU-002** in autobyteus-516's `follow-ups.md`, to become its own engineering Task through the Project Task Manager.
- Requested by: the founder, reviewing on his phone (2026-11-25): "why don't we use a breadcrumbs or those menu on crumbs … that's the typical user experience when I open a website on the mobile phone".
- Mode: Product Experience Design (changes the existing Settings page shell).
- Status: `Completed` (accepted by the founder on 2026-12-20 with revision 20 of `vault-settings-779`): continued and finished in `vault-settings-779` (revision 17, 2026-12-20; SR-021). What holds now is rules 39 to 42 in that ticket's `ui-ux-spec.md`; the text below is round 1.

### Decision question

How Settings is navigated on narrow widths (phones, small windows), where today the stacked section list takes up to 38 % of the screen with its own scroll above the content.

### Design (round 1)

- Below 768 px the stacked section list is replaced by a **sticky header**: back arrow (to the workspace), breadcrumb **"Settings › <section>"** (the current section, truncated if long), and a **menu button**.
- "Settings" in the breadcrumb or the menu button opens a **sheet from the top** listing every section (the current one ticked) and **Back to Workspace**. Choosing a section opens it and closes the sheet; focus returns to the menu button; Escape and the backdrop close it; the menu button shows ✕ while open.
- Wide windows (768 px and up): unchanged (today's resizable left list).
- Texts (en, zh-CN): Settings / 设置, Breadcrumb / 导航路径, All settings / 全部设置, Close settings list / 关闭设置列表.
- Files: `pages/settings.vue`, `localization/messages/{en,zh-CN}/settings.ts`.
- Captures (interim): `review-captures/R1-01…R1-03` (390 px).

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/settings-narrow-navigation` / `design/settings-narrow-navigation`
- Accepted design base: `9bec8f39f3efb2c4f1addd23e8bc84c6c3d7f885` (`origin/personal`, fetched 2026-11-25)
- Source pin of the Settings page: as in the design repository's baseline (`pages/settings.vue` byte-identical to `origin/personal@b768c503f9` before this change)
- Runtime: port 4518; review share `https://normys-macbook-pro.tail0347f8.ts.net:8446/` (Tailscale Serve, this port only)

## Status history

- 2026-11-25 opened from `extensions-ui-516` DC-064 (Solution Designer: split, FU-002); the design moved here unchanged; `Awaiting User Review`.
- 2026-12-20 merged into `design/vault-settings-779`: the founder asked for it again from his phone. Closed together with that ticket; this branch gets no more changes.
