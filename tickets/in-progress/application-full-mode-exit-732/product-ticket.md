# Product Ticket: application-full-mode-exit-732

## Identity And Scope

- Ticket / request ID: `application-full-mode-exit-732` (package `application-full-mode-exit-732`, autobyteus-732, Project `project_a1377344-25db-482a-97cc-ecfdb0fb495a`)
- Title: Application full mode: leave, keep running, enter again, Stop; a simple application page
- Status: `Awaiting User Review` (design round 2, 2026-12-04: round 1 + DEC-013)
- Requested by: Solution Designer run `solution_designer_eab38551f6ef4b548aa875a6e1f2d958`, for the founder ("lets first work on the UI design" → "product team"), 2026-12-04
- Related requirements revision: SR-001 (`requirements-doc.md`, Ready for Approval)
- Related IDs: REQ-001…REQ-010, AC-001…AC-008, SCN-001…SCN-007, BEH-001…BEH-010, DEC-002, DEC-003, DEC-004, DEC-012, DEC-013 (founder), DEC-005…DEC-011 (decided by the Solution Designer)
- Critical journey: Applications → an app's page → Enter → full mode → back to AutoByteus (app keeps running) → see it running (navigation, card) → enter again in one click, page as left → Stop (confirm) → not running.
- Decisions the design must settle with the founder: the always-visible way back in full mode (DEC-003); how running is shown and re-entered; page kept alive vs reopened (DEC-002); Stop and its confirmation (DEC-004); the simplified application page and Configure (DEC-012); plain wording en/zh; states running, not running, starting, backend failed, setup incomplete, narrow window.
- Feasibility (from the Solution Designer; never shown as proven): leaving keeps the backend running (proven); running mark from the node (feasible); page kept alive (unproven in Electron); Stop that holds (feasible by code reading, unproven).
- In scope: the host shell only: Applications list, application page, full mode bar/menu, Configure, left navigation running entry, Stop confirmation.
- Non-goals: the applications themselves (Lead Radar, Proofline) and the Application SDK contract; auto-start after restart; the phone (Applications are not offered there); Settings → Applications; no release.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Design ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/application-full-mode-exit-732`
- Design ticket branch: `design/application-full-mode-exit-732`
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Pinned source revision: `origin/personal@0ce9abfd1cc66d21e7a6daf675b8eed66a8f373a` for the Applications surfaces (after the refresh)
- Accepted baseline revision: `1b061933` on `personal` (`applications-baseline-refresh-732`, accepted and integrated); merged into this branch as `d25dd024`
- Baseline report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation record: dev server port 4732 (this ticket); review share via Tailscale Serve on a free port when needed
- Ticket folder: `tickets/in-progress/application-full-mode-exit-732/`
- Requirements package (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/application-full-mode-exit-732/tickets/in-progress/application-full-mode-exit-732/`

## Delivery

- UI/UX specification: pending
- Runnable UI reference entry point: `http://127.0.0.1:4732/applications` (dev server of this worktree; Tailscale was stopped on this computer, so no phone share was made)
- Visual-reference directory: `visual-references/` (after approval)

## Outcome And Handoff

