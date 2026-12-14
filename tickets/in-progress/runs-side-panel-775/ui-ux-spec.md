# UI/UX Specification: runs-side-panel-775

The final screenshots in `visual-references/` are normative. Every visible detail in them is requirements-defining unless this specification marks it illustrative.

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: `runs-side-panel-775` (Project Task autobyteus-775).
- Related requirements revision: SR-001 requirements; approval SR-002.
- Related IDs: UC-001..UC-013, REQ-001..REQ-012, AC-001..AC-012, DEC-001..DEC-012.
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`.
- Review URL (during review): `http://127.0.0.1:3775/workspace`.
- User confirmation: SR-002 in `/Users/normy/autobyteus_org/autobyteus-worktrees/runs-side-panel-775/tickets/in-progress/runs-side-panel-775/solution-revision-record.md`.
  - The Solution Designer approved round 1 (`ec862802`) under the founder's standing rule `founder-rule-solution-designer-approves-ui-design` (2026-12-13).
  - Every decision was answered as recommended. Variant (a) of DEC-002 was rejected. DEC-011 was later revised at SR-003 (requirements-doc.md) without changing the looks.
  - The approval also added three corrections, applied here as DEC-010, DEC-011 and DEC-012.
- Final check: 2026-12-14.

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo`.
- Frontend: `autobyteus-web`, the desktop default layout (`layouts/default.vue`, `components/AppLeftPanel.vue`, `components/layout/LeftSidebarStrip.vue`).
- Pinned source revision: `origin/personal@2102e534b9`.
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`, ticket branch `design/runs-side-panel-775`.
  - Accepted base: `personal@c08f76ca`, which includes the run-section refresh `run-section-baseline-refresh-775` (`2433cfe1`).
