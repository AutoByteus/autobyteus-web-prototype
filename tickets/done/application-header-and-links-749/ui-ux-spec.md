# UI/UX Specification: application-header-and-links-749

## Status And User Confirmation

- Status: `Approved` by the founder ("lets keep it, send to solution designer to validate to check the consisttencies if all good then its approve automatically", 2026-12-07, after round 6); the condition is met: the Solution Designer's consistency check answered "consistent" on `8aaa7c7f` (2026-12-07).
- Request / ticket: autobyteus-749, design package `application-header-and-links-749`
- Related requirements revision: SR-001 (`requirements-doc.md`, Ready for Approval); this design answers DEC-001
- Related IDs: REQ-001, REQ-002, AC-001, AC-002, BEH-001, SCN-001, DEC-001. It changes the approved autobyteus-732 design (`tickets/done/application-full-mode-exit-732/ui-ux-spec.md`: its REQ-001/AC-001 bar, REQ-003 "Back to AutoByteus", VIS-004…007, VIS-018, VIS-021, VIS-022, VIS-025). Links (REQ-003…REQ-005 of 749) have no visible element and are not covered here.
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL: `http://127.0.0.1:4749/applications` (ticket worktree dev server; see `ui-reference-runbook.md`)
- Explicit user-confirmation reference: the founder, 2026-12-07, round 6 (quoted above). Round history in `design-change-log.md` (DC-749-01…12) and `product-ticket.md`.
- Final check date: 2026-12-07

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo`, frontend `autobyteus-web` (read only)
- Pinned source revision: `origin/personal@032c69e8e1` (1.5.15-beta.13) for the entered-application surfaces. The shipped 732 files there match the design's in template, classes and copy (store wiring differs only); see `product-ticket.md`.
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`, ticket branch `design/application-header-and-links-749`, worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/application-header-and-links-749`
- Accepted design base: `personal@b8408807` (the 732 design, integrated)
- UI reference revision: the ticket branch head that carries this file (see `product-ticket.md`)
- Ticket folder: `tickets/done/application-header-and-links-749/`
- Baseline report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`

## Problem And Design Rationale

- **Problem (founder, with Proofline and Lead Radar):** "both applications top look like they are duplicated … that control row, make it a bit look duplicated." An entered application showed AutoByteus's bar (the app's icon and name, Full screen, ⋯) right above the application's own header with the same icon and name.
- **Founder's rules:** (1) one header, the application's own; (2) nothing of AutoByteus covers an application's page ("some vertical applications have some menus, then our platform control might hide the menu"), which also removes 732's Full screen floating button; (3) every control the bar had stays reachable.
- **Key decisions:**
  1. **No AutoByteus row above the application.** The application's page starts at the top of the main area.
  2. **The controls live in the application's own navigation row**, the row under Applications that already marks the application on screen. The row shows one ⋯ button. Its menu: Full screen │ Agent activity (with "N working") · Configure · Reload page │ Stop application.
  3. **The working count is not text in the navigation** (founder round 5: "do we really need this 1 working or two working things" → "user want to sometimes see it"). The row's green dot pulses while the application's agents work. The count is one click away, beside Agent activity in the menu, and stays on the card, the application page and in the Stop question.
  4. **Collapsed panel and narrow window:** the application on screen has its tile in the strip, right under Applications. The tile opens the same menu, headed by the application's name.
  5. **Full screen is the screen's own full screen, with nothing of AutoByteus on it.** Esc, the screen's own way out, returns the application beside the navigation, where every control is (founder rounds 2–3: "they just click the escape, they get out of this full screen … So maybe that button is redundant").
- **Alternatives rejected (in words):**
  - A ⋯ button over the page's top-right corner (the founder's first idea, DEC-001 (d)): it could hide an application's own menu (his rule 2).
  - 732's Full screen floating button (top-right): same reason.
  - A strip that slides down from the window's top edge in Full screen (round 1–2): in a browser tab or a desktop window the page's top is not the screen's edge, so the pointer passes it and the founder could not find the way out; with the screen's full screen it worked, but it repeated what the normal view already has, so it was removed (round 3).
  - Full screen as a separate row button (⤢) and "N working" as row text (rounds 1–4): one ⋯ keeps the row calm (rounds 4–6).
  - The sliders (host-controls) icon for the row's button (round 4): it suits a stand-alone floating button; in a list row ⋯ is the quiet row-action mark, and Configure keeps the sliders inside the menu (round 5, founder: "three dots look cleaner").
  - Apps hiding their own header, or a bar without icon and name (DEC-001 (b), (c)): need app changes or still add a row.

