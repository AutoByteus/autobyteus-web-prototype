# Product Ticket: evaluations-927 (the Evaluations place)

## Identity And Scope

- Ticket / request ID: `evaluations-927` (package `agent-evaluation-place-927`, Project Task autobyteus-927)
- Requester: Solution Designer, run `solution_designer_c5316dad9e0a4180b9bb4b6fdadb8bf9`
- Status: `Awaiting User Review` (round 2; sent to the Solution Designer first, as the brief asks; the user follows in his conversation)
- Mode: Product Experience UI/UX Design (a new main menu place beside Projects, in the accepted product shell)
- Inputs (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/agent-evaluation-place-927/tickets/in-progress/agent-evaluation-place-927/{product-design-request.md, requirements-doc.md, investigation-notes.md}` (SR-002: UC-001 to UC-013, REQ-001 to REQ-012, DEC-001 to DEC-007)
- In scope: menu item, list, New evaluation, one evaluation in every state, Evaluate again, Not possible yet, Delete. Desktop; en and zh-CN.
- Not in scope: phone, schedules, Agent Orgs, changing the evaluated agent, creating agents here (DEC-003, open with the user).

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/evaluations-927` / `design/evaluations-927`
- Accepted design base: `0c0a91d75a3c446bfacba2137461f912ff108ac4` (`origin/personal`, 2026-12-23)
- Source compared (read only): `autobyteus-web` at `origin/personal` `8a5a843427`. The Projects pages, dialogs and menu match; the small differences in `RunTargetSwitcher`, `RunSettingsCard`, `ChatModelMenu` and the menu do not touch this design. No baseline refresh needed.
- Mock data: every agent, question, output and verdict was invented for this reference, in the shape of the real reports. Nothing was copied.
- Runtime: dev server `127.0.0.1:3927` from this worktree, log `/tmp/ev927-dev.log`.
- Integration: `Pending`. Cleanup: `Pending`.

## Review

- URL: `http://127.0.0.1:3927/evaluations` (an agent's browser tab: wait about 20 s after opening; the dev server renders late in a hidden tab).
- For other devices (Tailscale Serve, tailnet only): `https://normys-macbook-pro.tail0347f8.ts.net:8454/evaluations`, entry 8454 → 127.0.0.1:3927, added 2026-12-23. When the ticket closes: `tailscale serve --https=8454 off`, only this entry.
- Entry, starting states and journeys: `ui-ux-spec.md`, "Run it" and "Journeys".
- Reset: remove localStorage `autobyteus.prototype.evaluationsWorld`, then reload.
- Round 1: `145a426a`, 2026-12-23. The Solution Designer: flow right, pages quiet, not approved yet; eight corrections (time text, conversation inside Evaluations, named versions, model, missing tools, search only, no foot text without a key, restart as a reason).
- Round 2: all eight are in, none was refused. Not merged before he writes that it is approved.
- Final check: every journey clicked through once in the browser on 2026-12-23 (see the specification).

## Artifacts

- `ui-ux-spec.md` · `visual-references/` (51 pictures, `VIS-001` to `VIS-078`)
