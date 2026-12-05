# UI/UX Specification: application-full-mode-exit-732

## Status And User Confirmation

- Status: `Approved` by the founder, including round 4 (2026-12-05); approved by the Solution Designer (round 3 review, 2026-12-05: "approved, with 4 text-only fixes … integrate with them"); the fixes are applied. Revisions 2 and 3 applied the Solution Designer's review rounds 1 and 2, which were approved on 2026-12-04 and integrated at `44dc73f0`. The ticket was reopened on 2026-12-05 for round 4.
- Request / ticket: autobyteus-732, design package `application-full-mode-exit-732`
- Related requirements revision: SR-001 (`requirements-doc.md`) plus DEC-013, DEC-014 and the founder's design rounds below
- Related IDs: REQ-001…REQ-013, AC-001…AC-010, DEC-001…DEC-014
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL: `http://127.0.0.1:4732/applications` (start it with `ui-reference-runbook.md`)
- Explicit user confirmation: the founder, 2026-12-04, after round 3: "okayyy. Yeah, you will send it to Solution Designer, ask Solution Designer to review." Round 4, 2026-12-05: "this seems much cleaner now. ask solution designer to validate the consistencies. if everythign works, then its one approval."
- Final check date: 2026-12-05

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo`, frontend `autobyteus-web` (read only)
- Pinned source revision: `origin/personal@0ce9abfd1cc66d21e7a6daf675b8eed66a8f373a` for the Applications surfaces
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`, ticket worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/application-full-mode-exit-732`, branch `design/application-full-mode-exit-732`
- Accepted baseline: `1b061933` on `personal` (Applications baseline refresh); report `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- UI reference revision: the ticket branch head that carries this file (see `product-ticket.md`)
- Ticket folder: `tickets/done/application-full-mode-exit-732/`

## Problem And Design Rationale

- **The problem.** Today an entered application covers all of AutoByteus. The only way out is a small floating icon over the app's own header. Leaving looks like it might stop the app. There is no visible Stop. The application page is full of developer wording.
- **Key decisions:**
  1. **The app opens beside the AutoByteus navigation; Full screen is optional** (founder, round 3). The left panel stays usable, so leaving is ordinary navigation and coming back is one click on the app's row. **Round 4 (founder):** Enter always opens the app beside the navigation. Full screen shows the app alone: no bar, the app fills the window, and AutoByteus is one floating button in the top-right corner. This is the product's earlier host-controls button, in the same look and place. Full screen lasts for that visit only.
  2. **One slim AutoByteus bar above the app**, never over it (DEC-003). It shows the app's name, "N agents working", Full screen and a ⋯ menu: Agent activity, Configure, Reload page, Stop application.
  3. **Running is visible everywhere** (DEC-006):
     - a row under Applications in the navigation (bold while shown);
     - a dot on the collapsed strip;
     - "Running · N agents working" on the card and the page, with Stop and Enter.
  4. **Stop asks once**, says how many working agents stop with the app, and is the only thing that ends the app (DEC-001, DEC-004).
  5. **The app's own agent runs are not in the run list** (DEC-013). They are listed under the app as "Agent activity" and open read-only in the normal run view. A Settings switch "Show application runs" lists them in the run history too.
  6. **A plain application page** (DEC-012). It has a header, Agent activity, Agents and Settings:
     - the agent or team is shown by name only;
     - Folder is "Default folder" or "Custom folder";
     - a secret saves like any field.
  7. **Solution Designer review, round 1:**
     - **(a) Note by Save while the app runs.** "Changes apply to Signal Desk's new work. Agents working now keep their current settings." It shows only by Save (when there are changes to save), in Configure and on the page. It shows nothing when the app isn't running. Reason: the note matters at the moment of saving, and showing it all the time would add noise to every visit.
     - **(b) Teams get Default folder | Custom folder like agents.** The default is the app's folder.
     - **(c) The app's own folder in Workspaces.** It is listed only with "Show application runs" on, with the app's tile and name (not "workspace"), and it holds the app's runs. It has no × (remove) and no "+" (new run). A Custom folder the user chose stays listed as his own.
     - **(d) The read-only notice holds however an app's run is opened.** The header "+" is hidden. The ⚙ stays read-only, and the run's own stop stays. After the app is removed, its runs are ordinary history.
     - **(e) One status rule** (see State Behavior).
  8. **Solution Designer review, round 2:** an app's run rows in the run history have no delete while the app is installed, because the app keeps a record of each run it started and Agent activity lists from those records. Archive stays. After the app is removed, its runs can be deleted like any other run.