## Scope And Experience Goal

- User: the person using AutoByteus in the desktop app or a desktop browser (remote access).
- Goal: use an entered application with one header, and still reach every AutoByteus control for it.
- Observable success: no AutoByteus row above an entered application and nothing of AutoByteus over its page, beside the navigation or in Full screen; every control of 732's bar reachable from the application's navigation row (or strip tile).
- In-scope surfaces: the entered application (main area), the running rows under Applications, the strip tile, the controls menu, Full screen.
- Non-goals: the applications (Applications Project); the phone (no Applications); links inside applications; every other 732 surface (Applications list, application page, Agent activity list, Configure contents, Stop dialog copy, run view, Settings card) is unchanged.

## Related Requirements And Acceptance Criteria

| ID | UI/UX Obligation | Covered |
| --- | --- | --- |
| REQ-001 / AC-001 | No AutoByteus row above the application, beside the navigation or in Full screen; nothing of AutoByteus over its page | UXJ-001, UXJ-002; VIS-001, VIS-013 |
| REQ-002 / AC-001, AC-002 | **Superseded by this design (see Open Decisions):** the controls are in the application's navigation row (⋯ menu), or its strip tile when collapsed or narrow, not in a corner button. Menu: Full screen, Agent activity (+ "N working"), Configure, Reload page, Stop application. Keyboard: the menu works by keyboard (arrows, Esc closes and returns focus) | UXJ-001, UXJ-003; VIS-002, VIS-003, VIS-012, VIS-015, VIS-016 |
| 732 REQ-001 / AC-001 | Its bar and floating button are removed (DC-749-01, DC-749-08); the navigation row carries their controls | VIS-001, VIS-002 |
| 732 REQ-002 | Leaving keeps the application running (unchanged) | UXJ-001 |
| 732 REQ-003 | **No "Back to AutoByteus" control any more**: Full screen is left with Esc, the application is left by any navigation (unchanged). Stop while inside still returns to the screen used before entering | UXJ-002 |
| 732 REQ-005 | The running row stays; its dot pulses while agents work; the strip keeps the Applications dot and adds the shown application's tile | VIS-001, VIS-006, VIS-011 |
| 732 REQ-007 | Stop from the row menu or the strip menu asks once with the count (dialog unchanged) | VIS-009, VIS-010 |
| 732 REQ-008 | Reload page in the menu | VIS-002 |
| 732 DEC-013 | Agent activity from the menu; "N working" beside it | VIS-002, VIS-007 |

## Visual Language

- **Preserved:** the AutoByteus shell (left panel 320 px, strip 50 px, `gray`/`slate` palette), the running rows' type and spacing (`0.8125rem`, `leading-5`, `px-3 py-1.5`, 8 px `emerald-500` dot in a 16 px column), the bold shown row with `aria-current="page"`, the menu style of 732's bar menu, the side panels, the Stop dialog, the couldn't-start card, the starting and stopping spinner in the main area.
- **Entered application (beside the navigation):** the kept page fills the main area from its top edge (`<main>`, right of the left panel or strip). No AutoByteus element is in the main area except the side panels and dialogs the user opens.
- **Shown application's row** (VIS-001):
  - name button: the 732 row (dot column, name `font-semibold gray-900`, truncates), right padding 4 px;
  - right of it, one ⋯ button: 24×24, `rounded-md`, `heroicons:ellipsis-horizontal` 18 px `gray-500`; hover `bg-gray-200 text-gray-800`; open `bg-gray-200 text-gray-800`; focus-visible `ring-2 ring-indigo-500`; 6 px from the panel's right edge;
  - the row itself has no background while shown (the Applications row keeps the active `bg-gray-100`).
- **Status mark in the dot column** (every running row, not only the shown one):
  - running, no agents working: 8 px `emerald-500` dot, still;
  - running, agents working: the same dot with `animate-pulse` (none with reduced motion);
  - starting or stopping: 12 px ring spinner, `border-[1.5px] border-gray-300 border-t-gray-600` (still with reduced motion) (VIS-004, VIS-010);
  - couldn't start: 8 px `red-500` dot (VIS-005).
