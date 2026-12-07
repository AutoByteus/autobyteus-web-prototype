# Product Ticket: application-header-and-links-749

## Identity And Scope

- Ticket / request ID: `application-header-and-links-749` (package `application-header-and-links-749`, autobyteus-749, Project `project_a1377344-25db-482a-97cc-ecfdb0fb495a`)
- Title: One header for an entered application: AutoByteus's controls beside the navigation and at the top edge in Full screen
- Status: `Completed` (2026-12-07): approved by the founder after round 6 on the condition of the Solution Designer's consistency check, which passed ("consistent", on `8aaa7c7f`); integrated into `personal`
- Requested by: Solution Designer run `solution_designer_eab38551f6ef4b548aa875a6e1f2d958`, for the founder ("we could try, but send to product team to work on ui first"), 2026-12-07
- Related requirements revision: SR-001 (`requirements-doc.md`, Ready for Approval); DEC-001 waits for this design
- Related IDs: REQ-001, REQ-002, AC-001, AC-002, BEH-001, SCN-001, DEC-001. REQ-003…REQ-005 (links) need no visible element and are out of this design.
- Changes: the approved autobyteus-732 design (`tickets/done/application-full-mode-exit-732/`): its bar (VIS-004…006, VIS-018, VIS-022) and its Full screen floating button (VIS-007, VIS-021, VIS-025).
- Decision question: how AutoByteus shows its controls for an entered application with no second header row and nothing covering the application's page, keeping every control reachable.
- Founder's rules: (1) one header, the application's own; (2) nothing of AutoByteus covers an application's page (his rejected corner button; also today's Full screen button); (3) every control the bar has today stays reachable.
- Critical journey: Applications → Enter → the application beside the navigation with its controls in its navigation row → Agent activity / Configure / Reload / Stop → Full screen → the strip at the top edge (pointer or keyboard) → Exit full screen or Back to AutoByteus.
- Non-goals: the applications (Applications Project); the phone (no Applications); links inside applications (engineering part of the Task, no visible element); every other approved 732 behavior.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Design ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/application-header-and-links-749`
- Design ticket branch: `design/application-header-and-links-749`
- Accepted design base: `origin/personal@b8408807` (the approved 732 design, integrated)
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Source pin for this surface: `origin/personal@032c69e8e1` (1.5.15-beta.13)
- Baseline check (no bootstrap needed): the 732 design is shipped. The in-scope files at `032c69e8e1` (`ApplicationFullModeBar.vue`, `ApplicationFullScreenControl.vue`, `ApplicationFullModeHost.vue`, `RunningApplicationRows.vue`, `LeftSidebarStrip.vue`) differ from the design only in store wiring and comments (the source uses `applicationHostStore`/`runningApplicationsStore` and passes `workingCount` as a prop; the reference uses its `applicationRunsStore`). Templates, classes and copy are the same; `LeftSidebarStrip`'s run-section label is another ticket's and outside this scope. The reference shows today's duplication (`review/` has none of it; see the founder's 20/21.png and the Solution Designer's R1).
- Baseline report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation record: dev server port 4749 on 127.0.0.1 (this ticket, started detached, log `/tmp/ah749/dev.log`); disposable capture script `/tmp/ah749/shot.mjs` (not committed). Tailscale is stopped on this computer, so no phone share was made (nothing was changed in Serve; the configuration before is saved at `/tmp/ah749/serve-before.json`).
- Ticket folder: `tickets/done/application-header-and-links-749/`
- Requirements package (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/application-header-and-links-749/tickets/in-progress/application-header-and-links-749/`

## Delivery

- Runnable UI reference entry point: `http://127.0.0.1:4749/applications`
- Change log: `design-change-log.md`
- Interim review screenshots (not normative): `review/`
- UI/UX specification: `ui-ux-spec.md`; runbook: `ui-reference-runbook.md`
- Final visual references: `visual-references/` (VIS-001…VIS-020, captured 2026-12-07 after approval, reduced motion; VIS-005 and VIS-010 retaken and VIS-018…020 added for the consistency check)

## Outcome And Handoff