- Round 1 presented to the founder: bar with "← AutoByteus" and a ⋯ menu (Configure, Reload page, Stop application); the page is kept while away (DEC-002, unproven in Electron); running rows under Applications in the navigation, a dot on the collapsed strip, Running chip and Stop/Enter on the card and page; Stop asks once (DEC-004, unproven); the application page reduced to header + Agents + Settings (DEC-012); Configure in full mode opens the same sections in a side panel.
- Checked in the browser before review: the journey j01–j11 (enter, back, running row, re-enter with typed text kept, menu, Stop dialog, stopping, after stop), Configure (1440 and 390), the failed start (`apps_start_fails` in `autobyteus.prototype.scenario`), setup incomplete (Tide Planner), 390 px page/full mode/menu, zh-CN page and menu.
- Round 2 (DEC-013, the Solution Designer's proposal and two founder updates): the runs an application starts are not in the run list (also not when opened); "2 agents working" on the bar (opens Agent activity), on the page/card running chip; "Agent activity" in the ⋯ menu (side panel) and as a section on the application page (Working / Done / Stopped / Failed, newest first); a run opens in the normal run view with the message box replaced by "Signal Desk runs this agent. Use Signal Desk to change its work." and "Open Signal Desk"; Stop says how many working agents stop; Settings → Server Settings → Basics → Applications card gets a second switch "Show application runs" (off by default, disabled while Applications are off) and plain wording ("Use applications on this node.", the setting-source sentence removed). Checked: d01–d10 (bar count, panel 1440/390, run view read-only, page section, Stop count, Settings card, switch on → run list shows them).
- Scope note (REQ-012, REQ-013, the Solution Designer 2026-12-04): the agents' default folder is the application's short folder. The Folder field (page and Configure) shows `~/.autobyteus/server-data/applications/<app id>/workspace` as its default (cut from the start when narrow, so the app's name stays visible); the field spans the full row (choices: see Addition 3). Signal Desk and Atlas Notebook's agent slots now offer a folder in the synthetic world. Checked: e01 (page 1440), e02 (Configure), e03 (390 px).
- Addition 2 (founder, via the Solution Designer): the agent/team an application comes with is a fixed name ("Documentation Writer · comes with the app"), not a dropdown; "Use a different agent…" / "Use a different team…" opens a chooser of the fitting ones only where the app allows others ("Don't use" inside it for a slot that is not required); a different one reads "your choice" with "Use the app's agent"; a saved choice that is gone shows "isn't available any more" with "Use the app's agent" (built, no synthetic scenario shows it); runtime shows the app's runtime by name ("AutoByteus"), no "App's default" / "(default)". The reference answers the selection preview for a chosen agent (synthetic). Checked: g01 (app's agent), g02 (agent + team), g03 (chooser), g04 (your choice, App's folder kept), g05 (390 px).
- Addition 2, superseded by the founder: no "Use a different agent/team…" and no chooser. The line is the name only ("Documentation Writer · comes with the app"). Rare cases on that line: an earlier saved choice of the user's own ("your earlier choice", one-way "Use the app's agent"), a saved choice that is gone ("isn't available any more", "Use the app's agent"), an optional slot (on/off switch; off reads "not used" and hides its fields). A slot whose app names none shows a plain "Choose an agent" dropdown. Checked: h01 (Signal Desk), h04/h05 (Atlas optional team on/off). The earlier-choice, gone and names-none cases are built; no synthetic app shows them.
- Addition 3 (founder): the Folder field has two choices, "Default folder" (the app's short folder, shown; nothing to fill in) and "Custom folder" (one path field with Browse; no list of the user's folders). A custom folder that can't be found: "This folder can't be found." with "Use the default folder" (the reference stands in for the node's check: a path that is neither absolute nor a workspace folder). Browse shows in the desktop app (reference context `electron_internal`), as in the source. Checked: h01, h02, h03.
- Founder feedback (Settings secrets, "replace? why not just save?"): a secret is a password field like any other setting; its placeholder says "Saved. Type a new one to change it." or "Not set"; typing a new one and the section's Save saves it. Gone: Replace, Set secret, the Set / Not set / Vault unavailable badges. An optional saved secret has a quiet "Remove" (removed on Save, with Undo). A secret store that is unavailable: the field is off with "Can't be saved right now: the secret store isn't available." Checked: k01 (Signal Desk), k02/k03 (Tide Planner: type the token, Save, Enter turns on).
- Reference limits (DEC-013): the opened run's header says Offline and no single-run stop is shown, because the reference simulates no live stream for these runs; in the product the run view's own status and stop apply. Removing an application (its past runs return to the list) has no screen here.
- Open question for the Solution Designer (not the founder): do agent/setting changes saved while an application runs apply at once or at its next start?
- Next expected action: the founder's feedback or approval.