- **Other running rows:** 732 unchanged (normal weight `gray-700`, hover `bg-gray-100`), plus the pulsing dot while their agents work; no controls (VIS-006).
- **Controls menu** (row and strip): `fixed`, `z-[70]`, white, `rounded-lg`, `border-gray-200`, `shadow-lg`, `p-1`; items `px-3 py-2 text-sm gray-700` with 16 px icons `gray-400`, hover/focus `bg-gray-100`; dividers `h-px bg-gray-100 my-1`.
  - Row menu: 224 px wide, 4 px below the ⋯ button, right edges aligned (it opens over the navigation, not the application) (VIS-002).
  - Items in order: Full screen (`arrows-pointing-out`) │ Agent activity (`queue-list`) with "N working" right-aligned (`text-xs font-medium emerald-700`, only while agents work) · Configure (`adjustments-horizontal`) · Reload page (`arrow-path`) │ Stop application (`stop-circle`, `red-600`, hover `bg-red-50`).
  - Strip menu: 240 px wide, 8 px right of the tile, top aligned with it; a header row (the application's 24 px tile and name `text-sm font-semibold gray-900`) and a divider above the same items (VIS-012, VIS-015).
- **Strip tile** (collapsed panel at desktop widths, and the narrow strip): directly under the Applications icon; a 36×36 button (`p-1.5`, `rounded-md`, hover `bg-gray-100`, open `bg-gray-200`) holding the application's 24 px icon tile (732 `ApplicationIconTile` size `bar`). No badge. The Applications icon keeps its 732 running dot (VIS-011, VIS-014).
- **Full screen:** the application's page over the whole screen; the left panel, strip and drag handle hidden; nothing of AutoByteus is drawn (VIS-013).

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Running rows (changed) | Running applications under Applications; the shown one carries the controls | shown / other; running still / working pulse / starting / stopping / couldn't start | `components/applications/RunningApplicationRows.vue` |
| Controls menu (new; was the bar's menu) | Full screen, Agent activity (+count), Configure, Reload page, Stop | `row` (no header), `strip` (name header); with / without working count | `components/applications/fullMode/ApplicationControlsMenu.vue` |
| Strip tile (new) | The shown application's place in the strip; opens the controls menu | closed / open | `components/layout/LeftSidebarStrip.vue` |
| Entered-app host (changed) | No bar; Full screen is the screen's full screen; Esc returns | — | `components/applications/fullMode/ApplicationFullModeHost.vue` |
| Control actions (new) | One place that runs the menu's actions; Full screen requests the screen's full screen | — | `composables/useApplicationControls.ts` |
| Application bar, Full screen floating button | **Removed** | — | (were `ApplicationFullModeBar.vue`, `ApplicationFullScreenControl.vue`) |

## Journey Inventory

| Journey ID | Starting State | Goal | Completion State | IDs |
| --- | --- | --- | --- | --- |
| UXJ-001 | Application page, not running | Enter and use the application with its controls | The application beside the navigation with one header; its row carries ⋯ | REQ-001, REQ-002, AC-001 |
| UXJ-002 | Entered | Full screen and back | Full screen (screen); Esc returns beside the navigation | REQ-001, AC-001 |
| UXJ-003 | Entered, panel collapsed or narrow window | Reach the controls | The strip tile's menu (or the drawer row's ⋯) | REQ-002, AC-002 |
| UXJ-004 | Entered | Agent activity, Configure, Reload, Stop | As 732 | 732 REQ-007, REQ-008, DEC-013 |

## Journey Details

- **UXJ-001: enter and use.**
  1. On the application page, **Enter**. The row "◌ Signal Desk ⋯" appears under Applications at once, bold, with the small spinner; the main area shows "Starting Signal Desk…" (VIS-004).
  2. Running: the application's page fills the main area; its own header is the only header. The row's dot is green, and pulses while the application's agents work (VIS-001).
  3. ⋯ opens the menu below it (VIS-002; without working agents VIS-003). The first item gets focus. While starting, ⋯ offers Agent activity, Configure │ Stop application (VIS-018).
  4. If the start fails, the row's dot is red and the main area shows the couldn't-start card: "{{name}} couldn't start", "Nothing was changed. Check its setup, then try again.", Details, and the buttons **Configure** (opens the Configure side panel) and **Try again**. ⋯ offers Agent activity and Configure (VIS-005, VIS-019).
  5. Leaving by any navigation keeps the application running (732): its row stays, normal weight, no ⋯; another running application's row is shown the same way (VIS-006).
- **UXJ-002: Full screen.**
  1. ⋯ → **Full screen** (offered only while running). The window goes to the screen's full screen; the navigation hides; the application's page has the whole screen (VIS-013). Focus moves into the application's page.
     - **Browser:** the browser shows its own "Press Esc to exit full screen" note; AutoByteus adds nothing.
     - **Desktop app:** the window shows no note of its own, so AutoByteus shows the same note, "Press [Esc] to exit full screen", as a dark pill centred 24 px below the screen's top, for 3 s, then it fades (VIS-020). It takes no clicks (pointer passes through to the application) and is the only AutoByteus element ever drawn in Full screen; it is a brief notice, accepted under rule 2 because it is the way out. It shows again each time Full screen starts.
  2. **Esc** (the screen's own way out; works with focus inside the application's page) returns the application beside the navigation; focus returns to the row's ⋯ (or the strip tile when collapsed). Esc always leaves Full screen, also when the application uses Esc itself (closing its own dialog, say): the screen takes that press and the application does not receive it. Accepted: Full screen is optional, and outside it the application gets every Esc.
  3. If the screen refuses full screen, nothing changes (the application stays beside the navigation).
  4. Leaving the application any other way (browser Back, Stop) ends the screen's full screen too. Full screen is per visit (732).
- **UXJ-003: collapsed or narrow.**
  1. Panel collapsed (desktop) or narrow window: the strip shows the application's tile under Applications (VIS-011, VIS-014).
  2. The tile opens the menu to its right, headed by the application's name (VIS-012, VIS-015).
  3. Narrow: the Applications icon opens the drawer; the application's row there has ⋯ as on desktop (VIS-016). Choosing any menu item closes the drawer so its result is in view.
- **UXJ-004: actions.** Agent activity and Configure open the 732 side panels over the application area (VIS-007, VIS-008). Reload page reloads only the page. Stop application asks once with the count, then "Stopping…" with the row's spinner; while stopping, the row has no ⋯ and the strip has no tile (nothing can be done) (VIS-009, VIS-010); afterwards the row goes and, if the user was in the application, they land on the screen used before entering (732).

## Screen And Surface Specification

| Surface ID | Surface | Route / Entry | Purpose And Primary Action | Layout | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Entered application | `/applications/:id?view=app` (unchanged) | Use the application | The application's page fills the main area; the controls are in its navigation row | VIS-001…010 |
| UIS-002 | Entered, collapsed / narrow | same | Use the application | Strip with the shown application's tile under Applications | VIS-011, 012, 014, 015 |
| UIS-003 | Narrow drawer | strip → Applications | Navigate; the controls | The 732 drawer; the shown row has ⋯ | VIS-016 |
| UIS-004 | Full screen | same route; per visit | The application alone | The screen's full screen; nothing of AutoByteus | VIS-013 |

## Interaction And State Transitions

| ID | From | Trigger | Feedback | Result | Side Effect |
| --- | --- | --- | --- | --- | --- |
| TR-001 | Application page | Enter | Row with spinner; "Starting {{name}}…" | Running | Backend starts (732) |
| TR-101 | Entered | ⋯ (row) or the strip tile | Menu; focus on Full screen | Menu open | — |
| TR-102 | Menu | Full screen | The screen's full screen; navigation hidden | Full screen | Focus into the page |
| TR-103 | Full screen | Esc (or leaving the screen's full screen any way) | Navigation returns | Beside the navigation | Focus on the row's ⋯ / strip tile |
| TR-104 | Menu | Agent activity / Configure | Side panel | Panel open | Drawer closes when narrow |
| TR-009 | Menu | Reload page | Page reloads | Running | Backend untouched (732) |
| TR-105 | Menu | Stop application | 732 Stop dialog | TR-010 (732) | Row spinner while stopping |
| TR-106 | Running | The application's agents start / stop working | Row dot pulses / stops; menu count changes | — | — |
| TR-011 | Starting | Backend fails | Red row dot; couldn't-start card | Failed | (732) |

## State Behavior

| Surface / State | Required Presentation And Copy | Visual ID |
| --- | --- | --- |
| Entered / running, agents working | Row: pulsing green dot, bold name, ⋯. Menu: "Agent activity   2 working" | VIS-001, VIS-002 |
| Entered / running, no agents working | Still green dot; menu without a count | VIS-003 |
| Entered / starting | Row spinner, ⋯; main "Starting Signal Desk…" | VIS-004, VIS-018 |
| Entered / couldn't start | Red row dot, ⋯; the card with "Nothing was changed. Check its setup, then try again." and Configure + Try again. The red row exists only in the window that pressed Enter, and only while that window shows the application: a failed application is not running, so other windows show no row for it, and leaving it removes the row | VIS-005, VIS-019 |
| Several running | Shown row bold with ⋯; others normal weight, no controls | VIS-006 |
| Stop confirmation / stopping | 732 dialog; row spinner while stopping; no ⋯ and no strip tile while stopping | VIS-009, VIS-010 |
| Collapsed / narrow | Strip tile under Applications; menu with the name header | VIS-011, 012, 014, 015 |
| Full screen (browser) | Nothing of AutoByteus; the browser's own Esc note | VIS-013 |
| Full screen (desktop app) | The AutoByteus Esc note for 3 s, then nothing of AutoByteus | VIS-020 |
| Full screen, application uses Esc | Esc leaves Full screen; the application does not receive that press (accepted) | — |

### Menu Items By State

An item that can't be used in a state is not shown (not shown disabled). Row menu and strip menu offer the same items.

| State | Full screen | Agent activity | Configure | Reload page | Stop application | Visual ID |
| --- | --- | --- | --- | --- | --- | --- |
| Running (agents working / not) | ✓ | ✓ (+ "N working" while agents work) | ✓ | ✓ | ✓ | VIS-002, VIS-003 |
| Starting | — | ✓ | ✓ | — | ✓ (stops the start) | VIS-018 |
| Couldn't start | — | ✓ | ✓ | — | — (nothing runs; the card has Try again) | VIS-019 |
| Stopping | no menu: no ⋯ on the row, no strip tile | | | | | VIS-010 |

Dividers follow the items shown: after Full screen when it is shown, before Stop application when it is shown.

## Content, Labels, Validation, And Feedback

- Voice and existing labels: 732 unchanged (Full screen, Agent activity, Configure, Reload page, Stop application, the Stop dialog, Starting/Stopping, couldn't start).
- New labels (en / zh-CN):
  - "{{count}} working" / "{{count}} 个工作中" (menu, beside Agent activity)
  - "Couldn't start" / "无法启动" (screen-reader status of the row)
  - "{{name}}: controls" / "{{name}}：控制" (strip tile tooltip and label)
  - "Press [Esc] to exit full screen" / "按 [Esc] 退出全屏" (desktop app's Full screen note; "Esc" as a key cap)
- Changed: the couldn't-start text "Nothing was changed. Try again, or go back to AutoByteus." / "没有任何更改。请重试，或返回 AutoByteus。" becomes "Nothing was changed. Check its setup, then try again." / "没有任何更改。请检查其设置，然后重试。" (the user is already beside the navigation; the card's Configure button reuses "Configure" / "配置").
- Reused for the ⋯ button's tooltip and label and the menu's label: "AutoByteus controls for {{name}}" / "{{name}} 的 AutoByteus 控制".
- Removed: "Back to AutoByteus", "Exit full screen", "More", "More for {{name}}" (no control uses them).
- No validation is involved.

## Responsive And Platform Behavior

| Context | Layout | Interaction |
| --- | --- | --- |
| Desktop, panel docked | The application in the main area; ⋯ on its row | ⋯ menu below the button |
| Desktop, panel collapsed | Strip (50 px) with the tile under Applications | Tile menu to the right |
| Narrow (390 px) | The 732 strip with the tile; the drawer row has ⋯ | Choosing an item closes the drawer |
| Full screen, any width | The screen's full screen, the application alone | Esc returns |
| Desktop app | Same; in Full screen the Esc note for 3 s (VIS-020) | **Engineering:** Full screen must be the window's full screen and Esc must leave it (the browser does both by itself) |
| Phone | N/A (no Applications) | — |

## Accessibility And Keyboard Behavior

- The ⋯ button: `button`, `aria-label` and `title` "AutoByteus controls for {{name}}", `aria-haspopup="menu"`, `aria-expanded`.
- The strip tile: the same, with the label "{{name}}: controls".
- The menu: `role="menu"`, labelled like its button; the first item gets focus on open; ↑/↓ move; Esc closes and returns focus to the button; Tab closes; a click outside or the window losing focus closes it.
- The running row: `aria-current="page"` while shown; a screen-reader status in the row: "Running", "Running · 2 agents working", "Starting…", "Stopping…", "Couldn't start" (the pulse and dot colours are not the only carriers).
- Full screen: focus moves into the application's page; Esc (the screen's) leaves; focus returns to the ⋯ (or the tile). The desktop app's Esc note is `role="status"`, so it is announced; it never takes focus or clicks.
- The couldn't-start card's Configure is a normal button before Try again in tab order.
- Contrast: unchanged tokens (`gray-500` icon on white, `emerald-700` count, `red-600` Stop).

## Motion And Transitions

- The row dot pulses (`animate-pulse`) while agents work; still with reduced motion. Final references are captured with reduced motion, so the dot looks still in VIS-001/002 even though agents work.
- Row spinners spin; still with reduced motion.
- Full screen uses the screen's own transition. The desktop Esc note fades in (200 ms) and out (300 ms) after 3 s; no fade with reduced motion.

## Data, Contract, And Mock Boundaries

| Boundary | UI Reference | Production: Required Or Unknown |
| --- | --- | --- |
| Working count | Synthetic runs (live at +4 s and +9 s) | From the application's runs (732) |
| Full screen | `document.documentElement.requestFullscreen()`; `fullscreenchange` returns | Browser: the same. **Desktop app: unproven** (the window's full screen and Esc must be wired) |
| Desktop app detection (Esc note) | `window.electronAPI` present (context `electron_internal`) | The desktop app's own signal |
| Running status per window | The couldn't-start row comes from the window's shown application, not from the running list | A failed start is not a running application (732) |
| Running status, kept pages, Stop | 732 reference simulation | 732 |

## Final Visual Reference Inventory

All captured 2026-12-07 after the founder's approval, with reduced motion, from the ticket worktree's normal entry point `/applications`. Illustrative: application names, icons/initials and the synthetic application page inside the frame (its header, "Sorting incoming signals…", counts); the "×" on `prototype-workspace` in VIS-016 is existing narrow-drawer behavior outside this change.

| Visual ID | Surface / State | Viewport | Image Path | Requirements-Defining Details |
| --- | --- | --- | --- | --- |
| VIS-001 | Entered beside the navigation, agents working | 1440×900 | `visual-references/VIS-001-entered-beside-navigation-1440x900.png` | No AutoByteus row; the application's header at the top; bold row with green dot and ⋯ only |
| VIS-002 | Row menu, agents working | 1440×900 | `visual-references/VIS-002-row-menu-agents-working-1440x900.png` | Order, dividers, "2 working" beside Agent activity, red Stop; menu over the navigation |
| VIS-003 | Row menu, no agents working | 1440×900 | `visual-references/VIS-003-row-menu-no-agents-working-1440x900.png` | No count |
| VIS-004 | Starting | 1440×900 | `visual-references/VIS-004-starting-1440x900.png` | Row spinner and ⋯ from Enter on |
| VIS-005 | Couldn't start | 1440×900 | `visual-references/VIS-005-could-not-start-1440x900.png` | Red row dot; ⋯; card copy and Configure + Try again |
| VIS-006 | Several running | 1440×900 | `visual-references/VIS-006-several-running-1440x900.png` | Only the shown row has ⋯ and bold |
| VIS-007 | Agent activity panel | 1440×900 | `visual-references/VIS-007-agent-activity-panel-1440x900.png` | 732 panel; the navigation and row stay clear |
| VIS-008 | Configure panel | 1440×900 | `visual-references/VIS-008-configure-panel-1440x900.png` | 732 panel |
| VIS-009 | Stop confirmation | 1440×900 | `visual-references/VIS-009-stop-confirmation-1440x900.png` | 732 dialog from the row menu |
| VIS-010 | Stopping | 1440×900 | `visual-references/VIS-010-stopping-1440x900.png` | "Stopping…"; row spinner; no ⋯ |
| VIS-011 | Collapsed strip | 1440×900 | `visual-references/VIS-011-collapsed-strip-tile-1440x900.png` | Tile under Applications; no badge; Applications dot kept |
| VIS-012 | Collapsed strip menu | 1440×900 | `visual-references/VIS-012-collapsed-strip-menu-1440x900.png` | Name header; same items |
| VIS-013 | Full screen | 1440×900 | `visual-references/VIS-013-full-screen-1440x900.png` | The application alone; nothing of AutoByteus, also with the pointer at the top edge |
| VIS-014 | Narrow entered | 390×844 | `visual-references/VIS-014-narrow-entered-390x844.png` | Strip tile; no row above the application |
| VIS-015 | Narrow strip menu | 390×844 | `visual-references/VIS-015-narrow-strip-menu-390x844.png` | Menu fits; name header |
| VIS-016 | Narrow drawer | 390×844 | `visual-references/VIS-016-narrow-drawer-row-390x844.png` | The shown row with ⋯ |
| VIS-017 | zh-CN row menu | 1440×900 | `visual-references/VIS-017-zh-row-menu-1440x900.png` | 全屏 │ 智能体活动 · 2 个工作中 · 配置 · 重新加载页面 │ 停止应用 |
| VIS-018 | Starting, menu open | 1440×900 | `visual-references/VIS-018-starting-menu-1440x900.png` | Agent activity · Configure │ Stop application |
| VIS-019 | Couldn't start, menu open | 1440×900 | `visual-references/VIS-019-could-not-start-menu-1440x900.png` | Agent activity · Configure only |
| VIS-020 | Desktop app, Full screen just entered | 1440×900 | `visual-references/VIS-020-desktop-full-screen-esc-note-1440x900.png` | "Press Esc to exit full screen" pill, top centre, gone after 3 s |

## Linked UI Reference Evidence

- Runnable UI reference: the ticket worktree; `ui-reference-runbook.md`.
- Ticket record: `product-ticket.md`; change history: `design-change-log.md` (DC-749-01…12); interim review captures (not normative): `review/`.
- Scenario switch: `autobyteus.prototype.scenario=apps_start_fails` (couldn't start).

## Implementation Fidelity Boundary

- **Must preserve:** no AutoByteus row or element over an entered application, beside the navigation or in Full screen; the controls in the shown application's row (one ⋯) and its strip tile; the menu items, order, dividers and the count beside Agent activity; the items each state offers (Menu Items By State); the couldn't-start card's copy and Configure + Try again; the desktop app's 3 s Esc note; the dot states (still, pulsing, spinner, red); the row from Enter on; Full screen as the screen's full screen left by Esc, with focus back on ⋯; the drawer closing on an action; the labels in en and zh-CN.
- **Not prescriptive:** how the reference stores state or positions the menu (`fixed` in the body).
- **May vary:** fixture content (see the inventory note).

## Out Of Scope

- The applications; links inside applications (749's engineering part); the phone; every 732 surface not listed above.

## Open Decisions And Risks

- **For the Solution Designer (requirements):** REQ-002 and AC-001/AC-002 in `requirements-doc.md` still describe the corner ⋯ button (DEC-001 (d)), which the founder rejected; this design replaces them (controls in the navigation row and strip tile; nothing over the page; Full screen left by Esc). 732's REQ-003 ("Back to AutoByteus") no longer has a control. AC-001's "a header item that ends 40 px from the right edge stays uncovered" holds trivially (nothing covers the page).
- **Risk (unproven):** Full screen and Esc in the desktop app (Electron) need the window's full screen to be wired; if it can't be, the design's fallback is "Full screen does nothing", not a window without a way out.

## Final Consistency Check

- User confirmation recorded: Yes (founder, conditional on the Solution Designer's consistency check, which passed)
- Repository, source pin and UI reference revision recorded: Yes
- Ticket record, folder and artifacts agree: Yes
- Every in-scope journey specified: Yes
- Every changed state has a final visual reference: Yes
- Values come from the product or the approved change: Yes
- UI reference, screenshots and this specification agree: Yes
- No unintended clipping or overlap: Yes (two hover artifacts were removed by recapturing VIS-007/VIS-008)
- Illustrative content marked: Yes
- Mocked boundaries and unproven behavior explicit: Yes