- Round 1 presented to the founder (2026-12-07). Checked in the browser before review: enter (starting row with spinner and controls), running with 1 and 2 working agents, the row's ⋯ menu, Agent activity from "N working", Stop confirmation from the row menu, couldn't start (`apps_start_fails`), two running applications (Atlas Notebook and Signal Desk), the collapsed strip tile and its menu, 390 px (strip tile, menu, drawer row), Full screen (the strip shows for 2 s, hides, shows at the top edge, its ⋯ menu), keyboard: Shift+Tab from the application's page reaches the strip's ⋯ and shows the strip.
- Founder feedback on round 1 (2026-12-07), from Full screen in Chrome: "after miximize how do i get out? where is the control on the top right corner of the application itself? i remember we also have control". Cause: in a browser tab (and a desktop window) the page's top edge is not the screen's edge, so the pointer passes it into the browser's toolbar and never rests there; the strip only showed for 2 s at the start; Esc could not work because focus is in the application's page. The corner button was removed by his own rule 2 ("our platform control might hide the menu").
- Round 2 (DC-749-07): Full screen is the screen's own full screen: Esc always leaves it, the pointer rests at the screen's top edge and shows the strip, the intro shows 3 s. Checked: Full screen requests the screen's full screen; leaving it returns beside the navigation with focus on the row's Full screen button; the strip is gone afterwards. (Esc itself is the browser's; the headless check used the same exit.)
- Founder on round 2 (2026-12-07), about 732's corner button: "did you removed it or? … Maybe you're right, we don't need this control … they just click the escape, they get out of this full screen … then they can click the left side … all the configurations are already on the application configuration page … So maybe that button is redundant."
- Round 3 (DC-749-08): Full screen has no AutoByteus control; the top-edge strip is removed (it repeated what the normal view has). Esc leaves Full screen. Checked: Full screen requests the screen's full screen; with the pointer at the top nothing appears; leaving returns beside the navigation with focus on the row's Full screen button. Production note for engineering: in the desktop app, Esc must leave the window's full screen too (the browser does it by itself).
- Founder on round 3 (2026-12-07): agrees with the flow (Esc leaves Full screen; Configure is in the menu); asks to put Full screen into the menu, keep only the menu, and use the earlier control icon.
- Round 4 (DC-749-09): done; compared ⋯ and the sliders icon in the row at 2× (the sliders read as the application's controls and are easier to see); Configure's icon changed to the cog so the trigger and an item don't share an icon. Checked: row, menu, Full screen from the menu (screen full screen; leaving returns focus to the controls button).
- Founder on round 4: "do you think three dots is better for the icon? why do i feel three dots look cleaner there". Agreed (the sliders are a stand-alone button's icon; in a list row ⋯ is the quiet row-action mark and keeps the navigation calm). Round 5 (DC-749-10): ⋯ again; Configure keeps the sliders. Checked: row and menu at 1440.
- Founder on round 5: "do we really need this 1 working or two working things" then "maybe, because user want to sometimes see it". Round 6 (DC-749-11): no count text in the navigation; the row's dot pulses while agents work; the count is in the ⋯ menu beside Agent activity, and on the card, page and Stop question. Checked: row (two running apps), row menu at 1440, strip menu at 390.
- Founder approval (2026-12-07, after round 6): "anyways. lets keep it, send to solution designer to validate to check the consisttencies if all good then its approve automatically".
- Final check (2026-12-07) through `/applications`: enter (starting row), running with and without working agents, row menu, couldn't start, two running applications, Agent activity and Configure from the menu, Stop confirmation and stopping, collapsed strip tile and menu, Full screen from the row menu and from the strip menu (screen full screen; leaving returns focus to ⋯ / the tile), 390 px strip, strip menu and drawer row (an action closes the drawer), zh-CN menu. No page errors. Two captures (VIS-007, VIS-008) were retaken because a pointer-hover highlight showed on an unrelated navigation row. One unused label (`fullScreenFor`) removed.
- Solution Designer's consistency check (2026-12-07): "not yet consistent", four fixes: the desktop user's view on entering Full screen; the menu items per state; the couldn't-start copy "go back to AutoByteus"; two State Behavior clarifications (where the red row appears; Esc inside an application that uses Esc).
- Fixes (DC-749-12): desktop-only 3 s Esc note; per-state menu items (spec "Menu Items By State"); couldn't-start card copy plus Configure; both clarifications recorded. Checked through `/applications`: starting menu, couldn't-start menu and card (Configure opens the side panel), stopping (no ⋯, no strip tile), Full screen in the desktop context (`electron_internal`): note shown, gone after 3 s (checked at 3.9 s), not shown in the browser context. The founder's approval stands; these are consistency corrections within it.
- Solution Designer (2026-12-07): "consistent" (checked `8aaa7c7f`: Menu Items By State, VIS-018…020, VIS-005, clarifications (a) and (b)). The founder's conditional approval is therefore final. The Solution Designer integrates the requirement impacts (REQ-002, AC-001/AC-002, 732 REQ-003) and takes Electron Full screen and Esc into the engineering design as an unproven premise.
- Integration: fast-forward of `personal` from `b8408807` (no base advancement); the integrated revision, the default-entry-point check and cleanup are reported in the handoff to the Solution Designer.