- **Alternatives rejected** (in words only):
  - A floating button as the only way out (the product before rounds 1–2): it is unlabeled and covers the app, so it was rejected as the default. Since round 4 the same button appears only in Full screen, which the user chooses for that visit. The navigation stays the default way out, and the button has a visible hover tooltip.
  - Full mode by default with a back button (round 1): replaced by the founder's round 3, because the navigation is a better way out than a special button.
  - A chooser for "use a different agent": the founder removed it, because rare cases get a one-way "Use the app's agent".
  - Folder suggestions: removed by the founder.
  - Replace/Set secret buttons: removed by the founder.

## Scope And Experience Goal

- User: the person using AutoByteus on the desktop app or a desktop browser.
- Goal: use an application, leave it to do other work while it keeps running, find it again in one click, and stop it on purpose.
- Observable success:
  - the app's page is as it was left;
  - "running" is visible from anywhere;
  - Stop ends the app and the agents it started.
- In-scope surfaces:
  - Applications list;
  - application page (Agent activity, Agents, Settings);
  - entered app (bar, menu, side panels, starting, failed);
  - Full screen;
  - left navigation running rows and strip dot;
  - Stop confirmation;
  - the run view of an application's run;
  - the run history with "Show application runs";
  - Settings → Server Settings → Basics → Applications card.
- Non-goals:
  - the applications themselves (Lead Radar, Proofline);
  - the Application SDK contract;
  - the phone (no Applications there, DEC-010);
  - auto-start after restart (DEC-011);
  - the folder migration's own UI (none; REQ-013);
  - any release.

## Related Requirements And Acceptance Criteria

| ID | UI/UX Obligation | Covered |
| --- | --- | --- |
| REQ-001 / AC-001 | Beside the navigation, a slim bar above the app, never over it: name, working count, Full screen, ⋯ menu (Agent activity, Configure, Reload page, Stop application). **Changed by the founder (rounds 3 and 4):** the bar exists only beside the navigation, and the navigation is the way out. In Full screen there is no bar: one floating button opens a menu with Exit full screen, Back to AutoByteus and the same actions. The floating button covers the app's top-right corner, which is the founder's accepted trade-off. There is no "Running" word in the bar; the green count and the navigation row carry it. | UXJ-001, UXJ-002; VIS-005…007, VIS-018, VIS-021 |
| REQ-002 / AC-002 | Leaving by any navigation, the browser's Back, or "Back to AutoByteus" (Full screen menu) keeps the app running. | UXJ-001, UXJ-002 |
| REQ-003 | "Back to AutoByteus" (Full screen menu) returns to the screen used before entering, or to Applications. | UXJ-002 |
| REQ-004 | The page is kept while away and shown as left on return. | UXJ-001 |
| REQ-005 / AC-003 | A running row under Applications, a dot on the collapsed strip, and "Running · N agents working" with Stop and Enter on the card and the page. | VIS-001, VIS-003, VIS-019 |
| REQ-006 / AC-004 | The running row or Enter goes straight in, with no setup page. | UXJ-001 |
| REQ-007 / AC-005 | Stop (bar menu, Full screen menu, card, page) asks once, with the count of working agents, then "Stopping…". The running marks go. | UXJ-004; VIS-010 |
| REQ-008 / AC-006 | "Reload page" in the menu reloads only the page. | VIS-006 |
| REQ-009 / AC-007 | The application page shows only the header, Agent activity, Agents and Settings. Enter is disabled with the plain reason when setup is incomplete. | VIS-002, VIS-003, VIS-015…017 |
| REQ-010 | Plain en and zh-CN wording; no developer slot description. | VIS-022, VIS-023 |
| REQ-011 / DEC-013 | App runs are not in the run list; they are listed under Agent activity and open read-only. Settings has "Show application runs". | UXJ-003; VIS-008, VIS-011…013 |
| REQ-012 / REQ-013 | The Default folder shows `~/.autobyteus/server-data/applications/<app id>/workspace`. | VIS-002, VIS-009 |

## Visual Language