- UI reference revision: the final ticket commit, recorded in `product-ticket.md` (Delivery).
- Ticket folder: `tickets/done/runs-side-panel-775/` after integration.
- Baseline report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`, plus the run-section refresh evidence in `tickets/done/run-section-baseline-refresh-775/`.

## Problem And Design Rationale

- **User problem.** Today the desktop left panel stacks the menu and the run section in one column with an up/down slider. With many runs, the run section pushes menu items out of view (founder screenshots 41 and 42). The founder wants:
  - the menu always fully visible;
  - Runs as a menu button that pushes out a second panel beside the menu;
  - no slider;
  - one click to switch runs.
- **Key decisions:**
  - The runs panel is a second column. It holds today's run section unchanged: view name, View menu, Runs / Workspaces / Projects views, rows, arrows and actions. So autobyteus-648's row work needs no layout change (REQ-012).
  - While the panel is open, the menu becomes the existing 50 px icon strip. This saves 174 px compared with full names beside the panel. While the panel is closed, the menu shows full names (DEC-002 (b)).
  - The panel stays open until the user closes it with Runs. It is remembered, and it is open on first start (DEC-001). This keeps one-click run switching without extra steps.
  - While the panel is closed, a dot on Runs says a run is working. It is the rows' own running dot: blue and pulsing. Green is Idle in the rows, so the brief's green was not used (DEC-003).
  - In a narrow window, the strip stays and the panel opens over the content (DEC-005). That is the same drawer pattern the product uses for its other over-content panels.
- **Alternatives rejected:**
  - (a) Full names beside the open panel: costs 174 px of centre width for labels the icons already carry (DEC-002).
  - Auto-closing the panel after a run choice on wide windows: breaks one-click switching (DEC-001).
  - A separate close control inside the panel: the Runs button closes it, and a second control would duplicate it.
  - A "waiting for you" signal: out of scope (DEC-003).

## Scope And Experience Goal

- **User:** the desktop app user who works across many runs.
- **Context:** every page of the desktop default layout (not immersive pages, not `/mobile`).
- **Goal:** reach every menu item at any time, and switch runs in one click.
- **Observable success:**
  - The menu is fully visible at every height from the DEC-006 floor up.
  - The runs panel opens and closes with Runs.
  - The open run's row is in view when the panel appears.
  - A closed panel still tells the user that a run is working or failed.
- **In scope:** the menu column (names and icons), the Runs button, the docked runs panel, the narrow-window panel over the content, the short-window floor, and focus behaviour.
- **Non-goals:**
  - row look and arrows (648, 751);
  - the set of menu items;
  - the right panel;
  - the phone `/mobile`;
  - run states.

## Related Requirements And Acceptance Criteria

| ID | UI/UX Obligation | Covered By |
| --- | --- | --- |
| REQ-001 / AC-001 | Menu in its own column; every item, Settings and the updates entry visible down to the floor (DEC-006, DEC-010); below it only the middle list scrolls | UIS-001, UIS-002, VIS-012..VIS-015 |
| REQ-002 / AC-002 | No slider, no run section under the menu; the old stored height has no effect | UIS-001, UIS-002 |
| REQ-003, REQ-012 / AC-003 | Runs opens the runs panel beside the menu with the view name, View menu and remembered view | TR-001, VIS-001, VIS-008, VIS-009 |
| REQ-004 / AC-004 | The panel stays open across runs and pages; one click per run | UXJ-001, VIS-002, VIS-003 |
| REQ-005 / AC-005 | Runs closes the panel in one action; the menu stays (full names); the centre takes the width | TR-002, VIS-004 |
| REQ-006 / AC-006 | Running dot (blue, pulsing) or failed dot (red) on Runs while the panel is closed; Runs lit while a run is shown | TR-006, TR-007, VIS-005, VIS-011, VIS-017d |
| REQ-007 / AC-007 | Narrow: icon strip; the panel over the content; a run choice, Escape or a backdrop click closes it; focus returns to Runs | UXJ-003, VIS-017a..c |
| REQ-008 / AC-008 | `/mobile` unchanged | Not touched |
| REQ-009 / AC-009 | Run section unchanged; the open run revealed whenever the panel appears | TR-003, VIS-006, VIS-007 |
| REQ-010 / AC-010 | Open/closed remembered; open on first start | TR-008 |
| REQ-011 / AC-011 | Docs (engineering) | N/A here |
| AC-012 | Built left side matches these references | All VIS |

## Visual Language

- **Existing language kept.** The product's white menu surfaces, gray-200 borders, gray-100 lit rows, indigo-500 focus rings, gray-900 tooltips, Iconify icons, and the run section's own header, View menu and rows.
- **Layout, panel open (docked):**
  - the icon strip, 50 px;
  - the runs panel, today's left-panel width: default 320 px, resizable 260–520 px with today's 6 px drag handle at its right edge;
  - the centre;
  - the right panel, as today.
- **Layout, panel closed:**
  - the full-names menu, 224 px (`w-56`), with a gray-200 right border;
  - no drag handle;
  - the centre.
- **Full-names menu:**
  - Nav padding is 8 px horizontal and 12 px vertical, with 4 px between rows.
  - Rows are today's menu rows: 12 px horizontal and 8 px vertical padding, 8 px gap, 14 px medium text, 16 px icons, 6 px radius.
  - Footer: Settings, plus the updates pill when updates wait.
- **Icon strip:**
  - Today's strip buttons: 8 px padding, 20 px icons, 6 px radius.
  - The spacing between icons is 8 px, or 4 px when the icons do not fit at 8 px (DEC-010).
  - Settings and the updates icon sit at the bottom and never scroll.
- **Runs button, full names:**
  - A menu row with icon `ph:tree-view` (16 px) and the label "Runs".
  - A 16 px chevron in gray-400 at the right: pointing right while the panel is closed, left while it is open (the open state is shown only in narrow use).
- **Runs button, icons:** a strip button with icon `ph:tree-view` (20 px).
- **Runs button signal dot:**
  - 8 px circle at the icon's top right: −4 px with names, −2 px with icons.
  - 2 px ring, white (gray-100 when the button is lit).
  - Running: `blue-500` with the product's pulse (`animate-pulse`). Failed: `red-500`, still.
  - Shown only while the panel is closed (docked) or not showing (narrow).
- **Runs lit state:** gray-100 background and gray-900 text while the centre shows a run, like a page row. It is not lit merely because the panel is open; open/closed is shown by the panel itself and `aria-expanded`.
- **Draft icons in the strip:** one per kept Draft, directly under Chat.
  - Icon `heroicons:document-text` at 16 px, 6 px padding.
  - gray-400, gray-600 on hover, and lit gray-100 / gray-900 while that Draft is open.
- **Runs panel header:** today's run-section header (view name, `…` View menu) with **no top rule**. The rule separated the section from the menu above it, and the panel has nothing above it (approved design change).
- **Narrow panel over the content:**
  - The panel starts at the strip's right edge (50 px). Its width is the same panel width, capped at the window width minus 50 px.
  - Shadow `shadow-2xl`.
  - Backdrop: black at 30 % over everything right of the strip. The strip stays clear and usable.
- **Tooltips:**
  - Icon strip tooltips are today's gray-900 tooltips, to the right of the icon.
  - The Runs tooltip reads "Show runs" or "Hide runs", plus " · N running" or " · N failed" while the dot shows.

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Full-names menu | Menu while the panel is closed | Rows, Chat pencil, Draft rows, running-app rows, Runs row, footer | `components/AppLeftPanel.vue` |
| Icon strip | Menu while the panel is open, and in narrow windows | Normal / compact spacing, scrolling below the floor, Draft icons, app dot | `components/layout/LeftSidebarStrip.vue` |
| Runs button | Opens and closes the runs panel | Names / icon; closed, open; lit; running dot, failed dot; focus | `components/layout/RunsMenuButton.vue` |
| Runs panel | Hosts the run section | Docked, over the content | `components/layout/LeftRunsPanel.vue`, `layouts/default.vue` |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-001 | Desktop, wide window | Panel open, a run shown | Work across runs and pages | Panel open, any run one click away | UC-002..UC-004, UC-010, REQ-003..REQ-006, REQ-009 |
| UXJ-002 | Desktop, short window | Menu with Drafts, a running app and updates | Reach every menu item | Every item visible down to the floor | UC-001, UC-009, REQ-001 |
| UXJ-003 | Desktop, narrow window (< 768 px) | Strip only | Open a run | Run shown, panel closed, focus on Runs | UC-007, REQ-007 |
| UXJ-004 | Keyboard | Any page | Open and close the panel, enter it | Focus where the user expects it | REQ-005, REQ-007 |

## Journey Details

**UXJ-001, the critical journey.**

1. A run is open. The panel is open beside the icon strip, and Runs is lit (VIS-001).
2. The user clicks another run's row. It opens in one click and the panel stays (VIS-002).
3. The user clicks Skills in the strip. Skills opens, and the panel stays with the last run row highlighted, as today (VIS-003).
4. The user clicks a run row and is back in a run in one click.
5. The user clicks Runs. The panel closes and the menu shows full names, with Runs under Chat and a right chevron. The centre takes the width (VIS-004).
6. A run starts working. A blue pulsing dot appears on Runs; the tooltip says "Show runs · 1 running" and the name says "Runs, 1 running" (VIS-005). When no run works, the dot goes.
7. The user clicks Runs. The panel opens and the open run's row is scrolled into view, with its ancestry unfolded (VIS-006). The same applies to an older run deep in a long list (VIS-007).

Also covered: the View menu switches views inside the panel (VIS-008, VIS-009). With the panel closed, the empty centre's "Open runs/history" opens the panel and moves focus into it (DEC-012, VIS-010a/b).

**UXJ-002, short windows.**
- A Draft appears as a row under Chat in the names menu, and as a Draft icon under Chat in the strip (tooltip = the Draft's text; one click reopens it).
- A running application keeps today's row under Applications (names) and today's dot on the Applications icon (strip).
- Runs moves down one row per Draft (accepted).
- Floors and scrolling follow DEC-010 (VIS-012..VIS-015).

**UXJ-003, narrow windows.**
1. The strip shows (VIS-017a).
2. Runs opens the panel over the content with a backdrop, and focus moves into the panel (VIS-017b).
3. Choosing a run opens it and closes the panel; focus returns to Runs (VIS-017c).
- Escape, or a click on the backdrop, also closes the panel and returns focus to Runs.
- A route change, or the window growing to docked width, closes it.
- With the panel closed, the dot and tooltip work as on wide windows (VIS-017d).

**UXJ-004, keyboard.** See Accessibility (VIS-016a..c).

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Left side, panel open (docked) | Any default-layout page, window ≥ 768 px | Menu plus runs | Strip 50 · panel 320 (260–520) · handle 6 | VIS-001..VIS-003, VIS-006..VIS-009, VIS-012, VIS-019 |
| UIS-002 | Left side, panel closed | Same | Menu with names | Names menu 224 | VIS-004, VIS-005, VIS-010a, VIS-011, VIS-013 |
| UIS-003 | Runs panel over the content | Window < 768 px, Runs | Pick a run | Strip · panel over the content · backdrop | VIS-017b |
| UIS-004 | Runs button | Under Chat in both menus | Open/close the panel; run signal | See Visual Language | VIS-004, VIS-005, VIS-011, VIS-016 |

## Interaction And State Transitions

| ID | From State | Trigger | Immediate Feedback | Resulting State | Side Effect | Next Actions |
| --- | --- | --- | --- | --- | --- | --- |
| TR-001 | Docked, closed | Click / Enter / Space on Runs | Panel appears; menu becomes the strip | Docked, open; focus in the panel | Open remembered | Pick a run, change view, Runs |
| TR-002 | Docked, open | Runs | Panel goes; menu shows names | Docked, closed; focus on the names menu's Runs | Closed remembered | Runs, any page |
| TR-003 | Any, a run shown | Panel appears (TR-001, TR-005, reload) | Open run's row scrolled into view, ancestry unfolded | — | — | — |
| TR-004 | Panel open | Click a row | Run opens in the centre; row highlighted | Panel stays open (docked) | — | Next run in one click |
| TR-005 | Narrow, strip | Runs | Panel over the content with backdrop | Focus in the panel | Not remembered | Pick a run, Escape, backdrop |
| TR-006 | Narrow, panel over the content | Row click / Escape / backdrop click / route change | Panel and backdrop go | Strip; focus on Runs | — | — |
| TR-007 | Panel closed or not showing | A listed run starts working | Blue pulsing dot on Runs; name "Runs, N running" | — | — | Runs |
| TR-008 | Panel closed | No run working, a run's latest turn failed | Red dot; name "Runs, N failed" | — | — | Runs |
| TR-009 | Panel closed, empty centre | "Open runs/history" | Panel opens (docked) or over the content (narrow) | Focus in the panel | — | Pick a run |
| TR-010 | Any | Reload / restart | Panel open or closed as left; open on first start | — | — | — |

## State Behavior

| Surface / State | Trigger | Presentation | Actions | Exit | Visual ID |
| --- | --- | --- | --- | --- | --- |
| Runs, panel open | TR-001 | No dot; `aria-expanded=true`; tooltip "Hide runs" | Close | TR-002 | VIS-009 |
| Runs, closed, idle | TR-002 | No dot; right chevron | Open | TR-001 | VIS-004 |
| Runs, closed, running | TR-007 | Blue pulsing dot | Open | Run ends | VIS-005, VIS-017d |
| Runs, closed, failed | TR-008 | Red dot | Open | Failure cleared or a run works (blue wins) | VIS-011 |
| Runs lit | A run is shown in the centre | gray-100 / gray-900 | — | Another page | VIS-001, VIS-005 |
| Long run list | 30+ rows | The panel scrolls; the menu does not | — | — | VIS-007 |
| Short window | Height below the normal-spacing fit | Strip icons 4 px apart | — | — | VIS-014a |
| Below the floor | Height below the floor | Only the middle list scrolls; Settings and updates stay | Scroll | — | VIS-015 |

## Content, Labels, Validation, And Feedback

- **Voice:** the product's short labels.
- **Runs button label:** "Runs" / "运行".
- **Tooltip:** "Show runs" / "显示运行" and "Hide runs" / "隐藏运行". While the dot shows, " · {count} running" / " · {count} 个运行中", or " · {count} failed" / " · {count} 个失败".
- **Accessible name:** "Runs", or "Runs, {count} running" / "Runs, {count} failed".
- **Draft icon:** tooltip and name are the Draft's text, as the Draft row shows it.
- **Everything else:** existing copy (empty state "Open runs/history", run section, View menu).
- **Validation:** N/A, no inputs.

### Form And Input Validation

N/A.

## Responsive And Platform Behavior

| Context | Range | Layout | Interaction |
| --- | --- | --- | --- |
| Docked | Window ≥ 768 px (the product's `md` breakpoint) | Panel open: strip + panel + handle; closed: names menu. The right panel follows today's capacity policy with the left width just described (at 1200 px, open → right panel shows as its strip; closed → it docks) | TR-001/002 |
| Narrow | < 768 px | Strip only; panel over the content | TR-005/006 |
| Narrowest docked | 768 px | Strip + panel 320 + centre ≈ 395 + right strip | VIS-019 |
| Short windows (DEC-006, DEC-010) | Height | **The floor is the shortest height where the whole menu fits.** With one Draft, one running application and the update entry: **589 px** with the icon strip (at its 4 px spacing; 634 px at 8 px) and **579 px** with full names. With none of them: 517 px (strip) and 512 px (names). **Each further Draft adds one row (names) or one icon (strip)**, and Drafts have no cap. Below the floor only the middle list scrolls | — |
| Immersive pages | — | Unchanged | — |
| Phone `/mobile` | — | Unchanged (REQ-008) | — |

## Accessibility And Keyboard Behavior

- **Target:** the product's existing level: visible focus, named controls, keyboard operable.
- **Focus order:** the menu in visual order. Chat, then any Draft icons/rows, then Runs, then the pages, with Settings last.
- **Opening the panel** (Runs, or "Open runs/history") moves focus to the panel region (`tabindex=-1`); the next Tab is the View menu (VIS-016c).
- **Closing with Runs** moves focus to the names menu's Runs (VIS-016b).
- **Narrow:** closing by a row, Escape or the backdrop returns focus to Runs.
- **Keyboard:** Runs is a native button, so Enter and Space toggle it. Escape closes the narrow panel.
- **Roles and states:** Runs has `aria-expanded`, and its name carries the running/failed count. The narrow panel is `role="dialog"` with today's drawer focus handling. The dot and tooltip are `aria-hidden`; their meaning is in the name.
- **Focus ring:** indigo-500, 2 px; inset on the names row.
- **Contrast:** the existing tokens. The dot has a 2 px ring so it reads against the icon.

## Motion And Transitions

- The running dot uses the product's `animate-pulse`, only under `motion-safe`. With reduced motion the dot is still.
- The panel appears and disappears without animation, like today's left panel.
- Tooltips use today's fade.
- Durations and easing: the product's existing values.

## Data, Contract, And Mock Boundaries

| Boundary | UI Dependency | UI Reference Behavior | Production Behavior |
| --- | --- | --- | --- |
| Runs dot (DEC-011, revised SR-003) | Running / failed counts | **Illustrative:** counts the list's entries with the rows' own state | Counts **the runs the run list has read, whatever view is chosen, plus their delegated runs**. A top-level run counts as running as its row shows it, **or when one of its delegated runs is running** (e.g. a Project Task Manager that is idle while its delegated Teams work). Red when a row shows Error and no run is running, as the rows show it. Under the Workspaces view the list holds only the 6 newest Agent runs per agent and folder, so an older live run started from another client is not counted: follow-up FU-775-01, not part of this ticket |
| A run working | Run status | A scripted 20 s turn after the user sends a message to an `rs-` run | Real run status stream |
| Panel open/closed | Remembered state | localStorage `autobyteus.leftPanel.runsPanelOpen`, default open | Remembered across restarts (REQ-010); storage is engineering's choice |
| Panel width | Resize | Today's 260–520 px handle; not remembered in the reference (nor in the source today) | REQ-010: remembered if resizable |
| Review seeds | Starting state | `autobyteus.prototype.runSection=calm` (no run working at start) and `autobyteus.prototype.designOnlyLayers=off` (other tickets' demo layers; with them on, four rows show failed, as in VIS-011) | N/A |
| Drafts, running apps, updates | Menu content | Existing design-repo fixtures and flows | Existing product behavior |

## Final Visual Reference Inventory

All references are at 1200×800 at device scale 2 unless noted. They are in `visual-references/`.

| Visual ID | Journey / Surface / State | Viewport | Image Path | Requirements-Defining | Illustrative |
| --- | --- | --- | --- | --- | --- |
| VIS-001 | UXJ-001.1 panel open, run shown, Runs lit | 1200×800 | `VIS-001-panel-open-run-shown.png` | Strip, panel, header without top rule, Runs lit | Run names, times, statuses |
| VIS-002 | UXJ-001.2 second run in one click | 1200×800 | `VIS-002-second-run-one-click.png` | Panel stays; row highlight | Rows |
| VIS-003 | UXJ-001.3 Skills, panel stays | 1200×800 | `VIS-003-skills-panel-stays.png` | Panel stays; Skills lit, Runs not | Skills content |
| VIS-004 | UXJ-001.5 panel closed | 1200×800 | `VIS-004-panel-closed-full-names.png` | Names menu, Runs under Chat with chevron, lit | Centre content |
| VIS-005 | UXJ-001.6 run working, closed | 1200×800 | `VIS-005-closed-run-working-dot.png` | Blue dot on Runs | Run text |
| VIS-006 | UXJ-001.7 reopened, row in view | 1200×800 | `VIS-006-reopened-open-row-in-view.png` | Open row in view | Rows |
| VIS-007 | Long list, older run revealed | 1200×800 | `VIS-007-long-list-older-run-revealed.png` | Panel scrolls; open row revealed | Rows, counts |
| VIS-008 | View menu in the panel | 1200×800 | `VIS-008-view-menu-in-panel.png` | Unchanged View menu | — |
| VIS-009 | Projects view; Runs tooltip "Hide runs" | 1200×800 | `VIS-009-projects-view-runs-tooltip.png` | Tooltip | Project names |
| VIS-010a | Closed, empty centre | 1200×800 | `VIS-010a-closed-empty-state.png` | Names menu, "Open runs/history" | — |
| VIS-010b | DEC-012: "Open runs/history" opens the panel | 1200×800 | `VIS-010b-open-runs-history-opens-panel.png` | Panel open, strip | — |
| VIS-011 | Closed, failed dot | 1200×800 | `VIS-011-closed-failed-dot.png` | Red dot | Which runs failed |
| VIS-012 | Open: Draft icon (tooltip), app dot, updates | 1200×800 | `VIS-012-open-icons-draft-app-update.png` | Draft icon under Chat, Runs under it | Draft text, app |
| VIS-013 | Closed: Draft row, app row, updates pill | 1200×800 | `VIS-013-closed-names-draft-app-update.png` | Row order | Names, count |
| VIS-014a | Strip at its floor | 1200×589 | `VIS-014a-icons-at-floor-589.png` | Everything visible, 4 px spacing | — |
| VIS-014b | Names at its floor | 1200×579 | `VIS-014b-names-at-floor-579.png` | Everything visible | — |
| VIS-015 | Below the floor | 1200×560 | `VIS-015-below-floor-middle-list-scrolls.png` | Middle list scrolled; Settings and updates fixed | — |
| VIS-016a | Focus on Runs (strip) | 1200×800 | `VIS-016a-focus-runs-icon.png` | Focus ring | — |
| VIS-016b | Enter closes; focus on Runs (names) | 1200×800 | `VIS-016b-enter-closes-focus-on-runs.png` | Focus ring inset | — |
| VIS-016c | Enter opens; Tab lands on the View menu | 1200×800 | `VIS-016c-enter-opens-focus-in-panel.png` | Focus in the panel | — |
| VIS-017a | Narrow, strip | 700×800 | `VIS-017a-narrow-strip.png` | Strip only | — |
| VIS-017b | Narrow, panel over the content | 700×800 | `VIS-017b-narrow-panel-over-content.png` | Backdrop leaves the strip clear | — |
| VIS-017c | Narrow, run chosen | 700×800 | `VIS-017c-narrow-run-chosen-panel-closes.png` | Panel closed, Runs lit | Run |
| VIS-017d | Narrow, running dot with tooltip | 700×800 | `VIS-017d-narrow-running-dot-tooltip.png` | "Show runs · 1 running" | Run |
| VIS-018a | zh-CN, tooltip 隐藏运行 | 1200×800 | `VIS-018a-zh-CN-open-tooltip.png` | Copy | — |
| VIS-018b | zh-CN, closed, 运行 | 1200×800 | `VIS-018b-zh-CN-closed.png` | Copy | — |
| VIS-019 | Narrowest docked | 768×800 | `VIS-019-768-narrowest-docked.png` | Docked at 768 | Rows |

## Linked UI Reference Evidence

- **Runnable reference.** Design repository `personal` (`/Users/normy/autobyteus_org/autobyteus-web-design`):
  - start with `corepack pnpm exec nuxt dev --port <port> --host 127.0.0.1`;
  - open `/workspace`;
  - optionally set the seeds above in localStorage.
- **Ticket record:** `product-ticket.md`. Round 1 review: `review-notes.md` and `review-screenshots/` (interim, superseded by `visual-references/`).
- **Scenarios:**
  - A run working: open a run, close the panel, send a message.
  - Failed dot: demo layers on (no `designOnlyLayers=off`).
  - Updates: `autobyteus.prototype.scenario=updates_waiting`.
  - Running app: Applications → Atlas Notebook → Enter.
  - Draft: Chat, type, go to another page.

## Implementation Fidelity Boundary

- **Must preserve exactly:**
  - the layout (columns, widths, the narrow breakpoint);
  - the Runs button (place, labels, chevron, dot colours and position, lit rule);
  - Draft icons;
  - focus moves;
  - the remembered default (open);
  - the header without the top rule;
  - the floors and the spacing rule;
  - the narrow panel and backdrop.
- **Reference mechanisms that don't prescribe architecture:**
  - `useRunsActivity` (list-based counting);
  - the scripted turn;
  - the review seeds;
  - the compact-spacing measurement.
  
  The spacing rule is normative: 8 px, 4 px when that doesn't fit, scroll only when 4 px doesn't fit. How it is measured is engineering's choice.
- **Allowed to vary:** fixture names, times, counts and statuses; the floor pixel values may differ by a few pixels with real fonts, as long as the rule holds.
- **Design system:** the existing Tailwind tokens and Iconify icons only.

## Out Of Scope

- Row look and arrows (648, 751).
- A "waiting for you" signal.
- The right panel, the phone, run states.
- A close control inside the panel.

## Open Decisions And Risks

- None for design. DEC-011's counting rule (revised at SR-003) is a requirement for architecture; the reference only illustrates it. FU-775-01 (older live runs outside the Workspaces view's 6 per agent and folder) is a recorded follow-up outside this ticket.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes` (revision in `product-ticket.md`)
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed has a final visual reference: `Yes`
- Every section covers the affected scope or is marked `N/A`: `Yes`
- Values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals are production-quality, without clipping, overlap or drift: `Yes`
- Visible details are requirements-defining unless marked illustrative: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Paths agree with this specification: `Yes`
