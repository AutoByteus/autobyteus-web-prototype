# UI/UX Specification: shared-folders-808, Shared folders and computers you manage

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: `shared-folders-808`; package `autobyteus-808-share-any-folder` (Project Task autobyteus-808)
- Related requirements revision ID: `SR-016`
- Related IDs: REQ-001…REQ-026 (REQ-023 withdrawn), AC-006…AC-009, AC-014, AC-017, AC-019, AC-022, AC-024, AC-026, AC-027; DEC-015, DEC-019…DEC-031; flow parts 5.1, 5.3, 5.8, 5.11, 7 of `shared-folders-flow.md`
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL (during review): `http://127.0.0.1:3808/review-808` (Tailscale `:8451`), now closed; the runbook below starts it again
- Explicit user-confirmation reference: approved 2026-12-12 by the Solution Designer (`solution_designer_203abb71c38646eba7fc166f1d02fb3c`) under the founder's delegation ("The founder delegated the approval to my validation"): "Verified 0ef290c6, and the mock is approved … consistent with the flow (SR-016) across the card, the Computers tab, the Nodes page, states, messages and en/zh-CN (160 each)." Recorded in `requirements-doc.md` (Document Status) of the package.
- Final check date: 2026-12-12
- Correction 2026-12-13 (`windows-wsl-step-792`, DEC-006 of autobyteus-792, the founder: "why dont we say turn on the WSL feature, be more clear?", then "yes i like the texts"): Windows first start, step 1 now reads **Turn on WSL (Windows Subsystem for Linux)** with the line **A free part of Windows that AutoByteus runs in. Windows asks for your permission, then restarts your PC once.** (zh-CN: **打开 WSL（适用于 Linux 的 Windows 子系统）** / **Windows 的一个免费组件，AutoByteus 就运行在其中。Windows 会请求你的许可，然后重新启动一次电脑。**). Keys `windowsFirstStart.step.linux` and `windowsFirstStart.linux.permission`; nothing else changed. VIS-037…039 retaken; VIS-065 and VIS-066 added.
- Superseded in part 2026-12-13 by `windows-first-run-792` (`tickets/done/windows-first-run-792/ui-ux-spec.md`, DEC-009 of autobyteus-792): on Windows the first start has no "A" badge; the space line names the drive AutoByteus is set up on ("Needs about 10 GB of free space on D:." with Change until step 2; C: only with 10 GB left for Windows; free space checked before the permission prompt); the Your AutoByteus row adds "Version … · … GB on D:", a Restart item that restarts only Your AutoByteus, and a footnote on how to remove it; the engine restart dialog's Windows line drops "(about a minute)". Those details in VIS-037…046, 065 and 066 are replaced by that ticket's VIS-001…019; everything else here stands.

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo` (read only)
- Selected frontend application or product surface: `autobyteus-web`: Settings → Extensions → Computer Engine card; the conversation view's right-side Computers tab; Settings → Nodes; Windows first start
- Pinned source commit or revision: `origin/personal@a8d348cd22`
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- UI reference revision or commit: **`0ef290c6`** on `design/shared-folders-808`: the approved and frozen reference, with the step-1 copy correction of `windows-wsl-step-792` (2026-12-13, on `personal`). Later commits on the branch add only this specification, the final references and the ticket record, plus a merge of `personal` (base advancement, phone screens of `lead-radar-chat-phone-789` only; no file this design touches). Any later change to the design goes through the Solution Designer first.
- Ticket folder: `tickets/done/shared-folders-808/` (after integration; `tickets/in-progress/shared-folders-808/` before)
- Baseline report path: `ui-baseline-report.md` (repository root), with `computers-baseline-refresh-808` (Computers tab and Computer Engine card, accepted 2026-12-12)

## Problem And Design Rationale

- User problem and intent: today a computer can share only a few fixed places, read only, and an agent's computer goes when the agent is done. The user wants to give computers any ordinary folder, read or read and write, and to keep computers of his own, all managed in one place.
- Key UX decisions and why:
  - Managed in the Computer Engine's card (DEC-015): the engine is what runs computers; no new Settings section.
  - AutoByteus-Shared is the everyday way in (one row, no restart, folders inside not listed: DEC-025). "Add folder" is the only button; the system picker makes new folders (DEC-028).
  - One access per list entry, "Read" / "Read, write" (DEC-024, DEC-029).
  - A restart is never silent: one bar with **Restart now** (names what closes, asks) / **Later** (applies by itself).
  - Computers: one list, no headings, running first then by name; agents' computers carry a Temporary tag and have Open and Close only (DEC-026).
  - Open shows the screen where screens already are, the Computers tab (DEC-027); a stopped computer is a full-size black "off" screen with Start, turning on in place.
  - A computer made With AutoByteus is a controlled node: **Open its AutoByteus** opens its own window, as the Nodes page's Open does (DEC-031, REQ-025).
- Alternatives considered and rejected (in words): tabs for folders/computers (rejected: the restart bar must sit next to the folders it is about); an overlay screen over Settings (rejected by DEC-027); per-subfolder access (DEC-024); "Keep" on an agent's computer (DEC-026); "New shared folder" beside "Add folder" (DEC-028); switching the current window to the computer's AutoByteus with a "You're using …" bar (replaced by its own window, DEC-031 revised).

## Scope And Experience Goal

- User or actor: the desktop app's owner (Mac, Linux; Windows first start drawn for 792); agents act through their own tools (no new UI).
- Context: desktop app, Computer Engine installed and on.
- Goal: share folders with computers, choose access, keep and manage computers, open their screens.
- Observable success: a folder put in AutoByteus-Shared works at once; an added folder works at once or after a restart the user chose; kept computers survive and open in the Computers tab.
- In-scope surfaces and journeys: UXJ-001…UXJ-010 below.
- Non-goals: production behavior; agents' conversation text; Windows folder paths and the rest of 792's first run; a Books window beyond its Agents empty state.

## Related Requirements And Acceptance Criteria

| Behavior / Requirement / AC ID | UI/UX Obligation | Covered Journey / Surface / State |
| --- | --- | --- |
| REQ-001, REQ-009, AC-009 | Add folder → system picker → listed; refusals with reason | UXJ-002; UIS-001; VIS-004…006 |
| REQ-002, REQ-004 | One amber line with the reason, before or after the picker | UXJ-002; UIS-001 |
| REQ-006, AC-006 | Waiting line, Restart now (names, asks) / Later; ready at once with no computer running | UXJ-003; VIS-007…012, VIS-015 |
| REQ-007, REQ-017, AC-007 | AutoByteus-Shared row: always shared, Open, the hint line, no inner folders | UXJ-001; VIS-001, VIS-002 |
| REQ-008, AC-008 | Open, Copy path, Remove from list; Missing | VIS-001, VIS-014 |
| REQ-014, AC-014, AC-016 | Access menu, Read default, Read, write greyed where refused | VIS-003 |
| REQ-016, AC-017 | "3 of 10", 11th refused before the picker | VIS-013 |
| REQ-018, AC-019, AC-024 | One list; Open / Start / Stop / Close; Temporary tag; Open → Computers tab | UXJ-005, UXJ-006; VIS-031…036 |
| REQ-019, REQ-021, AC-022 | New computer dialog; download; 4 running / 4 kept limits | UXJ-004; VIS-016…019, VIS-025 |
| REQ-020 | Edit and Delete say what stays and what goes | VIS-022, VIS-023 |
| REQ-025, AC-026, DEC-031 | Release download at next start; Open its AutoByteus; Nodes row as controlled, Stopped | UXJ-007; VIS-020, VIS-047…052 |
| REQ-026, AC-027 | Update asks, in-place steps, manual steps box; Remove names kept computers | UXJ-008; VIS-026…029 |
| Flow 5.11 | Windows first start, Your AutoByteus row, restart with reconnect | UXJ-009; VIS-037…046 |

## Visual Language

- Existing product language to preserve: the Settings → Extensions card and the engine page (baseline `computers-baseline-refresh-808`); the Computers tab's `DesktopTile`; the Nodes page's `NodeRow`. Outside the changed areas, unchanged — follows baseline.
- Layout and hierarchy: in the engine card's settings area, above the engine's own page: **Shared folders** (title, one line, blue **Add folder** at the right), its list, the restart bar; then **Computers** (title, one line, outline **New computer**), its list. Dialogs are the product's centered modal.
- Grid, dimensions, spacing, density: lists are one bordered box (`rounded-xl border border-slate-200`, rows divided by `divide-slate-100`), rows `px-4 py-3` with a 36 px icon tile at left and actions right-aligned; Open/Start/Stop/Close are outline buttons of equal width; ⋯ a 32 px icon button. Values are in the components listed below.
- Typography: product font; titles `text-base font-semibold`; row names `text-sm font-semibold`; second lines `text-xs`/`text-sm text-slate-500`; small group label "OTHER FOLDERS" uppercase `text-xs` with the count at the right.
- Colors and roles: primary action `bg-blue-600`; running `emerald` dot and pill; stopped `slate` dot and pill; starting `blue` pill with spinner; waiting: the row tinted light blue with a blue clock line "Waiting for the Computer Engine to restart", and one blue-tinted restart bar under the list (clock icon, sentence, blue **Restart now**, text **Later**); refusals and notes an `amber-50` box with `amber-200` border and `amber-900` text; Missing an amber pill; Temporary a small slate outlined tag; destructive confirm buttons red; the "computer" label on Nodes an amber pill (existing).
- Surfaces: the stopped computer's screen is black (`.off-screen`, 16:9, min 200 px high) with grey "Stopped" and a white Start.
- Controls and icons: folder icons (blue for AutoByteus-Shared's filled tile, light blue for added, grey for missing); monitor icons for computers (indigo for kept, slate for agents').
- States: hover `bg-slate-50`; focus `ring-2 ring-blue-500`; disabled greyed with the reason in a title or line.

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Shared folders panel | The list, Add folder, restart bar | first use, populated, waiting, later, restarting, full, refused, missing | `components/settings/sharedFolders/SharedFoldersPanel.vue` |
| Access select | Read / Read, write | default, open, refused option | `SharedFolderAccessSelect.vue` |
| Computers manager | One list of computers, New computer | running, stopped, starting with download, stopping, agent's, kept, Your AutoByteus | `ComputersManager.vue`, `RowMenu.vue` |
| Computer dialogs | New, Edit, Delete, Close, Restart | first download, limits, at next start / now | `ComputerDialogs.vue` |
| Engine panels | status, turned off, other node, Windows reconnecting | — | `ComputerEnginePanels.vue`, `EngineUpdateSteps.vue` |
| Extension dialogs | Update and Remove questions | Mac / Windows | `components/settings/extensions/ExtensionDialogs.vue` |
| Computers tab | One list; stopped card | stopped, starting, started in place | `components/workspace/tools/ComputersPanel.vue`, `StoppedComputerTile.vue`, `DesktopTile.vue` |
| Node row | Controlled computer node | Stopped, Starting… | `components/settings/nodes/NodeRow.vue` |
| Computer's empty Agents view | In its own window | — | `ComputerAgentsEmpty.vue`, `pages/agents.vue` |
| Windows first start | Setting up your AutoByteus | steps, permission, restart, ready | `pages/windows-first-start.vue` |
| OS stand-ins | Picker with New Folder, Finder, Windows prompt | drawn only | `osStandIns/` (not product UI) |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-001 | Owner, Mac | Engine on | Use AutoByteus-Shared | Finder opens it; tells the agent "Use my folder …" | REQ-007, REQ-017 |
| UXJ-002 | Owner | Engine on | Add a folder (or make one in the picker) | Listed under Other folders, or refused with reason | REQ-001, REQ-002, REQ-009, REQ-016 |
| UXJ-003 | Owner | Computers running | Apply an added folder | Restart now (asked) or Later (applies by itself) | REQ-006 |
| UXJ-004 | Owner | — | New computer | Downloads first time, runs, opens in the tab | REQ-019, REQ-021 |
| UXJ-005 | Owner | A computer listed | Open its screen | Computers tab with it selected | REQ-018, DEC-027 |
| UXJ-006 | Owner | Conversation open | Start a stopped computer in the tab | Turns on in place | flow 5.3 |
| UXJ-007 | Owner | Books (With AutoByteus) kept | Open its AutoByteus | Its own window, empty Agents view | REQ-025, DEC-031 |
| UXJ-008 | Owner | Update available | Update or remove the engine | In-place steps / manual steps / removed | REQ-026 |
| UXJ-009 | Owner, Windows | First start | Set up Your AutoByteus; manage folders | Ready; restart reconnects | flow 5.11 |
| UXJ-010 | Owner | Kept computer | Edit, Delete, Stop; Close an agent's | Applied, asked first where data goes | REQ-020, REQ-023 |

## Journey Details

- **UXJ-001**: Settings → Extensions → Computer Engine → Show settings. AutoByteus-Shared row: `~/AutoByteus-Shared · always shared`, hint "Put files or folders here, then tell your agent: “Use my folder …”.", access, **Open** (Finder), ⋯ (Copy path, and its note). Anything put in it works at once, no restart line. VIS-001, VIS-002.
- **UXJ-002**: **Add folder** → system picker (its **New Folder** asks a name, makes it where the picker is, selects it) → Choose → the row appears under "Other folders" with "n of 10", working label "Adding…". Refused folders: one amber line with the reason; the 11th is refused before the picker opens. VIS-004…006, VIS-013.
- **UXJ-003**: with computers running the new row says "Waiting for the Computer Engine to restart" and the bar asks "Restart now?" with **Restart now** / **Later**. Restart now → dialog naming each agent's computer and its conversation → **Restart** → "Restarting the Computer Engine (about 20 seconds)…" → agents' computers gone, kept ones Stopped, waiting lines gone. Later → quiet bar "The change applies by itself once no computer is running."; when the last computer stops it applies. Access change and Remove of an added folder follow the same rules (Remove adds its line in the dialog; bar "Removed for new computers: …"). With no computer running everything applies at once. VIS-007…012, VIS-014, VIS-015.
- **UXJ-004**: **New computer** → dialog: name, kind (Plain / With AutoByteus, each with its line), folders ticked from the list with their access (waiting ones greyed "After the restart"), first-download line → Create → the row shows the download with progress and time left → Running → opens in the Computers tab. With 4 running: made stopped with the reason; with 4 kept: New computer disabled with the reason. VIS-016…019, VIS-025.
- **UXJ-005**: **Open** on any row → the conversation view's right Computers tab with that computer selected: an agent's in its conversation; a kept one in the last conversation (New chat if none). Stopped → starts first; starting → tab shows Starting…. Phone: the tab opens as the drawer. VIS-031, VIS-032, VIS-057.
- **UXJ-006**: in the tab a stopped computer is a full-size black screen with "Stopped" and **Start**; Start → "Starting…" (with download when it has one) → its screen in the same place. The tab's bottom link "Manage computers and shared folders" returns to the card. VIS-033…036.
- **UXJ-007**: Books ⋯ → **Open its AutoByteus** → if stopped, its row shows Starting… with its release download → its own window opens (Nodes page's Open path, `openNodeWindow`) showing "Books has no agents yet" + **New agent**. On Settings → Nodes, Books is under Controlled nodes, Paired, "computer" label; while stopped: grey dot and "Stopped"; its Open starts it first ("Starting…"), then opens the window. VIS-020, VIS-047…052.
- **UXJ-008**: "Update available" → **Update** asks (what changes, what stops, what stays, under a minute) → in-place steps → done; when a step cannot run by itself, an amber box with numbered steps. **Remove** names the kept computers that go and says workspace folders and shared folders stay. VIS-026…029.
- **UXJ-009**: Windows first start: four steps with progress; Windows' permission prompt; restart once with Restart now / Later; ready. In the card: **Your AutoByteus** (With AutoByteus · used by this app, Open, ⋯ with its line and Edit folders), engine "Needed on Windows", no Remove. Folder changes always wait; Later says it applies at its next start; Restart now / Update say Your AutoByteus restarts and the window reconnects; the reconnecting overlay shows while it does. VIS-037…046.
- **UXJ-010**: kept ⋯ → **Edit** (name at once; folder change says what stays and what is reset; at its next start / restart it now), **Delete** (red, asked, says what goes and what stays); Stop; an agent's computer: **Close** (asked). VIS-021…024.

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Shared folders | `/settings?section=extensions` → Computer Engine → Show settings | Share folders; Add folder | title + Add folder; AutoByteus-Shared row; Other folders n of 10; restart bar | VIS-001…015 |
| UIS-002 | Computers | same card, below | Manage computers; New computer | title + line + New computer; one list | VIS-016…025, VIS-047, VIS-048 |
| UIS-003 | Engine card states | same card | Update, Remove, How it works | status line, update steps, dialogs | VIS-026…030 |
| UIS-004 | Computers tab | conversation view, right tabs | See and start screens | one list of tiles; bottom link | VIS-031…036 |
| UIS-005 | Nodes row (computer) | `/nodes` | Open a controlled computer | dot, name, computer label, Stopped/Starting…, Paired | VIS-050…051 |
| UIS-006 | Computer's window, Agents | its own window (`openNodeWindow`) | Make its first agent | empty state centered | VIS-049, VIS-052 |
| UIS-007 | Windows first start and Your AutoByteus | first start; same card | Set up; manage | steps; row; reconnecting overlay | VIS-037…046 |

## Interaction And State Transitions

| Transition ID | Surface / From State | User Action Or System Trigger | Immediate Feedback | Resulting State | Relevant Data Or Side Effect | Next Available Actions |
| --- | --- | --- | --- | --- | --- | --- |
| TR-001 | UIS-001 | Add folder | System picker | Picked → "Adding…" → row | checked as REQ-002/004 | access, Open, ⋯ |
| TR-002 | UIS-001, computers running | Folder added / access / remove | Waiting line + bar | Waiting | applies at engine start | Restart now, Later |
| TR-003 | Waiting | Restart now → Restart | Dialog, then "Restarting…" | Applied; agents' computers closed; kept Stopped | engine restart ~20 s | — |
| TR-004 | Waiting | Later | Quiet bar | Applies when last computer stops | — | Restart now |
| TR-005 | UIS-002 | New computer → Create | Row with download/progress | Running, opens in tab | limits 4/4 | Open, Stop, ⋯ |
| TR-006 | UIS-002 | Open | Navigation | Computers tab, selected; stopped starts first | last conversation | — |
| TR-007 | UIS-004 stopped | Start | Starting… in place | Screen in place | download if any | — |
| TR-008 | UIS-002 Books | ⋯ → Open its AutoByteus | Starting… (+ release download) if stopped | Its own window opens | `openNodeWindow` | New agent there |
| TR-009 | UIS-005 Books stopped | Open | "Starting…" | Its window opens | starts the computer | — |
| TR-010 | UIS-003 | Update → confirm | Steps | Updated / manual steps box | kept computers stay | — |
| TR-011 | UIS-007 | Restart now / Update on Windows | Reconnecting overlay | Back, change applied | Your AutoByteus restarts | — |

## State Behavior

| Surface / State | Trigger | Required Presentation And Copy | Available Actions | Recovery Or Exit | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 first use | no added folders | AutoByteus-Shared only, no Other folders group | Add folder | — | VIS-002 |
| UIS-001 full | 10 added | "10 of 10"; Add folder refuses with the reason | Remove | remove one | VIS-013 |
| UIS-001 missing | folder gone on disk | grey icon, Missing pill, ⋯ only | Remove from list | — | VIS-001 |
| UIS-002 running full | 4 running | note with `{max}` | Stop one | — | VIS-025 |
| UIS-002 release pending | AutoByteus updated | "Gets AutoByteus 1.6.1 at its next start (downloads about 1.1 GB). Its data, agents and logins stay." | Start | — | VIS-020 |
| UIS-003 turned off | engine off | "Turn the Computer Engine on to use shared folders and computers." | switch | — | (text) |
| UIS-003 other node | another node's window | "Shared folders and computers are managed in AutoByteus on <node> itself." | — | — | (text) |
| UIS-005 Stopped / Starting… | computer state | grey dot, "Stopped" / "Starting…" after the label; wraps below at 390 px | Open | — | VIS-050, VIS-051, VIS-058 |

## Content, Labels, Validation, And Feedback

- Product voice: few, plain words; no "instant"; times said as the real ones ("about 20 seconds", "about 2 min left").
- Exact copy: the authority is the frozen reference's message files `localization/messages/en/sharedFolders.ts` and `localization/messages/zh-CN/sharedFolders.ts` (160 keys each, same keys) plus `nodesPage.ts` (`row.sandboxLabel` = "computer" / "电脑"), `extensions` catalog text and the engine page `prototype/extensions/pages/computer-engine/index.html` ("How it works", flow part 7). Key labels: "Add folder", "Read" / "Read, write", "Restart now" / "Later", "New computer", "Plain" / "With AutoByteus", "Temporary", "Open its AutoByteus" (打开它的 AutoByteus), "Manage computers and shared folders". `design-review-notes.md` quotes the sentences in context.
- Empty, error and recovery messages: as above and in the message files; refusals name the reason.

### Form And Input Validation

| Field / Control | Input Type | Required | Validation Rule | Validation Trigger | Exact Message |
| --- | --- | --- | --- | --- | --- |
| New computer name | text | yes | 1–40 characters, unique | on Create | message files (`computers.new.*`) |
| Picker New Folder name | text | yes | a name a computer can take | on Create | message files |
| Picked folder | picker | — | REQ-002, REQ-004, REQ-016, already listed, inside AutoByteus-Shared | after Choose (11th: before) | message files (`sharedFolders.refused.*`) |

## Responsive And Platform Behavior

| Viewport Or Context | Range Or Condition | Layout And Navigation Changes | Interaction Changes |
| --- | --- | --- | --- |
| Desktop | ≥ 1024 px | as VIS-001 | — |
| Phone width | 390 px | a row's ⋯ moves to its top-right corner; access and Open on one line; Computers tab as drawer; stopped card keeps the running card's header height; Nodes "Stopped" wraps below the name | same actions |
| Windows | first start, Your AutoByteus | as UXJ-009 | engine has no Remove |
| Web browser / other node | — | existing Extensions note / "managed in AutoByteus on <node>" | managing off |

## Accessibility And Keyboard Behavior

- Target: the existing product's.
- Focus: dialogs trap focus and return it to the opener; menus close on Escape.
- Keyboard: all actions are buttons; access select and ⋯ menus work by keyboard.
- Roles and names: status dots carry `role="img"` with the state as label (Nodes: "Stopped" / "Starting…"); progress and restarting lines are `role="status"`.
- Contrast: text on amber and slate surfaces uses the product's 700–900 tones.

## Motion And Transitions

- Spinners for starting/restarting (`animate-spin`, `motion-reduce:animate-none`); progress bar fills; the Nodes flash on arrival is the product's existing one. No new motion.

## Data, Contract, And Mock Boundaries

| Boundary / Data | UI Dependency | UI Reference Behavior | Production Behavior Required Or Still Unknown |
| --- | --- | --- | --- |
| Shared folders list | list, access, waiting | localStorage world `sharedFoldersWorld.ts` | server API (TD) |
| Computers and engine | states, downloads, restart, limits | timed simulation (restart 4 s, update 6 s, downloads in seconds) | real times as said in the copy |
| System picker, Finder, Windows prompt | journeys | drawn stand-ins | the OS's own windows |
| Books as node | Nodes row, window | seeded peer + `openNodeWindow` stub opening a tab | controlled-node pairing at creation (REQ-025) |
| Sizes, versions, names | copy | illustrative measured examples | actual values |

## Final Visual Reference Inventory

Viewport 1440×900 (390 = 390×844), as the screen shows it; Settings scrolls inside its own pane, so a long page is shown at its changed part. Fixture names (Tax 2025, Scans, Photos 2019, Research, Books, agents and conversation titles), sizes, versions and counts are illustrative; everything else is requirements-defining. Path prefix: `visual-references/`.

| Visual ID | Journey / Surface / State | Viewport | Image Path |
| --- | --- | --- | --- |
| VIS-001 | UIS-001/002 populated card | 1440 | VIS-001-card-populated.png |
| VIS-002 | UIS-001 first use | 1440 | VIS-002-card-first-use.png |
| VIS-003 | Access menu | 1440 | VIS-003-access-menu.png |
| VIS-004 | Add folder: picker | 1440 | VIS-004-picker.png |
| VIS-005 | Picker New Folder naming | 1440 | VIS-005-picker-new-folder.png |
| VIS-006 | New folder picked and added | 1440 | VIS-006-picked-new-folder.png |
| VIS-007 | Added while running: waiting + bar | 1440 | VIS-007-added-waiting.png |
| VIS-008 | Restart dialog | 1440 | VIS-008-restart-dialog.png |
| VIS-009 | Restarting | 1440 | VIS-009-restarting.png |
| VIS-010 | Restarted | 1440 | VIS-010-restarted.png |
| VIS-011 | Later | 1440 | VIS-011-later.png |
| VIS-012 | Added with no computer running | 1440 | VIS-012-added-idle.png |
| VIS-013 | 10 of 10 | 1440 | VIS-013-full.png |
| VIS-014 | Remove while running | 1440 | VIS-014-remove-running.png |
| VIS-015 | Removed, waiting | 1440 | VIS-015-removed-waiting.png |
| VIS-016 | New computer dialog | 1440 | VIS-016-new-computer.png |
| VIS-017 | First download on the row | 1440 | VIS-017-new-downloading.png |
| VIS-018 | New computer opened in the tab | 1440 | VIS-018-new-opened.png |
| VIS-019 | New computer With AutoByteus | 1440 | VIS-019-new-with-autobyteus.png |
| VIS-020 | Books release download at start | 1440 | VIS-020-books-release.png |
| VIS-021 | Kept ⋯ menu | 1440 | VIS-021-kept-menu.png |
| VIS-022 | Edit | 1440 | VIS-022-edit.png |
| VIS-023 | Delete | 1440 | VIS-023-delete.png |
| VIS-024 | Close an agent's computer | 1440 | VIS-024-close-agent.png |
| VIS-025 | Kept limit | 1440 | VIS-025-kept-full.png |
| VIS-026 | Update question | 1440 | VIS-026-update.png |
| VIS-027 | Updating steps | 1440 | VIS-027-updating.png |
| VIS-028 | Manual update steps | 1440 | VIS-028-update-steps.png |
| VIS-029 | Remove engine | 1440 | VIS-029-engine-remove.png |
| VIS-030 | How it works | 1440 | VIS-030-how-it-works.png |
| VIS-031 | Open kept → Computers tab | 1440 | VIS-031-open-kept.png |
| VIS-032 | Open agent's → its conversation | 1440 | VIS-032-open-agent.png |
| VIS-033 | Tab: stopped card | 1440 | VIS-033-tab-stopped.png |
| VIS-034 | Tab: starting in place | 1440 | VIS-034-tab-starting.png |
| VIS-035 | Tab: started in place | 1440 | VIS-035-tab-started.png |
| VIS-036 | Tab link back, then Open kept | 1440 | VIS-036-kept-from-conversation.png |
| VIS-037 | Windows: permission | 1440 | VIS-037-windows-permission.png |
| VIS-038 | Windows: restart once | 1440 | VIS-038-windows-restart.png |
| VIS-039 | Windows: download | 1440 | VIS-039-windows-download.png |
| VIS-040 | Windows: Your AutoByteus row | 1440 | VIS-040-windows-row.png |
| VIS-041 | Windows: its ⋯ | 1440 | VIS-041-windows-row-menu.png |
| VIS-042 | Windows: Later | 1440 | VIS-042-windows-later.png |
| VIS-043 | Windows: Restart question | 1440 | VIS-043-windows-restart-ask.png |
| VIS-044 | Windows: reconnecting | 1440 | VIS-044-windows-reconnecting.png |
| VIS-045 | Windows: restarted | 1440 | VIS-045-windows-restarted.png |
| VIS-046 | Windows: Update question | 1440 | VIS-046-windows-update.png |
| VIS-047 | Books ⋯: Open its AutoByteus | 1440 | VIS-047-books-menu.png |
| VIS-048 | Books starting before its window | 1440 | VIS-048-books-starting.png |
| VIS-049 | Books' own window | 1440 | VIS-049-books-window.png |
| VIS-050 | Nodes: Books Stopped | 1440 | VIS-050-nodes-stopped.png |
| VIS-051 | Nodes: Books Starting… | 1440 | VIS-051-nodes-starting.png |
| VIS-052 | Books' window from Nodes Open | 1440 | VIS-052-nodes-open-window.png |
| VIS-053 | Card at phone width | 390 | VIS-053-phone-card.png |
| VIS-054 | Waiting at phone width | 390 | VIS-054-phone-waiting.png |
| VIS-055 | Computers at phone width | 390 | VIS-055-phone-computers.png |
| VIS-056 | New computer at phone width | 390 | VIS-056-phone-new.png |
| VIS-057 | Open kept at phone width (drawer) | 390 | VIS-057-phone-open-kept.png |
| VIS-058 | Nodes Stopped at phone width | 390 | VIS-058-phone-nodes-stopped.png |
| VIS-059 | Card in Chinese | 1440 | VIS-059-zh-card.png |
| VIS-060 | Computers in Chinese | 1440 | VIS-060-zh-computers.png |
| VIS-061 | Tab in Chinese | 1440 | VIS-061-zh-tab.png |
| VIS-062 | Books ⋯ in Chinese | 1440 | VIS-062-zh-books-menu.png |
| VIS-063 | Books' window in Chinese | 1440 | VIS-063-zh-books-window.png |
| VIS-064 | Nodes Stopped in Chinese | 1440 | VIS-064-zh-nodes-stopped.png |
| VIS-065 | Windows: step 1, Turn on WSL, before Windows' prompt | 1440 | VIS-065-windows-step-wsl.png |
| VIS-066 | Windows: step 1 in Chinese | 1440 | VIS-066-zh-windows-step-wsl.png |

## Linked UI Reference Evidence

- Runnable UI reference: design repository `personal` (and frozen `0ef290c6`); start with `pnpm dev` per `ui-reference-runbook.md`, open `/review-808` (design-only start page; one tap per starting state, then real clicks).
- Ticket record: `product-ticket.md` (this folder). Review notes with every sentence in context: `design-review-notes.md`.
- Run instructions: repository `README.md`, `ui-reference-runbook.md`, `prototype-scenarios.md`.
- Mocked boundaries and limitations: see `design-review-notes.md` "Not proven / limits": OS windows drawn; the tab's run computers come from fixtures; Books' window is a browser tab and only its Agents view is drawn as Books'; the Nodes row shows "Starting…" without download progress.

## Implementation Fidelity Boundary

- Preserve: placement, order, labels, states, which actions each row offers, what each question says, phone layout rules above, en and zh-CN copy.
- Not prescriptive: the localStorage worlds, timings, the `/review-808` page, the `openNodeWindow` stub, OS stand-ins.
- May vary: fixture content, sizes, versions, times (use real ones).
- Design-system constraints: existing Tailwind tokens and components of `autobyteus-web`.

## Out Of Scope

- Windows folder paths and the rest of 792's first run (`windows-first-run-792`); agents' conversation text; a computer's AutoByteus beyond its empty Agents view.

## Open Decisions And Risks

- None open for the design. The Nodes row's start progress beyond "Starting…" is left to the build (the card shows it).

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed has an applicable final visual reference: `Yes` (turned-off and other-node states are specified in words; unchanged copy from the baseline note)
- Every section covers the affected scope or is marked: `Yes`
- Recorded values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals are production-quality without clipping, overlap or drift: `Yes`
- Every visible detail is requirements-defining unless marked illustrative: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Artifact and visual-reference paths agree with this specification: `Yes`
