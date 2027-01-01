# Product Ticket: app-builder-page-1083 (App Builder)

## Identity And Scope

- Ticket / request ID: `app-builder-page-1083` (package `autobyteus-1083-app-builder-page`, Project Task autobyteus-1083)
- Requester: Solution Designer, run `solution_designer_ee73d8c163d6483da4c02451badf5685`
- Status: `Awaiting User Review`. The Solution Designer checks the logic first
- Mode: Product Experience UI/UX Design (a new main menu place in the accepted product shell)
- Requirements (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-1083-app-builder-page/tickets/in-progress/autobyteus-1083-app-builder-page/requirements-doc.md`, SR-001 (draft)
- In scope: the page App Builder with the tab Apps; its conversations in the left menu; from a message into the app in one click; the way there from Applications; a node without the App Builder, or with an older package; the App Builder's picture; English and Chinese; narrow desktop windows.
- Its own part, to be decided by the user alone: Open on the Applications page goes straight into an app that has nothing missing. Own branch and preview.
- Not in scope: phone, a computer without Node.js, npm or git (1082), publishing (1072), Windows (1074), the agent's own text.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/app-builder-page-1083` / `design/app-builder-page-1083`
- Part two: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/app-builder-page-1083-open-straight` / `design/app-builder-page-1083-open-straight`
- Accepted design base: `52b6eadf59fb9d70b9c1e2b5e0e0cde2c5d53414` (`origin/personal`)
- Source compared (read only): `autobyteus-web` at `origin/personal` `11cfd092e6`. The Agent Builder and Applications there come from this repository's designs; no baseline refresh needed.
- Mock data: every app, conversation and message was invented for this reference. Nothing was copied. The package, the agent and the team have their real, public names.
- Runtime: dev servers `127.0.0.1:3083` (part one, log `/tmp/ab1083-dev.log`) and `127.0.0.1:3084` (with part two, log `/tmp/ab1083-dev2.log`).
- Integration and cleanup: pending.

## Review

- URL: `http://127.0.0.1:3083/app-builder`; part two: `http://127.0.0.1:3084/applications`
- Starting states (localStorage, no visible control): `autobyteus.prototype.appBuilder` = not set | `none` | `one` | `many` | `setting_up` | `tools_missing`; `autobyteus.prototype.builderPackage` = `missing` | `older`.
