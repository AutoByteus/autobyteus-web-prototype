# UI/UX Specification: Applications on the phone (applications-on-phone-781)

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: `applications-on-phone-781` (package and Project Task autobyteus-781), requested by the Solution Designer run `solution_designer_69396e58d15246ac923b11754b063779`
- Related requirements revision ID: `requirements-doc.md` SR-008 (`/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-781-applications-on-phone/tickets/in-progress/autobyteus-781-applications-on-phone/requirements-doc.md`)
- Related IDs: UC-001..UC-006, UC-010..UC-012; REQ-001, REQ-002, REQ-005, REQ-006, REQ-008, REQ-009; AC-001, AC-002, AC-006..AC-011; DEC-003 (a), DEC-006, DEC-010..DEC-018
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL (during review): `https://normys-macbook-pro.tail0347f8.ts.net:8449/mobile` (Tailscale, this ticket's dev server); after integration: `http://127.0.0.1:3210/mobile` from the default branch
- Explicit user-confirmation reference: the founder, relayed by the Solution Designer on 2026-12-11: "if you find this is consistent than UI is accepted". The Solution Designer then checked round 4 and its fixes (`3d7d2bf6`) and found them consistent with the desktop and the phone's run screens. Decided with the design: DEC-003 (a), DEC-017 (keys show-only, folder editable). DEC-002 (the page pass) has nothing visible.
- Final check date: 2026-12-11

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Selected frontend application or product surface: the phone (`/mobile`): the paired phone shell, run list header, and new Applications screens
- Pinned source commit or revision: `origin/personal@f7b4d68711` (the phone baseline accepted by `phone-baseline-refresh-279`) plus the approved `ios-demo-mode-279` design. Checked against `origin/personal@a5fd91882b` on 2026-12-11. One known difference: a run row shows its definition's picture when it has one (`DefinitionAvatar`, autobyteus-669). The run screen views changed too, but they are outside this design.
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- UI reference revision or commit: the ticket's final commit on `design/applications-on-phone-781`, integrated into `personal` (recorded in `product-ticket.md`)
- Ticket folder: `tickets/done/applications-on-phone-781/`
- Baseline report path: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md` (section `phone-baseline-refresh-279`)

## Problem And Design Rationale

- User problem and intent: the founder, away from his computer, wants to open the AutoByteus applications installed on his node from his phone and show people that "you can run this vertical application and you can use your own runtime and subscription". The phone needs to list them, open one full screen, start one that isn't running, and configure its agents.
- Key UX decisions and why:
  1. **Entry: one button in the run list's header** (four squares, the desktop's Applications icon), between the node and ⋮. It costs no height on the run list and adds no second navigation level. It shows on every paired node (DEC-011) and is hidden in the iOS demo (DEC-010).
  2. **Applications is a screen like a run's views**: a 48 px bar with ← and the title, then one row per installed application. It has no install, update, remove or "Available" (REQ-001, DEC-005).
  3. **An open application uses 48 px of the height**: one quiet row, "← Applications", with ⋮ on the right. The app's own page already names itself at its top, so the bar does not repeat the name. The phone's Back does the same as ← and leaves at once (DEC-012). One page is kept: reopening the same app shows it as left, and opening another app replaces it.
  4. **Tapping an app that isn't running starts it** (DEC-003 (a)), as Enter does on the desktop: "Starting {app}…" and then the page.
  5. **States go in the same area, under the bar, with the app's icon**: a title, one sentence, and one or two buttons.
  6. **⋮ has two items, Configure then Reload page** (DEC-013, DEC-016), shown only while the page is there. Stop is not on the phone (DEC-015).
  7. **Configure is New run's rows, once per agent or team**: Runtime, Model (with the model's settings), and Folder, then the app's settings, then one Save. Keys only show their state (DEC-017). The desktop's readiness notice sits at the top when the app can't run (DEC-018). A refused part shows its reason at that part.
  8. **Outside links always ask** (DEC-006), with the phone's confirmation sheet; on an iPad it is a card.
  9. **iPad landscape keeps the shell's panes**: runs on the left (380 px), and Applications, the app and Configure on the right.
- Alternatives considered and why they were rejected (details in `design-review-notes.md`):
  - A Runs | Applications switch (44 px on every visit) or a bottom tab bar (height, and it fights the round +). Rejected.
  - A row in the run list. Rejected: it mixes two kinds of things.
  - The app's icon and name in the bar. Rejected: it repeats the page's own header.
  - The app over the whole iPad screen. Rejected: it would be the only screen that hides the runs.
  - DEC-003 (b), "Start it from AutoByteus on your computer". Drawn in round 1; not chosen, and removed from the reference.
  - A view-only Setup instead of Configure. Not chosen: the founder chose editable.
  - Keys entered on the phone. Not in v1 (DEC-017).
  - A phone-side "starting with /" folder rule. Removed: nodes run on Windows too, so the node's own refusal is shown.

## Scope And Experience Goal

- User or actor: the node's owner on his paired phone (iPhone or Android app, or the phone browser) or an iPad. Other actors: the node (restart, refusal), the owner on the desktop (stop, remove the phone), and the application's page (link requests).
- Context: away from the computer, connected to his own node.
- Goal: open an installed application and use it; set it up or change its runtime and model when needed.
- Observable success: the app's page fills the phone under one 48 px row and works. A configuration change saves and the app runs with it.
- In-scope surfaces and journeys: the run list header button; Applications (list and its states); the application screen and its states; ⋮ › Configure and Reload page; the outside-link question; iPad landscape.
- Non-goals:
  - The applications' own pages.
  - The desktop Applications page (774).
  - Install, update, remove or Stop on the phone.
  - Entering or replacing keys on the phone.
  - Members of a team on the phone.
  - An app's agent runs as a new surface (DEC-009).
  - The phone's credential handling under the page (DEC-002).

## Related Requirements And Acceptance Criteria

| Behavior / Requirement / AC ID | UI/UX Obligation | Covered Journey / Surface / State |
| --- | --- | --- |
| UC-001, REQ-001, AC-001 | List installed apps with icon, name, Running mark and description; nothing to install. Empty and not-reachable states. | UXJ-001; UIS-001, UIS-002; VIS-001..005, 025, 026 |
| UC-002, REQ-002, AC-002 | The app opens full screen under one 48 px row and works. ← and Back leave it. | UXJ-002; UIS-003; VIS-006, 007, 027 |
| UC-003, REQ-005, AC-006, DEC-003 (a) | Tapping an app that isn't running starts it: "Starting {app}…", then the page. A failed start shows the reason, Configure and Try again. | UXJ-003; VIS-009, 011 |
| UC-004, REQ-006, AC-007, DEC-006 | Ask "Open {host} in your browser?" every time; Open hands the link to the system browser. | UXJ-004; UIS-004; VIS-014, 028 |
| UC-005 | The phone is removed while an app is open: the phone's existing removed-phone path (pairing screen). | TR-014; VIS-024 |
| UC-006, AC-009, DEC-014 | Node restarted, or app stopped on the computer: "{node} restarted" / "{app} was stopped" + Try again (starts it again). | VIS-012, 013 |
| UC-010, AC-008, DEC-013 | ⋮ › Reload page gives a fresh page of the running app. | UXJ-005; VIS-008 |
| UC-011, AC-010, DEC-016 | "Not set up" in the list. The screen says what's missing. When the phone can finish setup: Configure; otherwise "Finish setting it up in AutoByteus on your computer." + Try again. | UXJ-006; VIS-002, 015, 016, 023 |
| UC-012, REQ-009, AC-011, DEC-016..018 | Configure: runtime, model, model settings and folder per agent or team; non-secret settings editable; keys show-only ("Saved" / "Not set" / "Can't be saved right now"); readiness notice; a refusal at its part. | UXJ-007; UIS-005; VIS-017..023, 029 |
| REQ-008 | Same as the desktop where both offer it: tap = Enter; leaving never stops the app; one kept page; the same Running/Starting marks; Reload page. | All |

## Visual Language

- Existing product language to preserve: the phone shell's look. That means:
  - the 48 px `MobileScreenBar` and ← at the same place;
  - slate text on white;
  - the amber "Can't reach {node}." banner with Check;
  - New run's `MobileChoiceSheet` rows and bottom sheets;
  - the run ⋮ menu style;
  - the Unpair-style confirmation sheet;
  - the h-14 rounded-2xl blue Save of run Settings;
  - the desktop's `ApplicationRunningChip` and `ApplicationIconTile` drawing.
  All sizes are in rem, so they follow the phone's Text size setting.
- Layout structure and visual hierarchy:
  - Every Applications surface is a full-screen layer (`fixed inset-0`, `100dvh`). The layers are: Applications (z-20), the application screen (z-20, above the list), and Configure (z-30, above the application).
  - The bar sits on top, then the optional offline banner, then the content. The application screen's content is the page, or a centered state panel at 22vh from the top of the stage.
  - Configure scrolls; its Save area stays at the bottom (border-t slate-100, safe-area padding).
- Grid, dimensions, spacing, and density:
  - Header button 48×48 (min 44), `ml-auto`; ⋮ gets `ml-auto` only when the Applications button is absent.
  - List row: `px-4 py-3.5`, gap 12 px, 44 px icon (`rounded-xl`, `mt-0.5`), name line then description (`mt-0.5`, at most 2 lines). Rows divided by `border-slate-100`; the last row has none.
  - Loading: three skeleton rows, each a 44 px tile plus two bars (40 % and 80 % wide, `bg-slate-100`, pulsing).
  - Application bar: 48 px, `pl-1 pr-1`. The back button is `h-12 pl-3 pr-4 gap-2` with a 24 px arrow. ⋮ is 48×48. The menu is `w-56`, `rounded-xl`, `py-1`, `shadow-lg`, items `h-12 px-4 gap-3` with 20 px icons.
  - State panel: `px-8`; 56 px icon; title `mt-4`; text `mt-1 max-w-xs`; buttons `mt-5`, `h-12 px-6 rounded-xl`, two buttons with a 12 px gap.
  - Configure:
    - Content `px-4 pb-6`. Each agent or team heading has `min-h 44px pt-2` with a 28 px circle and `gap-2.5`; sections after the first get `mt-3`.
    - Runtime, Model and Folder rows are New run's (h-14, label w-24).
    - Setting rows: h-14, label w-24, right-aligned value or input (`h-11`).
    - Readiness notice: `mt-3 p-4 rounded-xl`. Refusal box: `p-3 rounded-xl`.
    - Save: `h-14 rounded-2xl`, full width.
  - Link sheet: `p-5`, `rounded-t-3xl`, two equal `h-12` buttons with a 12 px gap. From 768 px it is a 512 px card, `rounded-3xl`, 24 px above the bottom.
- Typography (the phone's system font stack, as the shell):
  - List: name 16 px/24 semibold slate-900; description 14 px/20 slate-500; chip 12 px medium; "Not set up" 12 px medium slate-500.
  - Bar text: 16 px medium slate-700. Menu items: 15 px slate-800.
  - State screens: title 16 px semibold slate-900; text 14 px/20 slate-500; busy line 15 px medium slate-600 with a 16 px spinning arrow-path in slate-400.
  - Empty state: title 16 px semibold; line 14 px slate-500.
  - Configure: agent or team name 16 px semibold; "Settings" heading 16 px semibold; setting labels 15 px/20 slate-500; values 16 px medium slate-900; key state 15 px.
  - Running note: 13 px/20 slate-500. Save: 16 px bold.
  - Readiness notice: 14 px/24, title 16 px semibold.
  - Link title: 20 px bold slate-950, wraps (`break-words`).
- Color values and semantic roles:
  - Running chip: `bg-emerald-50 text-emerald-700`, dot emerald-500. Starting: `bg-slate-100 text-slate-600`, dot slate-400 pulsing.
  - Header button while Applications or an app is in the right iPad pane: `bg-blue-50 text-blue-700`.
  - Offline banner: amber-50 / amber-200 border / amber-900 text / amber-500 icon.
  - Readiness notice: amber-50 / amber-200 / amber-900. Check again button: white, amber-300 border.
  - Key state: "Saved" slate-600; "Not set" and "Can't be saved right now" medium amber-700. Lock icons slate-300.
  - Refusals and folder-path errors: red-700 text; the refusal box is red-50 with a red-200 border.
  - Primary actions (Configure on not set up, Open, Save): blue-600, pressed blue-700, disabled at 50 % opacity. Secondary buttons: white, slate-300 border, slate-700 text.
  - State icon at 90 % opacity while busy and 60 % in a stopped or failed state.
  - Stage background slate-50; page background white. Link scrim `slate-950/40`.
- Surfaces, borders, radii, shadows, elevation, and layering:
  - Bars have a `border-b slate-200` divider. The menu has a slate-200 border and `shadow-lg`.
  - The link sheet uses `shadow-2xl` over the scrim. It covers only the application screen (`absolute inset-0` within it), so on an iPad only the right pane.
  - A tap outside the menu closes it (a transparent full-screen button at z-20).
- Controls, icons, imagery, and media assets:
  - heroicons: `squares-2x2` (header), `arrow-left-20-solid` (back), `cog-6-tooth-20-solid` (Configure), `arrow-path-20-solid` (Reload page, spinner), `exclamation-triangle-20-solid` (offline, list error), `user-group-20-solid` (team), `lock-closed-20-solid` (keys).
  - ⋮ is three 1.6 r circles in a 20-unit viewBox.
  - App icon: the app's image (`object-cover`), or its initials in semibold slate-700 on slate-100. Sizes: row 44 (`rounded-xl`, 15 px text), bar 24 (`rounded-md`), page 56 (`rounded-xl`, 18 px text).
  - Agent initials in a 28 px slate-100 circle (11 px semibold slate-600); a team shows the group icon instead.
- Hover, active, focus, selected, disabled, validation, and feedback treatment:
  - Active rows and buttons go `slate-50` or `slate-100`. Focus-visible draws a 2 px blue-500 ring, inset on list rows.
  - Disabled Save is at 50 % until something changed; it reads "Saving…" while saving.
  - "Open" reads "Loading…" while the node checks a path, and the input is disabled.
  - Check again reads "Checking…" while it checks.

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Run list header button | The entry to Applications | Normal; selected (iPad, right pane shows Applications or an app); hidden in the demo | `components/mobile/runList/MobileRunList.vue` |
| Applications screen | The installed applications | Loading, list, empty, couldn't load (+ offline banner) | `components/mobile/applications/MobileApplications.vue` |
| Application icon | Icon or initials at row, bar and page sizes | image / initials × row / bar / page | `components/mobile/applications/MobileApplicationIcon.vue` (build: add a `row` size to `ApplicationIconTile`) |
| Application screen | The open app: bar, ⋮, page or state panel | Opening, starting, open, couldn't open, couldn't start, not set up (phone / computer), restarted, stopped; offline banner | `components/mobile/applications/MobileApplicationScreen.vue` |
| Outside-link question | Ask before the system browser | Phone sheet; ≥768 px card | `components/mobile/applications/MobileApplicationLinkConfirm.vue` |
| Configure | An app's agents and teams, settings, keys | Clean, changed (running note), saving, refused part, readiness notice, vault unavailable, from not set up | `components/mobile/applications/MobileApplicationConfigure.vue` |
| Navigation | Screens `applications` and `app`, and the `configure` flag in the route query | Back order: configure → app → applications → runs | `composables/mobile/useMobileNavigation.ts`, `components/mobile/MobilePairedShell.vue` |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-001 | Owner, phone | Run list | See the installed apps | Applications list | UC-001, REQ-001, AC-001 |
| UXJ-002 | Owner, phone | Applications; app running | Use an app | The app's page full screen; ← back to Applications, ← to the runs | UC-002, REQ-002, REQ-008, AC-002 |
| UXJ-003 | Owner, phone | Applications; app not running | Use it anyway | Starting → page; or Couldn't start → Configure / Try again | UC-003, REQ-005, AC-006, DEC-003 (a) |
| UXJ-004 | Owner, in an app | The page asks to open an outside link | Read the link | The system browser opens it, or Cancel stays | UC-004, REQ-006, AC-007 |
| UXJ-005 | Owner, in an app | The page is stuck | A fresh page | ⋮ › Reload page → Opening → page | UC-010, AC-008 |
| UXJ-006 | Owner, phone | App not set up | Set it up and use it | Configure → Save → Starting → page | UC-011, AC-010, DEC-016 |
| UXJ-007 | Owner, in an app | App runs (or can't) | Change runtime, model, folder or settings | Save → back to the app; the change applies to new work | UC-012, REQ-009, AC-011, DEC-017, DEC-018 |
| UXJ-008 | Owner, iPad landscape | Runs on the left | The same journeys in the right pane | The app in the right pane; the runs stay | REQ-008 |

## Journey Details

- **UXJ-001**
  1. On the run list, tap the four-squares button (VIS-001).
  2. Applications opens with three grey rows while it loads (VIS-003), then the list (VIS-002).
  3. ← or Back returns to the runs.
  - Empty: "No applications on {node}" / "Install them from AutoByteus on your computer." (VIS-004).
  - Node not reachable: the amber banner "Can't reach {node}." with Check (opens the phone's connection sheet), and "Couldn't load applications." with Retry (VIS-005).
- **UXJ-002**
  1. Tap a running app's row. The screen shows "Opening {app}…" (VIS-006), then the page under "← Applications" (VIS-007).
  2. ← or Back leaves at once, and the app keeps running.
  3. Opening the same app again in the session shows the kept page as it was left. Opening another app replaces the kept page.
  - Failure: "Couldn't open {app}" with the node's reason and Try again (VIS-010).
- **UXJ-003**
  1. Tap an app that isn't running. The screen shows "Starting {app}…" and the list row shows "Starting…" (VIS-009).
  2. When it is running, the page shows. There is no "Opening…" step after a start, and the list shows Running.
  - Failure: "Couldn't start {app}" with the node's reason, plus Configure and Try again (VIS-011).
  - Configure there, then Save: the app starts again at once.
- **UXJ-004**
  1. A link in the page that leaves the application asks: "Open {host} in your browser?" (VIS-014; iPad VIS-028).
  2. Open hands the URL to the system browser. Cancel, or a tap on the scrim, closes the question and stays.
  3. It asks every time; there is no "don't ask again".
- **UXJ-005**
  1. ⋮ › Reload page. The screen shows "Opening {app}…", then a fresh page; anything typed is gone.
  2. Nothing changes on the node.
- **UXJ-006**
  1. The list row shows "Not set up" (VIS-002).
  2. Tapping it shows "{app} isn't set up yet" with what's missing, in the desktop's readiness words: "Choose a model for {agent} first." or "Fill in {setting} first."
  3. If everything missing can be set on the phone, the button is a blue Configure (VIS-015). Configure (VIS-023), then Save, closes Configure; the app starts and opens.
  4. If a key is missing (only the computer can set it): "Finish setting it up in AutoByteus on your computer." with Try again (VIS-016). Try again asks the node again and opens the app if it has been set up since.
- **UXJ-007**
  1. ⋮ › Configure (VIS-008 → VIS-017). The bar reads "← {app}"; ← or Back returns to the app without saving.
  2. Change rows. When the app is running, the note "Changes apply to {app}'s new work. Agents working now keep their current settings." appears above Save.
  3. Save sends every changed part.
     - If all parts are saved, Configure closes and returns to the app.
     - If the node refuses a part, the reason shows in a red box at that part (an agent, a team, or Settings) (VIS-020). The saved parts stay saved, and Save stays on for the refused part.
  - Folder row: the folder sheet (VIS-021). Opening a path sends it to the node; a refusal shows under the field in New run's words (VIS-022).
  - When the app can't run, the readiness notice is at the top (VIS-018). Keys show their state only (VIS-019).
- **UXJ-008**
  - On a screen 1024 px wide or more, Applications (VIS-026), the app (VIS-027) and Configure (VIS-029) take the right pane at 380 px from the left. The header button is marked, and Applications' ← is hidden.
  - Tapping a run leaves. Tapping the header button again from an app goes back to Applications.

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Run list header | `/mobile` | Open Applications | Node button · Applications button · ⋮ | VIS-001 |
| UIS-002 | Applications | `/mobile?screen=applications` | Tap an app | Bar "Applications" · offline banner · rows | VIS-002..005, 025, 026 |
| UIS-003 | Application | `/mobile?screen=app&app={id}` | Use the app | Bar "← Applications" + ⋮ (only while open) · offline banner · page or state panel | VIS-006..016, 024, 027 |
| UIS-004 | Outside-link question | Over UIS-003 | Open / Cancel | Title; two equal buttons | VIS-014, 028 |
| UIS-005 | Configure | `/mobile?screen=app&app={id}&configure=1` | Save | Bar "← {app}" · readiness notice · per agent or team: heading, Runtime, Model (+ model settings), Folder, refusal · Settings: refusal, rows · keys line · running note · Save | VIS-017..023, 029 |

## Interaction And State Transitions

| Transition ID | Surface / From State | User Action Or System Trigger | Immediate Feedback | Resulting State | Relevant Data Or Side Effect | Next Available Actions |
| --- | --- | --- | --- | --- | --- | --- |
| TR-001 | UIS-001 | Tap Applications | Screen slides in as the phone's views do | UIS-002 loading → list | Reads the installed list and running state | Tap a row; ← |
| TR-002 | UIS-002 row, running | Tap | "Opening {app}…" | Page | Opens a page for this phone | ←, ⋮ |
| TR-003 | UIS-002 row, not running | Tap | "Starting {app}…"; the row shows "Starting…" | Page; the row shows Running | Starts the app (Enter) | ←, ⋮ |
| TR-004 | Starting | The node refuses the start | — | "Couldn't start {app}" + reason | — | Configure, Try again (starts again) |
| TR-005 | Opening | The page fails | — | "Couldn't open {app}" + reason | — | Try again |
| TR-006 | UIS-002 row, not set up | Tap | "Opening {app}…" briefly | Not set up (phone or computer) | Nothing starts | Configure, or Try again |
| TR-007 | UIS-003 open | ← / Back | — | UIS-002; the page is kept | The app keeps running | Reopen shows it as left |
| TR-008 | UIS-003 open | ⋮ › Reload page | "Opening {app}…" | Fresh page | A new page only | — |
| TR-009 | UIS-003 open | ⋮ › Configure | — | UIS-005 | — | Save, ← |
| TR-010 | UIS-005 changed | Save | "Saving…"; rows disabled | All saved: back to UIS-003 (and starts it when it was not set up or failed to start). Refused part: its red box | Saves each changed part | ←, Save again |
| TR-011 | Folder sheet | Open a path | "Loading…" | Chosen and the sheet's list gains it; or the node's refusal under the field | The node checks the path | Choose another |
| TR-012 | Readiness notice | Check again | "Checking…" | The notice stays or goes | Re-reads readiness | Change runtime or model, Save |
| TR-013 | UIS-003 open | Node restarts / owner stops the app on the computer | — | "{node} restarted" / "{app} stopped."; or "{app} was stopped" / "Stopped from your computer."; the row loses Running | The kept page is dropped | Try again (starts it) |
| TR-014 | UIS-003 open | Owner removes this phone | — | The phone's pairing screen ("Connect this phone"); in the Android app, its start screen | The session ends (the phone's existing path) | Pair again |
| TR-015 | UIS-003 open | The page asks to open a link | UIS-004 | Browser opens, or stays | Every time | Open, Cancel |
| TR-016 | Any Applications surface | Node not reachable | Amber banner under the bar | The page stays; the list shows its error | — | Check, Retry |

## State Behavior

| Surface / State | Trigger | Required Presentation And Copy | Available Actions | Recovery Or Exit | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-002 loading | List requested | Three grey rows; `role=status` "Loading applications" | ← | — | VIS-003 |
| UIS-002 list | Loaded | Rows: icon, name, "Running" / "Starting…" chip or "Not set up", description (≤2 lines) | Tap, ← | — | VIS-002 |
| UIS-002 empty | None installed | "No applications on {node}" / "Install them from AutoByteus on your computer." | ← | — | VIS-004 |
| UIS-002 couldn't load | Node not answering | Banner "Can't reach {node}." + Check; triangle + "Couldn't load applications." + Retry | Check, Retry, ← | — | VIS-005 |
| UIS-003 opening | Tap a running app; Reload | "Opening {app}…" | ← | — | VIS-006 |
| UIS-003 starting | Tap an app that isn't running | "Starting {app}…" | ← | — | VIS-009 |
| UIS-003 open | Page ready | The page under "← Applications" and ⋮ | ⋮, ← | — | VIS-007, 008 |
| UIS-003 couldn't open | Page fails | "Couldn't open {app}" / node's reason | Try again | — | VIS-010 |
| UIS-003 couldn't start | Start refused | "Couldn't start {app}" / node's reason (e.g. "Codex App Server isn't signed in on {node}.") | Configure, Try again | — | VIS-011 |
| UIS-003 not set up, phone can finish | Missing model or non-secret setting | "{app} isn't set up yet" / "Choose a model for {agent} first." or "Fill in {setting} first." | Configure (blue) | — | VIS-015 |
| UIS-003 not set up, computer only | A key is missing | "{app} isn't set up yet" / "Finish setting it up in AutoByteus on your computer." | Try again | — | VIS-016 |
| UIS-003 restarted | Node restart while open | "{node} restarted" / "{app} stopped." | Try again | — | VIS-012 |
| UIS-003 stopped | Stopped on the desktop | "{app} was stopped" / "Stopped from your computer." | Try again | — | VIS-013 |
| UIS-003 phone removed | Owner removes the phone | The phone's pairing screen | Pair | — | VIS-024 |
| UIS-003 offline | Node not reachable while open | Amber banner under the bar; the page stays | Check | — | (as VIS-005's banner) |
| UIS-004 | Link request | "Open {host} in your browser?" / Cancel · Open | Open, Cancel, scrim | — | VIS-014, 028 |
| UIS-005 clean | Opened | Rows; Save disabled | Edit, ← | — | VIS-017 |
| UIS-005 changed, app running | Edit | Running note above an enabled Save | Save | — | VIS-020 |
| UIS-005 readiness notice | Saved setup can't run | "{app} can't run yet" · "{app} is set to use {runtime}, which isn't signed in on {node}." · "Until this is fixed, {app} can't start its agents, so you can't enter it yet." · "Choose another runtime or model[ for {agents}] below (for example Claude, a model with an API key, or a local model), then press Save." · Check again | Check again, edit, Save | — | VIS-018 |
| UIS-005 keys | Always | "Saved" / "Not set" / "Can't be saved right now" + lock; end line "Keys change in AutoByteus on your computer." | — | Change on the computer | VIS-017..019 |
| UIS-005 part refused | Node refuses a part | Red box with the node's reason at that part | Save again | — | VIS-020 |
| UIS-005 folder sheet | Tap Folder | "Default folder" + the node's folders, each with its path; "Open a folder by path" + Open | Choose, Open | — | VIS-021 |
| UIS-005 folder path refused | The node refuses a path | The node's words under the field | Edit, Open | — | VIS-022 |
| UIS-005 from not set up | Configure on the not-set-up screen | Model reads "Choose" (blue) until chosen | Choose, Save | Save → starts | VIS-023 |
| Long content | Long names or descriptions | Name truncates; description clamps to 2 lines; the link host wraps; setting inputs truncate | — | — | VIS-002, 025 |

## Content, Labels, Validation, And Feedback

- Product voice and wording conventions to follow:
  - Short, plain sentences, using the desktop's words where both apps offer the same thing (Configure, Reload page, Running, Starting…, Saved / Not set, the readiness notice).
  - The node is named by its name. The owner's machine is "your computer".
  - Ellipses use "…"; apostrophes are typographic (’).
- Exact labels:
  - Applications (header button `aria-label` and screen title); "Not set up"; "Running"; "Starting…"
  - "Applications" (the app bar's back); More (⋮); Configure; Reload page
  - Try again; Retry; Check; Check again / Checking…
  - Save / Saving…; Open / Loading…; Cancel; "Open a folder by path"; "Default folder"; "Settings"
  - Configure's bar: "← {app}" (screen reader h1 "Configure {app}")
- Empty, error, and recovery messages: exactly as in State Behavior. The node's reasons are shown as the node gives them; the reference's reasons are illustrative.

### Form And Input Validation

| Field / Control | Input Type | Required | Validation Rule | Validation Trigger | Exact Message |
| --- | --- | --- | --- | --- | --- |
| Open a folder by path | text | — | None on the phone; Open is disabled while the field is empty. The node checks the path. | Open / Enter | The node's refusal via `workspacePathRefusalText`: "Enter a full path, starting with /." · "Enter a full path, starting with a drive like C:\." (Windows-form path) · "No folder at this path." · "This path is a file, not a folder." |
| Text setting | text, right-aligned | Per app | The node's rule | Save | The node's reason in the Settings refusal box |
| Number setting | numeric (`inputmode=numeric`; non-digits dropped) | Per app | The node's rule | Save | Same |
| Runtime / Model | New run's sheets | Yes | As New run | — | As New run |

## Responsive And Platform Behavior

| Viewport Or Context | Range Or Condition | Layout And Navigation Changes | Interaction Changes |
| --- | --- | --- | --- |
| Phone | < 1024 px wide (checked at 390×844, 360×780 Largest text) | Every surface is full screen | Back = ← |
| Phone Text size | Standard / Large / Largest | Everything scales (rem); rows grow; the description wraps to 2 lines | — |
| Link question | ≥ 768 px | A 512 px card, 24 px above the bottom | — |
| iPad landscape | ≥ 1024 px (`(min-width: 1024px)`, 1180×820 checked) | Runs 380 px on the left. Applications, the app and Configure fill the right pane. The header button is marked. Applications' ← is hidden and its title gets 12 px left padding. | Tap a run to leave. The header button from an app → Applications. |
| iOS demo | Demo mode | No Applications button (DEC-010) | — |
| Phone browser / Android / iOS app | — | Same | Outside links go to the system browser |

## Accessibility And Keyboard Behavior

- Accessibility target: the phone's existing practice. Tap targets are at least 44 px at every text size, focus is visible, and controls are named.
- Focus order, focus movement, and focus return:
  - Bar (←, ⋮), then content, then Save.
  - The menu's Escape closes it and returns focus to ⋮.
  - The link question focuses Cancel first.
- Keyboard interaction: Enter in the path field opens the path. Escape closes the menu. All controls are native buttons and inputs.
- Roles, names, states, and live announcements:
  - The header button has `aria-label="Applications"`, and `aria-current="page"` while selected (iPad).
  - Each row's `aria-label` is "{app}, Running" or "{app}, Starting…".
  - The open app has a screen reader h1 with its name. The iframe's `title` is the app's name.
  - ⋮ has `aria-haspopup="menu"` and `aria-expanded`; the menu has `role=menu` and its items `role=menuitem`.
  - Busy states use `role=status`; failure states, banners, refusals and the readiness notice use `role=alert`.
  - The link question is `role=alertdialog`, `aria-modal`, labelled by its title.
  - The key lock is labelled "Changed on your computer".
- Contrast of new or changed text and UI boundaries: body text slate-500 or darker on white; amber-700/900 on amber-50; red-700 on red-50; white on blue-600 and emerald-700 on emerald-50 (the desktop chip).

## Motion And Transitions

- Motion: the phone's existing screen transitions and bottom-sheet motion. The busy arrow spins; the skeleton and the "Starting…" dot pulse.
- Durations and easing: Tailwind defaults (`animate-spin`, `animate-pulse`). The reference's timings (open 0.9 s, start 1.8 s) are simulation only.
- Reduced-motion behavior: `motion-reduce:animate-none` on the spinner and the Starting dot.

## Data, Contract, And Mock Boundaries

| Boundary / Data | UI Dependency | UI Reference Behavior | Production Behavior Required Or Still Unknown |
| --- | --- | --- | --- |
| Installed applications + running state | List, chips | Synthetic world (`prototype/phone-applications/phoneApplicationsWorld.ts`): Atlas Notebook (running), Signal Desk, Tide Planner (not set up) | 774's catalog + running state, readable by phones (REQ-001) |
| Open / start | Application screen | Timers. Starting states via localStorage `autobyteus.prototype.phoneApps` (no visible control) | Phone page path (DEC-002); Enter for phones (DEC-003 (a)) |
| The app's page | Stage | A `srcdoc` iframe, `sandbox="allow-scripts allow-forms"`, with a synthetic page | The real application page through the phone's path |
| Link requests | UIS-004 | The page posts `autobyteus.application.link.open`; Open calls `window.open` | The phone hands the URL to the system browser |
| Node restart, desktop stop, phone removed | TR-013/014 | Timed events 5 s after opening (starting states) | Real node events and refusals |
| Configuration | Configure | In-memory per app; per-part refusal (`configure_refused`); readiness (`runtime_not_ready`); vault (`vault_unavailable`) | The desktop's configuration and readiness contracts, open to phones for runtime, model, folder and non-secret settings (REQ-009); secrets never readable |
| Folder paths | Folder sheet | Synthetic Mac node: relative paths are refused; a path containing "missing" is refused | `createWorkspace` / `WORKSPACE_PATH_REFUSED` as New run |
| Runtimes and models | Rows | The phone reference's mock model catalog | The node's catalog |

Starting states (localStorage `autobyteus.prototype.phoneApps`, then reload):
- `(none)`, `all_set_up`, `set_up_later`, `not_set_up_key`
- `configure_refused`, `runtime_not_ready`, `vault_unavailable`
- `loading`, `empty`, `unreachable` (with `autobyteus.prototype.scenario` = `mobile_runs_node_offline` for the phone's offline banner)
- `open_fails`, `start_fails`
- `node_restarts`, `phone_removed`, `stopped_on_desktop`

## Final Visual Reference Inventory

All are in `visual-references/`. Phone shots are 390×844 CSS px at DPR 2 unless noted; iPad shots are 1180×820.

| Visual ID | Journey / Surface / State | Viewport | Image Path | Requirements-Defining Visible Details | Explicitly Illustrative Fixture Content Or Permitted Variation |
| --- | --- | --- | --- | --- | --- |
| VIS-001 | UIS-001 header | 390×844 | `visual-references/VIS-001-run-list-applications-button.png` | The button's place, icon and size | Runs and the node name |
| VIS-002 | UIS-002 list | 390×844 | `visual-references/VIS-002-applications-list.png` | Row anatomy, chip, "Not set up", 2-line description | App names, icons, descriptions |
| VIS-003 | UIS-002 loading | 390×844 | `visual-references/VIS-003-applications-loading.png` | Skeleton | — |
| VIS-004 | UIS-002 empty | 390×844 | `visual-references/VIS-004-applications-empty.png` | Copy, placement | Node name |
| VIS-005 | UIS-002 not reachable | 390×844 | `visual-references/VIS-005-applications-node-unreachable.png` | Amber banner + Check, error copy, Retry | Node name |
| VIS-006 | UIS-003 opening | 390×844 | `visual-references/VIS-006-opening.png` | Busy line, icon | App |
| VIS-007 | UIS-003 open | 390×844 | `visual-references/VIS-007-open-application.png` | 48 px bar "← Applications" + ⋮; the page fills the rest | The page's content |
| VIS-008 | UIS-003 ⋮ | 390×844 | `visual-references/VIS-008-open-menu.png` | Configure above Reload page, icons | — |
| VIS-009 | UIS-003 starting | 390×844 | `visual-references/VIS-009-starting.png` | "Starting {app}…" | App |
| VIS-010 | UIS-003 couldn't open | 390×844 | `visual-references/VIS-010-couldnt-open.png` | Title, Try again | The reason |
| VIS-011 | UIS-003 couldn't start | 390×844 | `visual-references/VIS-011-couldnt-start.png` | Title, Configure + Try again | The reason |
| VIS-012 | UIS-003 restarted | 390×844 | `visual-references/VIS-012-node-restarted.png` | Copy, Try again | Names |
| VIS-013 | UIS-003 stopped | 390×844 | `visual-references/VIS-013-stopped-on-computer.png` | Copy, Try again | Names |
| VIS-014 | UIS-004 sheet | 390×844 | `visual-references/VIS-014-outside-link-confirm.png` | Title, buttons, scrim | Host |
| VIS-015 | UIS-003 not set up (phone) | 390×844 | `visual-references/VIS-015-not-set-up-phone-can-finish.png` | Title, hint, blue Configure | Agent name |
| VIS-016 | UIS-003 not set up (computer) | 390×844 | `visual-references/VIS-016-not-set-up-computer-only.png` | Copy, Try again | — |
| VIS-017 | UIS-005 clean | 390×844 | `visual-references/VIS-017-configure.png` | Headings, rows, disabled Save | Agent names, models |
| VIS-018 | UIS-005 readiness notice | 390×844 | `visual-references/VIS-018-configure-readiness-notice.png` | Notice copy and style; "on {node}" | Runtime and agent |
| VIS-019 | UIS-005 keys, vault unavailable (scrolled) | 390×844 | `visual-references/VIS-019-configure-keys-vault-unavailable.png` | Settings rows, key state + lock, end line | Values |
| VIS-020 | UIS-005 part refused | 390×844 | `visual-references/VIS-020-configure-part-refused.png` | Red box at Settings, running note, enabled Save | The reason |
| VIS-021 | Folder sheet | 390×844 | `visual-references/VIS-021-configure-folder-sheet.png` | Items with path, path field + Open | Paths |
| VIS-022 | Folder path refused | 390×844 | `visual-references/VIS-022-configure-folder-path-refused.png` | The error line under the field | Path |
| VIS-023 | Configure from not set up | 390×844 | `visual-references/VIS-023-configure-from-not-set-up.png` | Model "Choose", key "Saved", end line | Names |
| VIS-024 | Phone removed | 390×844 | `visual-references/VIS-024-phone-removed-pairing.png` | The existing pairing screen is the result | — |
| VIS-025 | UIS-002 Largest text | 360×780 | `visual-references/VIS-025-applications-largest-text-360.png` | Scaling, wrapping | — |
| VIS-026 | UXJ-008 list | 1180×820 | `visual-references/VIS-026-ipad-applications.png` | Right pane, marked button, no ← | Runs |
| VIS-027 | UXJ-008 app | 1180×820 | `visual-references/VIS-027-ipad-open-application.png` | The page in the right pane | Page |
| VIS-028 | UXJ-008 link card | 1180×820 | `visual-references/VIS-028-ipad-outside-link.png` | 512 px card within the right pane | Host |
| VIS-029 | UXJ-008 Configure | 1180×820 | `visual-references/VIS-029-ipad-configure.png` | Configure in the right pane | Names |

## Linked UI Reference Evidence

- Runnable UI reference: `/Users/normy/autobyteus_org/autobyteus-web-design` on `personal`. Run `pnpm dev` (README), then open `http://127.0.0.1:3210/mobile` and tap the four-squares button.
- Ticket record: `tickets/done/applications-on-phone-781/product-ticket.md`
- Run instructions: README entry "Applications on the phone"; starting states above and in `phoneApplicationsWorld.ts`
- Relevant supporting artifacts: `design-review-notes.md` (rounds 1–4, the Solution Designer's answers and checks); `review-round-1..4/` (non-normative review sheets)
- Relevant journey, transition, or scenario IDs: UXJ-001..008, TR-001..016
- Mocked boundaries and limitations: see Data, Contract, And Mock Boundaries.
  - The system browser is `window.open` in the reference.
  - The removed-phone path uses the shell's existing refusal path.
  - The run list's `DefinitionAvatar` picture (autobyteus-669) is not in the reference (known baseline gap; initials only).

## Implementation Fidelity Boundary

- Exact behavior and visible design implementation must preserve:
  - all copy in this spec;
  - the bar height and contents;
  - ⋮ items and their order;
  - which buttons each state offers;
  - DEC-003 (a) start on tap, with no Opening step after a start;
  - the kept page;
  - Back = ←;
  - per-part refusals;
  - keys show-only;
  - the readiness notice naming the node;
  - New run's folder sheet and path behavior;
  - the iPad pane rule.
- UI reference state, fixtures, and simulated mechanisms that do not prescribe production architecture:
  - the world module, timers, and localStorage starting states;
  - the `srcdoc` iframe;
  - the posted link message;
  - the reference's own Configure component (production should reuse the desktop's configuration logic and New run's phone pieces).
- Fixture content or visible details allowed to vary: app names, icons, descriptions, page contents, agent and team names, model ids, folder paths, settings and their values, the node's reasons, the run list's runs.
- Permitted responsive or platform variation: the system browser hand-off per platform; the Android app's start screen in place of the browser pairing screen.
- Existing design-system constraints, for the build:
  - Reuse `ApplicationRunningChip`.
  - Add a `row` (44 px) size to `ApplicationIconTile` rather than a second tile.
  - Reuse `MobileScreenBar`, `MobileChoiceSheet`, `MobileRuntimeModelRows`, New run's folder footer and `workspacePathRefusalText`.
  - The desktop readiness notice's text with "on this computer" replaced by "on {node}", and without the sign-in fix.

## Out Of Scope

- Install, update, remove, Stop and Available on the phone.
- Entering or replacing keys on the phone (DEC-017).
- Team members' rows.
- An app's runs as a new surface (DEC-009).
- The page pass and credentials (DEC-002).
- Store listing text (DEC-007).
- The desktop Applications page (774).

## Open Decisions And Risks

- Unresolved product or design decisions: none for the screens.
- Findings for the requirements:
  - AC-011 still says "keys show Set/Not set only". The approved design uses the desktop's words, "Saved" / "Not set" / "Can't be saved right now" (DEC-017), so AC-011 should match.
  - AC-010 says "tapping it shows the set-up-on-your-computer message". Under DEC-016, the design shows that message only when something only the computer can set is missing; otherwise it offers Configure.
- Risks: the build follows 774, which reshapes the list stores and cards this design reuses. Re-check the chip and icon tile names after 774 merges.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed to define the approved experience has an applicable final visual reference: `Yes` (the offline banner on the open app is the same banner as VIS-005's; Reload page's Opening is VIS-006)
- Every section covers the affected scope or is marked `Unchanged — follows baseline` or `N/A`: `Yes`
- Recorded visual, content, responsive, accessibility, and motion values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals are production-quality and contain no unintended placeholders, generic starter styling, clipping, overlap, or visual drift: `Yes`
- Every visible detail is requirements-defining unless an explicit illustrative or permitted-variation entry says otherwise: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Design repository artifact and visual-reference paths agree with this specification: `Yes`
