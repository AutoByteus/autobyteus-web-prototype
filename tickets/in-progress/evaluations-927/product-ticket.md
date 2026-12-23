# Product Ticket: evaluations-927 (the Agent Builder; rounds 1 and 2: the Evaluations place)

## Identity And Scope

- Ticket / request ID: `evaluations-927` (package `agent-evaluation-place-927`, Project Task autobyteus-927)
- Requester: Solution Designer, run `solution_designer_c5316dad9e0a4180b9bb4b6fdadb8bf9`
- Status: `Awaiting User Review` (complete design of round 3 with the changes of SR-011 and SR-014, sent to the Solution Designer for his check and the user's decision)
- Mode: Product Experience UI/UX Design (a new main menu place beside Projects, in the accepted product shell)
- Inputs (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/agent-evaluation-place-927/tickets/in-progress/agent-evaluation-place-927/{product-design-request.md, requirements-doc.md, investigation-notes.md}` (SR-014)
- In scope: the opening page, creating, evaluating, improving, several pieces of work at once, the two computers the builder creates itself, one or two accounts, everything that can be missing or go wrong, stop, delete, English and Chinese. Desktop.
- Not in scope: phone, schedules, Agent Orgs.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/evaluations-927` / `design/evaluations-927`
- Accepted design base: `0c0a91d75a3c446bfacba2137461f912ff108ac4` (`origin/personal`, 2026-12-23)
- Source compared (read only): `autobyteus-web` at `origin/personal` `8a5a843427`. The Projects pages, dialogs and menu match; the small differences in `RunTargetSwitcher`, `RunSettingsCard`, `ChatModelMenu` and the menu do not touch this design. No baseline refresh needed.
- Mock data: every agent, question, output and verdict was invented for this reference, in the shape of the real reports. Nothing was copied.
- Runtime: dev server `127.0.0.1:3927` from this worktree, log `/tmp/ev927-dev.log`.
- Integration: `Pending`. Cleanup: `Pending`.

## Review

- URL: `http://127.0.0.1:3927/agent-builder` (`/evaluations`, shared in round 2, leads there; `pages/evaluations.vue` is removed when the ticket closes).
- For other devices (Tailscale Serve, tailnet only): `https://normys-macbook-pro.tail0347f8.ts.net:8454/agent-builder`, entry 8454 → 127.0.0.1:3927, added 2026-12-23. When the ticket closes: `tailscale serve --https=8454 off`, only this entry.
- Journeys, starting states and reset: `ui-ux-spec.md`.
- Round 1: `145a426a`, 2026-12-23. The Solution Designer: flow right, pages quiet, not approved yet; eight corrections (time text, conversation inside Evaluations, named versions, model, missing tools, search only, no foot text without a key, restart as a reason).
- Round 2: `1a87a6e5`, all eight corrections in. Not approved and not merged: the user wants a conversation with one agent that creates, tests and improves (SR-004). Kept on the local branch `design/evaluations-927-round-2`.
- Round 3, early version `631118e8`, `bac40885`: direction agreed; evaluating is named on the opening page. The user chose the name Agent Builder; the builder is one fixed agent.
- Round 3, two computers `9c65fa4d`: checked by the Solution Designer, 2026-12-23. Accepted: both sign-ins at the first setup, "Keep it without a comparison", engine and computers as two steps, the second computer opens by itself. Asked: an agent with two accounts, the download size from the server.
- Round 3, complete: 2026-12-23, `e6d874cf`: all states, both languages, all journeys clicked through. Checked by the Solution Designer without corrections; he accepted the names of the two computers. The user questioned one part: who prepares the two computers.
- Round 3, SR-011: 2026-12-23. The builder creates the two computers with its own tools and asks for the sign-in; the setup steps, the Create button and the large screen are gone. The request is a placeholder; its form belongs to autobyteus-54. `41c1a7f7`, checked by the Solution Designer without corrections; the names with a hyphen are confirmed.
- Round 3, SR-014: 2026-12-23. The builder is the Agent Package Creator Team from the GitHub package. Added: the opening page without that package. The user decides. Not merged before the Solution Designer writes that it is approved.

## Artifacts

- `ui-ux-spec.md` · `visual-references/` (50 pictures of the review state)