- **Preserved:** the AutoByteus shell (left panel, strip, slate/gray palette, `blue-600` primary buttons, white cards with `slate-200` borders and `rounded-xl` corners), the run view, the Settings cards and `ConfirmationModal`.
- **Layout:** the entered app fills the main area (the `<main>` region right of the left panel). The bar is a 40 px row (`h-10`, white, bottom border `gray-200`, `px-2`). The app's page fills the rest, on `slate-50` while loading.
  - Beside the navigation, the left panel keeps its width and drag handle.
  - In Full screen, the left panel, its drag handle, the strip and the bar are hidden, and the app's page spans the window.
- **Bar contents (beside the navigation only), in order:**
  1. The app tile (`size="bar"`) and name (`text-sm font-semibold gray-900`, truncates).
  2. "● N agents working" (`text-xs font-medium emerald-700`, a pulsing 6 px `emerald-500` dot; under `sm`, the dot and number only).
  3. The Full screen button: 32×32, icon `heroicons:arrows-pointing-out` (18 px, `gray-500`).
  4. ⋯ (32×32).
- **Full screen floating button** (the product's earlier host-controls button):
  - 48×48, white, `rounded-2xl`, `slate-200` border, `shadow-md`, with the sliders icon (20 px, `slate-700`).
  - Placed `right-5 top-5` (`md:right-6 md:top-6`) over the app's page.
  - An 8 px `emerald-500` dot with a white ring sits at its top-right while agents work.
- **Full screen menu:**
  - 256 px wide, `rounded-xl`, shadow, 56 px below the button's top, right-aligned.
  - Contents in order:
    1. the app tile and name;
    2. "● N agents working" (opens Agent activity); when none work, "Agent activity" moves to the action group below;
    3. a divider, then Exit full screen (`arrows-pointing-in`) and Back to AutoByteus (`arrow-left`);
    4. a divider, then Configure and Reload page;
    5. a divider, then Stop application (`red-600`).
  - The button hides while a side panel is open.
- **Menu:** 208 px wide, `rounded-lg`, shadow. Items have icons in `gray-400`. "Stop application" is `red-600`, after a divider.
- **Side panels** (Agent activity, Configure): from the right, `max-w-xl`, over a `slate-900/20` scrim on the app area only (the navigation stays clear). A 48 px header holds the title and ×.
- **Running row in the navigation:** an 8 px `emerald-500` dot and the name, at `0.8125rem`. It is `font-semibold gray-900` with `aria-current="page"` while the app is shown.
- **Card running mark:** a chip `Running · N agents working` (`emerald` tint). It wraps under the name when both don't fit; the name is never cut for it.
- **Agent line:** a bordered `slate-50` row with initials, the name, and a tag ("comes with the app" and so on). An optional slot has an `emerald-500` switch on the right.
- **Folder:** a segmented control ("Default folder" | "Custom folder"; selected is white with `blue-700` text).
  - The same choice for an agent and for a team (the team's members use the app's folder by default).
  - Default shows the path in a `slate-50` row, cut from the start (`direction: rtl`).
  - Custom shows a text field and "Browse" (desktop app only).
  - A missing folder is shown in `amber-700` with the "Use the default folder" link.

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Application bar | Status and actions above an entered app, beside the navigation | with or without working count; narrow | `components/applications/fullMode/ApplicationFullModeBar.vue` |
| Full screen control | The only AutoByteus element in Full screen | closed (with or without the working dot); menu open | `components/applications/fullMode/ApplicationFullScreenControl.vue` |
| Entered-app host | Kept pages, starting, couldn't start, side panels, Stop dialog | starting, running, stopping, failed; side panel configure / activity | `components/applications/fullMode/ApplicationFullModeHost.vue`, mounted in `<main>` of `layouts/default.vue` |
| Running rows | Running apps under Applications | normal, shown (bold) | `components/applications/RunningApplicationRows.vue`, `components/layout/LeftSidebarStrip.vue` |
| Running chip | "Running · N agents working" | 0 / 1 / N working | `components/applications/ApplicationRunningChip.vue` |
| Application card | Running: Stop + Enter; otherwise: Open | running, stopping, not running | `components/applications/ApplicationCard.vue` |
| Agent activity list | The app's runs, newest first | Working, Done, Stopped, Failed; empty | `components/applications/ApplicationAgentActivityList.vue` |
| App-owned run notice | Replaces the message box on an app's run | — | `components/applications/ApplicationOwnedRunNotice.vue` |
| Agent line | The app's agent or team by name | comes with the app, your earlier choice, isn't available any more, not used (switch), names none (dropdown) | `components/applications/setup/ApplicationExecutionResourceSlotEditor.vue` |
| Folder choice | Default or Custom folder, for agents and teams | default, custom, custom missing | `components/applications/setup/ApplicationWorkspaceRootSelector.vue`; team: `ApplicationTeamLaunchProfileEditor.vue` |
| Running changes note | While the app runs: when saved changes take effect | shown by Save only | `ApplicationLaunchSetupPanel.vue`, `setup/ApplicationConfigurationSection.vue` |
| App folder row in Workspaces | The app's own folder, listed only with "Show application runs" on | app tile (initials, `slate-200`, 16 px) and the app's name; no × and no "+" | `components/workspace/history/WorkspaceHistoryWorkspaceSection.vue` |
| Run header actions | No "+" on an app's run | ⚙ read-only | `components/workspace/common/WorkspaceHeaderActions.vue`, `agent/AgentWorkspaceSurface.vue` |
| Secret field | Saves like any field | saved, not set, remove pending (Undo), store unavailable | `components/applications/setup/ApplicationConfigurationFieldInput.vue` |
| Applications settings card | Applications on/off and "Show application runs" | on/off; the switch is disabled while Applications are off | `components/settings/ApplicationsFeatureToggleCard.vue` |

## Journey Inventory

| Journey ID | Starting State | Goal | Completion State | IDs |
| --- | --- | --- | --- | --- |
| UXJ-001 | Applications, app not running | Enter, leave to other work, come back | The app is shown as left; it kept running | REQ-001…006 |
| UXJ-002 | App entered | Use Full screen and leave from it | Back beside the navigation, or on the earlier screen; the app is running | REQ-001…003 |
| UXJ-003 | App running with agents | See what its agents do | An app's run is open read-only in the run view | REQ-011, DEC-013 |
| UXJ-004 | App running | Stop it | Not running anywhere; its working agents stopped | REQ-007 |
| UXJ-005 | Application page | Set up agents, folder and settings | Saved; Enter becomes available | REQ-009, REQ-012 |

## Journey Details

- **UXJ-001: enter, leave, come back.**
  1. On Applications, click a card (Open) to reach the app's page, then press **Enter**.
  2. The main area shows the bar and "Starting Signal Desk…" with a spinner (VIS-004). The navigation stays.
  3. When the app is running, its page appears and a running row "● Signal Desk" appears under Applications, bold while shown (VIS-005). "N agents working" appears in the bar when its agents work.
  4. Click any navigation item, for example Agent Teams. That screen shows; the app keeps running; the row stays, now normal weight.
  5. Click the row (or Enter on the card or page). The app shows at once, its page as left (typed text kept), with no starting state.
- **UXJ-002: Full screen.**
  1. Click the Full screen button on the bar (VIS-005 → VIS-007). The navigation and the bar hide; the app fills the window, and only the floating button remains in the top-right corner.
  2. Click the floating button to open its menu (VIS-025). "Exit full screen" returns to beside the navigation. "Back to AutoByteus" returns to the screen used before entering (Applications when none). Agent activity, Configure, Reload page and Stop work as from the bar.
  3. Full screen is not remembered. Enter, or the running row, always opens the app beside the navigation.
  3. Either way the app keeps running. The next app entered opens in the mode last chosen.
- **UXJ-003: Agent activity.**
  1. Click "● N agents working" in the bar, or ⋯ → Agent activity. A side panel opens, titled "Signal Desk: agent activity". It shows the intro "The agents Signal Desk started. They aren't in your run list. Open one to see its work." and rows of agent, status, time and what it was asked (VIS-008).
  2. Clicking a row opens the normal run view (VIS-011). The message box is replaced by "🔒 Signal Desk runs this agent. Use Signal Desk to change its work." and "Open Signal Desk". The app keeps running, and its row stays in the navigation.
  3. The same list is on the application page as "Agent activity" (VIS-003).
- **UXJ-004: Stop.**
  1. ⋯ → Stop application, or Stop on the card or page.
  2. The dialog "Stop Signal Desk?" says "Signal Desk and its 2 working agents stop now. What it saved is kept. It starts again the next time you enter it." (VIS-010). With one working agent it says "and its working agent". With none, it doesn't mention agents. The buttons are Cancel and Stop application.
  3. On confirm, the button shows "Stopping…". The app's page closes, its running marks and row go, and its working agents show Stopped under Agent activity. If the user was in the app, they land on the screen used before entering.
- **UXJ-005: setup.**
  - The page shows Agents with the app's agent by name (VIS-002) and the Folder default. Choosing Custom folder shows a path field and Browse. A path that can't be found shows the warning (VIS-017).
  - Settings fields edit in place. One save row (Save, Cancel) appears only with unsaved changes. While changes are unsaved, Enter is disabled with "Save or cancel your changes first."
  - When setup is incomplete, Enter is disabled with the reason, such as "Service token is not set." (VIS-015).

## Screen And Surface Specification

| Surface ID | Surface | Route / Entry | Purpose And Primary Action | Layout | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Applications | `/applications` | Find an app; Enter or Stop a running one | Card grid; a running card has an emerald border, the chip, and Stop + Enter | VIS-001 |
| UIS-002 | Application page | `/applications/:id` | Enter; set up | Back link; header card; Agent activity (when there are runs); Agents; Settings | VIS-002, 003, 015–017, 020, 023 |
| UIS-003 | Entered app | `/applications/:id?view=app` (route unchanged) | Use the app | Bar and page in the main area beside the navigation | VIS-004–006, 008–010, 014, 018 |
| UIS-004 | Entered app, Full screen | same route; for this visit only | Use the app with the whole window | The app's page over the whole window; one floating button top-right with its menu | VIS-007, 021, 025 |
| UIS-005 | App's run, read-only | `/workspace`, a run opened from Agent activity, the run history or a link | See an app agent's work | Normal run view; the owned-run notice replaces the composer; no "+"; ⚙ read-only; the run's own stop stays | VIS-011, VIS-024 |
| UIS-006 | Run history with app runs | Left panel → Workspaces, with "Show application runs" on | Debugging | The app's folder is listed as "Signal Desk" (app tile) with its runs under their agent. A run row has Archive but no delete while the app is installed. With the switch off, the folder isn't listed | VIS-013, VIS-024 |
| UIS-007 | Applications settings card | Settings → Server Settings → Basics | Applications on/off; Show application runs | Card with a toggle and an inner row with a switch | VIS-012 |

## Interaction And State Transitions

| ID | From | Trigger | Feedback | Result | Side Effect |
| --- | --- | --- | --- | --- | --- |
| TR-001 | App page, not running | Enter | Bar + "Starting {{name}}…" | Running, page shown | Backend starts; running row appears |
| TR-002 | Entered | Any navigation, Back, or "Back to AutoByteus" (Full screen menu) | Other screen | App running, page kept | Full screen ends |
| TR-003 | Elsewhere | Running row, card Enter, or page Enter | App shown at once | Entered, as left | None |
| TR-004 | Entered | Full screen button (bar) | Navigation and bar hide; floating button appears | Full screen | None (not remembered) |
| TR-005 | Full screen | Floating button → Exit full screen | Navigation and bar return | Beside navigation | None |
| TR-006 | Entered | "N agents working" or ⋯ → Agent activity | Side panel | Activity open | None |
| TR-007 | Activity row | Click | Run view | Read-only run | App keeps running |
| TR-008 | Entered | ⋯ → Configure; change a field | Side panel; Save + Cancel with the running note | Saved | Applies to the app's new work; agents working now keep their settings |
| TR-009 | Entered | ⋯ → Reload page | Page reloads | Running | Backend untouched |
| TR-010 | Any Stop | Confirm | "Stopping…" | Not running | Backend and the app's runs end; marks go |
| TR-011 | Starting | Backend fails | "{{name}} couldn't start", with "Nothing was changed. Try again, or go back to AutoByteus.", Details and Try again | Failed | None |
| TR-012 | Settings | "Show application runs" on | Switch on | App runs listed in the run history | Server setting saved; the list refreshes |

## State Behavior

| Surface / State | Required Presentation And Copy | Visual ID |
| --- | --- | --- |
| Entered / starting | Bar (name, Full screen, ⋯); centred spinner with "Starting Signal Desk…" | VIS-004 |
| Entered / running, agents working | "● 2 agents working" in the bar | VIS-005 |
| Agent status words (one rule) | **Working**: the agent is doing work now (pulsing `emerald` dot). **Done**: it finished and waits (`slate-300` dot). **Stopped**: Stop or a single-run stop ended it while it was working (`slate-300` dot). **Failed**: it ended with an error (`red-500` dot). "N agents working" counts Working only. After Stop, Working rows become Stopped and Done rows stay Done | VIS-003, VIS-008 |
| Page or Configure / app running, unsaved changes | Under Save + Cancel: "Changes apply to Signal Desk's new work. Agents working now keep their current settings." (`text-sm slate-500`). Nothing when the app isn't running | VIS-009 |
| Entered / couldn't start | Card with a red triangle, "Signal Desk couldn't start", "Nothing was changed. Try again, or go back to AutoByteus.", Details (folded) and **Try again** | VIS-014 |
| Card and page / running | "Running · 2 agents working" chip, Stop, Enter | VIS-001, VIS-003 |
| Page / setup incomplete | Enter disabled; the reason under it in `amber-700` | VIS-015 |
| Page / unsaved changes | Save + Cancel row; Enter disabled with "Save or cancel your changes first." | VIS-017 |
| Agent activity / empty | "{{name}} hasn't started any agents yet." | — |
| Agent line / optional off | "not used"; the fields hide | — (built; shown in round 2 as h05) |
| Agent line / earlier choice, gone, names none | "your earlier choice" with "Use the app's agent"; "isn't available any more" with "Use the app's agent"; "Choose an agent" dropdown | — (built; no synthetic app shows them) |
| Secret / saved, not set, store unavailable | Placeholder "Saved. Type to change it." or "Not set"; when the store is unavailable, the field is off with "Can't be saved right now: the secret store isn't available." | VIS-009, VIS-015 |

## Content, Labels, Validation, And Feedback

- **Voice:** plain, short sentences; the app's name; the name "AutoByteus". No developer terms: slot, manifest, execution resource, runtime orchestration.
- **Labels (en / zh-CN):**
  - Full screen / 全屏
  - Exit full screen / 退出全屏
  - AutoByteus (back)
  - Agent activity / 智能体活动
  - Configure / 配置
  - Reload page / 重新加载页面
  - Stop application / 停止应用
  - Stop, Enter, Open
  - N agents working / N 个智能体工作中
  - Running
  - Default folder / 默认文件夹
  - Custom folder / 自定义文件夹
  - Browse
  - Use the default folder
  - comes with the app / 应用自带
  - Use the app's agent
  - Show application runs
  - Changes apply to {{name}}'s new work. Agents working now keep their current settings. / 更改将用于 {{name}} 的新工作。正在工作的智能体保持当前设置。
- **Removed:** the slot's manifest description (developer wording; founder question, round 3). An app's own one-line description in the header stays, because it is the app developer's text.

### Form And Input Validation

| Field | Rule | Trigger | Message |
| --- | --- | --- | --- |
| Custom folder | Must exist on the node | On input | "This folder can't be found." with "Use the default folder" |
| Required setting / secret | Must be set | On load and on edit | "{{label}} is not set." (under the field and under Enter) |

## Responsive And Platform Behavior

| Context | Layout | Interaction |
| --- | --- | --- |
| Desktop ≥ `md`, beside navigation | Left panel docked; the app in the main area | The navigation is the way out |
| Narrow (390 px) | The left strip of icons stays; the app gets the rest; the bar shows the name (truncated), "● N", Full screen and ⋯ (VIS-018) | The strip's Applications icon opens the drawer with the running row (VIS-019) |
| Full screen, any width | The strip and bar hide; the floating button stays top-right (VIS-021) | The floating button's menu: Exit full screen, Back to AutoByteus |
| Phone app | N/A (no Applications, DEC-010) | — |
| Desktop browser vs desktop app | Same, except Browse appears only in the desktop app | — |

## Accessibility And Keyboard Behavior

- The bar's Full screen button is a `button` with an `aria-label` and title ("Full screen").
- The floating button has the label "AutoByteus controls for {{name}}", shown as a visible hover tooltip (`title`) and as its `aria-label`, with `aria-haspopup="menu"` and `aria-expanded`. Its menu works like the bar's: focus moves to the first item, arrow keys move between items, and Esc closes the menu and returns focus to the button.
- The running row has `aria-current="page"` while shown.
- The menu has `role="menu"`; arrow keys move between items, Esc closes and returns focus to ⋯, and the first item gets focus on open.
- Side panels are `role="dialog"` with `aria-modal`. Focus moves into the panel, and Esc or × closes it.
- The folder choice is a `radiogroup` of two `radio` buttons. The optional-slot switch has `role="switch"`.
- The working count has a full `aria-label` when only the number shows.
- Contrast: the new text uses the existing `emerald-700`, `gray-700`, `amber-700` and `red-600` on white.

## Motion And Transitions

- The working dot pulses (`animate-pulse`); with reduced motion it doesn't.
- The spinner while starting and stopping is the shell's existing spinner; it doesn't spin with reduced motion.
- The left panel hides and returns in Full screen with the shell's existing panel transition. There is no new animation.

## Data, Contract, And Mock Boundaries

| Boundary | UI Reference | Production: Required Or Unknown |
| --- | --- | --- |
| Running status | `localStorage` stands in for the node | From the node (DEC-008); every window agrees |
| Page kept alive while away | A hidden mounted iframe | **Unproven in Electron** (REQ-004): must be checked |
| Stop ends the app and its runs, and it stays stopped | Timer and state | **Unproven** (new node work, REQ-007) |
| Full screen | Per visit, in memory | Per visit; ends on leaving; never remembered |
| App's agent runs | Fixed synthetic runs (live at +4 s and +9 s) | From run metadata (`applicationExecutionContext` / `applicationBinding`) |
| Run view of an app run | Says "Offline", with no single-run stop | The run view's own live status and stop apply; the notice and no "+" hold however it is opened; after the app is removed, its runs are ordinary history |
| Deleting an app's run | No delete on its row (every app in the reference is installed) | No delete while the app is installed; Archive allowed; after removal, delete as for any run |
| App folder in Workspaces | Listed from the app-run history group when the switch is on | Listed by the node only with "Show application runs" on (like internal agents' folders); named after the app |
| Changes saved while running | Note only (the reference has no effect to show) | The app reads its setup and settings live for each new work (Solution Designer, round 1 answer) |
| Folder exists | "absolute or a known workspace" stands in | The node checks the path |
| Selection preview | Synthetic REST answer | The existing endpoint |

## Final Visual Reference Inventory

All 1440×900 unless noted. Illustrative throughout:
- app names and descriptions;
- the synthetic app page inside the frame (the "Sorting incoming signals" content);
- run texts;
- counts and times;
- paths other than the folder pattern.

| Visual ID | Surface / State | Viewport | Image Path | Requirements-Defining Details |
| --- | --- | --- | --- | --- |
| VIS-001 | Applications, one running | 1440 | `visual-references/VIS-001-applications-running.png` | Chip under the name; Stop + Enter; running row under Applications |
| VIS-002 | Application page, not running | 1440 | `visual-references/VIS-002-application-page.png` | Header + Enter; Agent activity; agent by name; Runtime, Model; Default folder path; Settings |
| VIS-003 | Application page, running | 1440 | `visual-references/VIS-003-application-page-running.png` | Chip; Stop + Enter; Working / Done rows |
| VIS-004 | Starting | 1440 | `visual-references/VIS-004-starting.png` | Bar beside navigation; no count yet; spinner and text |
| VIS-005 | Entered beside navigation | 1440 | `visual-references/VIS-005-entered-beside-navigation.png` | Bold running row; bar: name, count, Full screen, ⋯; no back button |
| VIS-006 | Bar menu | 1440 | `visual-references/VIS-006-bar-menu.png` | Item order; divider; red Stop |
| VIS-007 | Full screen | 1440 | `visual-references/VIS-007-full-screen.png` | No navigation, no bar; the app's page fills the window; the floating button top-right with the working dot. (The app's header is the app's own) |
| VIS-008 | Agent activity panel | 1440 | `visual-references/VIS-008-agent-activity-panel.png` | Title, intro, rows; scrim over the app area only |
| VIS-009 | Configure panel, a change while running | 1440 | `visual-references/VIS-009-configure-panel.png` | Same sections as the page; secret placeholder; Save + Cancel; the running note |
| VIS-010 | Stop confirmation | 1440 | `visual-references/VIS-010-stop-confirmation.png` | Title, count sentence, buttons |
| VIS-011 | App's run, read-only | 1440 | `visual-references/VIS-011-application-run-read-only.png` | Notice replaces the composer; "Open Signal Desk". ("Offline" is a reference limit) |
| VIS-012 | Settings Applications card | 1440 | `visual-references/VIS-012-settings-applications-card.png` | "Use applications on this node."; the Show application runs row |
| VIS-013 | Run history with app runs | 1440 | `visual-references/VIS-013-run-list-with-application-runs.png` | "Signal Desk" with its app tile as a workspace row; its runs under Documentation Writer; no × and no "+" on it. (Row times and dots are fixture values) |
| VIS-014 | Couldn't start | 1440 | `visual-references/VIS-014-could-not-start.png` | Card copy; Try again |
| VIS-015 | Setup incomplete | 1440 | `visual-references/VIS-015-setup-incomplete.png` | Disabled Enter with reason; "Not set" secret |
| VIS-016 | Two slots, optional team | 1440 | `visual-references/VIS-016-two-slots-optional-team.png` | Slot names as headings; team switch; the team's Default folder (the app's folder); "Different model for each member" below |
| VIS-017 | Custom folder missing | 1440 | `visual-references/VIS-017-custom-folder-missing.png` | Field + Browse; warning + link; Save/Cancel; Enter disabled reason |
| VIS-018 | Entered, narrow | 390×844 | `visual-references/VIS-018-narrow-entered.png` | Strip kept; "● 2"; Full screen; ⋯ |
| VIS-019 | Drawer with running row | 390×844 | `visual-references/VIS-019-narrow-navigation-running-row.png` | Row under Applications (the grey on the row is pointer hover) |
| VIS-020 | Application page, narrow | 390×844 | `visual-references/VIS-020-narrow-application-page.png` | Stacked fields; Enter under the description |
| VIS-021 | Full screen + menu, narrow | 390×844 | `visual-references/VIS-021-narrow-full-screen-menu.png` | Strip and bar hidden; the floating button's menu |
| VIS-022 | zh-CN entered + menu | 1440 | `visual-references/VIS-022-zh-entered-menu.png` | Chinese labels |
| VIS-023 | zh-CN application page | 1440 | `visual-references/VIS-023-zh-application-page.png` | Chinese labels; 应用自带; 默认文件夹 / 自定义文件夹 |
| VIS-025 | Full screen menu | 1440 | `visual-references/VIS-025-full-screen-menu.png` | Menu order, dividers and labels; red Stop |
| VIS-024 | App's run opened from the run history | 1440 | `visual-references/VIS-024-application-run-from-history.png` | The same notice as from Agent activity; no "+" in the header; ⚙ kept; the run row offers Archive only (no delete) |

## Linked UI Reference Evidence

- Runnable UI reference: the ticket worktree above; run it with `ui-reference-runbook.md`.
- Ticket record: `product-ticket.md` (every round and its checks).
- Change history: `design-change-log.md`.
- Scenario switches: `autobyteus.prototype.scenario=apps_start_fails` (couldn't start); `autobyteus.prototype.context=electron_internal` (Browse).

## Implementation Fidelity Boundary

- **Must preserve:**
  - the app in the main area beside the navigation by default;
  - Enter always beside the navigation;
  - Full screen showing only the app and the one floating button (not remembered);
  - the bar's order and contents, and the floating menu's order and contents;
  - leaving never stopping;
  - running rows, dot, chip and the card actions;
  - the menu items and order;
  - the Stop dialog copy with the count;
  - app runs out of the run list, Agent activity, and the read-only notice;
  - the page sections and the removed items;
  - the folder choice and secret behaviour;
  - the en/zh wording.
- **Not prescriptive:** how the reference stores state (`localStorage`, timers, fixtures) and how the kept page is implemented.
- **May vary:** all fixture content (see the inventory note).

## Out Of Scope

- Single-run stop from Agent activity.
- A screen for removing an application (its past runs then return to the list).
- Auto-start after restart (FU-732-01).
- The phone.

## Open Decisions And Risks

- None open. Answered by the Solution Designer: changes saved while an app runs apply to its new work. Round 3's requirement updates (REQ-001, REQ-003, AC-001, AC-002) are with the Solution Designer.
- **Risks (unproven):**
  - the page kept alive in Electron (REQ-004);
  - Stop holding (REQ-007);
  - the run view's live status for app runs.

## Final Consistency Check

- User confirmation is recorded: Yes
- Design repository/root, source pin and UI reference revision are recorded: Yes
- Ticket record, ticket folder and linked artifacts agree: Yes
- Every in-scope journey is specified: Yes
- Every surface and state needed has a final visual reference: Yes, except the rare agent-line cases, which are built and described but not shown by any synthetic app
- Every section covers the affected scope: Yes
- Recorded values come from the product or the approved change: Yes
- UI reference, screenshots and this specification agree: Yes
- Final visuals have no unintended clipping or overlap: Yes (the secret placeholder was shortened to fit the Configure panel)
- Illustrative content is marked: Yes
- Mocked boundaries and unproven behaviour are explicit: Yes
- Artifact paths agree: Yes
