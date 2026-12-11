# Product Ticket: applications-page-774

## Identity And Scope

- Ticket / request ID: `applications-page-774` (package autobyteus-774, Project Task autobyteus-774)
- Title: The Applications page holds everything: installed, available, update, remove, install your own
- Status: `Completed` (approved 2026-12-11 through the Solution Designer's consistency check, as the founder ruled)
- Requested by: Solution Designer (run `solution_designer_b3ac3a3a52b141f48f2dae3c90970542`), on the founder's instruction 2026-12-11
- Related requirements revision: `requirements-doc.md` as updated 2026-12-11 (DEC-009, DEC-010, REQ-010/AC-013, REQ-011/AC-014, REQ-012 from this result) (in the source worktree `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-774-applications-page/tickets/in-progress/autobyteus-774-applications-page/`)
- Related IDs: UC-001..UC-014, REQ-001..REQ-012, AC-001..AC-014, DEC-001..DEC-010
- Critical journey: owner opens Applications → sees Installed and Available → Install → Open; Update; Remove (asks, data kept); install from a file or folder through a toolbar dialog; window without the owner credential; new node.
- In scope: `/applications` (owner, not owner, new node, list states, card states), the install-from-file-or-folder dialog, Remove confirmation, Settings without Applications, Server Settings → Basics without the Applications switch.
- Non-goals: full mode, strip running mark, phone, what the list contains. (The application's own page was added by the founder: slot-name headings, name-only line, shared model settings.)

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Design ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/applications-page-774` / `design/applications-page-774`
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only); product ticket worktree `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-774-applications-page` (read only)
- Pinned source revision: `origin/personal@f527ea0a18787db8846d74e06645336b7b282f02` (baseline refresh `applications-settings-baseline-refresh-774` accepted and integrated)
- Accepted design base: `ea1efc21` (`personal` after `applications-settings-baseline-refresh-774` integrated; merged into this branch 2026-12-11)
- Baseline report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation: dev server 127.0.0.1:4774 (detached, this ticket's), Tailscale Serve entry 8449 → 127.0.0.1:4774 (this ticket's; entries 443, 8443–8448 are not mine, unchanged); state in the browser's localStorage (reset by clearing `autobyteus.prototype.*`)
- Integration target and result: `personal`, Completed — ticket result `9c0b7ec9` pushed to `origin/personal` (fast-forward) and the canonical checkout fast-forwarded; `/applications` answered from that revision (default entry point)
- Cleanup: Completed — dev server 127.0.0.1:4774 stopped; Tailscale Serve 8449 turned off (status equals the saved before-state; 443 → 401, 8443–8448 → 502 as before); worktree removed; branch `design/applications-page-774` deleted (never pushed)
- Ticket folder: `tickets/done/applications-page-774/`

## Delivery

- UI/UX specification: `ui-ux-spec.md`; final screens `visual-references/VIS-001..VIS-031`
- User-confirmation reference: the founder (2026-12-11): "ask solution designer to validate the logic if everything consistent then its automatic approval"; the Solution Designer's answer "Consistent" (2026-12-11), recorded in requirements-doc.md and solution-revision-record.md. After it: the team model lock shows its reason ("Set per member" / "Choose a runtime first") and Replace says "Its data and settings are kept." (his two notes).

## Outcome And Handoff

- Review round 1: `http://127.0.0.1:4774/applications`, phone `https://normys-macbook-pro.tail0347f8.ts.net:8449/applications`; screens `review-round-1/`.
- Round 1 feedback (founder, 2026-12-11): "Available to install" and the install dialog have too many words, and the dialog's layout is not clean. Round 2: the heading is "Available"; the dialog has no lead or section texts, a full-width "Choose a .tar.gz file…", "From a folder · For developers" over one row of path, Browse… and Install, and is narrower (32rem); the page's other texts are shorter. Screens `review-round-2/`.
- Round 2 feedback (founder, 2026-12-11): "Available or Not Installed?"; the dialog should keep a small tip; "Update to 1.3.0" is too verbose. Round 3: heading stays "Available" (recommended; asked); the dialog has a one-line lead and one folder tip under the folder row; the button says "Update" (tooltip "Update to 1.3.0"). Screens `review-round-3/`.
- Round 3 feedback (founder, 2026-12-11): "Available is good". On the application's own page, the "Agents" title and the "Agent"/"Team" labels are not needed (scope addition by the founder: the app page was otherwise preserved). Round 4: the slot's name is the one heading per slot (also for a single slot); "Agents" and the "Agent"/"Team" labels are gone (kept for screen readers); on a phone the slot's on/off switch stays on the name's line. Screens `review-round-4/`.
- Round 4 feedback (founder, 2026-12-11): "Update" alone is not good, show the version; is there a place for the version? And: the app page's Runtime/Model has no model configuration (thinking etc.) — invented form? Round 5: list apps show "1.2.0 · by Sample Studio" under the name (Available: "0.4.0 · by Example Labs"); the button reads "Update 1.3.0". File/folder apps have no version in the product (package has none). Model configuration: the product's app page (f527ea0a18 `ApplicationAgentLaunchProfileEditor.vue`) has no model-configuration control although the contract carries `llmConfig` and `supportedLaunchConfig.*.llmConfig`; the design copies the product. Asked the founder whether to add it (requirement impact). Screens `review-round-5/`.
- Round 5 feedback (founder): the version in the Update button is too light. Round 6: "Update 1.3.0" in one colour (blue-700, medium). Screens `review-round-6/`. The model-configuration question is still open.
- Round 6 feedback (founder): an Info item in the ⋯ with the version and information about the application; then: ask the Solution Designer what information is available (version likely; publisher maybe later, all apps are ours today). Solution Designer answer (DEC-009, requirements-doc.md): description; Version for list installs only (+ "x available"); Installed from (AutoByteus's list / file name / folder path / comes with AutoByteus); other apps of the same folder; no Publisher row; installed cards show the version only, Available cards keep "by publisher"; no version for file/folder/built-in installs (the manifest has none), never "unknown"; Info only in owner windows. Round 7 applies it. Screens `review-round-7/`.
- Founder decisions via the Solution Designer (DEC-009, DEC-010): no "Installed from" row; a Publisher row for list applications (from the signed list); a folder install shows its folder path ("Folder") and the other applications of that folder; nothing else for file or built-in installs. Applied in round 7 (screens replaced).
- Founder instruction via the Solution Designer (later the same day): "we only have a version publisher in the info". Info shows only Version (+ "x available") and Publisher from the signed list; no description, folder or same-folder rows; Info is offered only for list applications (Solution Designer's recommendation; to confirm with the founder). Screens in `review-round-7/` replaced.
- REQ-011 / AC-014 (founder via the Solution Designer): the agent/team line shows the name only; the "comes with the app" tag is gone; tags stay for "your earlier choice", "isn't available any more" and "not used". Round 8 screens replaced.
- Narrow layouts: the mobile app has no Applications page; 390 px screens are a narrow desktop window, not a phone design.
- UC-014 / REQ-010 / AC-013 (founder via the Solution Designer): the app Configure panel uses the shared RuntimeModelConfigFields (agent/team run configuration) for the app's agent, the team defaults and each member, including the model's own settings (Thinking, Advanced → Effort …), instead of its own Runtime/Model pickers. Round 8. Screens `review-round-8/` (cfg-before: the app's own model with no settings; cfg-thinking: a thinking-capable model with Thinking on and Effort). Kept as-is from the shared part: its native runtime select, "This model has no adjustable settings.", and the Effort select that narrows at 390 px (same as elsewhere).
- Final check (2026-12-11): every approved journey clicked through from `/applications` and `/applications/<id>`; VIS-001..VIS-031 captured.
- Next expected action: Design Completed sent to the Solution Designer (run `solution_designer_b3ac3a3a52b141f48f2dae3c90970542`).
