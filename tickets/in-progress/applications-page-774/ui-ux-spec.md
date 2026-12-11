# UI/UX Specification: the Applications page (autobyteus-774)

## Status And User Confirmation

- Status: `Result Correction, in review` (rounds 9–11: REQ-010 revised, REQ-011 revised, REQ-013, REQ-014, REQ-015, REQ-016). The first approval (rounds 1–8) stands for everything outside the Configure panel.
- Request / ticket: Project Task autobyteus-774 (Solution Designer request of 2026-12-11); design ticket `applications-page-774`
- Related requirements revision ID: `requirements-doc.md` as updated by the Solution Designer on 2026-12-11 (with DEC-009..DEC-014, REQ-010/AC-013 and REQ-011/AC-014 revised, REQ-013/AC-015, REQ-014/AC-016, REQ-015/AC-017, REQ-016/AC-018 (supersedes REQ-012's slot-name heading); REQ-012 recorded from this result)
- Related IDs: UC-001..UC-014, REQ-001..REQ-016, AC-001..AC-018, DEC-001..DEC-015
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (remote `AutoByteus/autobyteus-web-prototype`, default branch `personal`)
- Review URL: `http://127.0.0.1:4774/applications` (tailnet share `https://normys-macbook-pro.tail0347f8.ts.net:8449/applications` during review)
- Explicit user-confirmation reference: the founder, 2026-12-11: "ask solution designer to validate the logic if everything consistent then its automatic approval". The Solution Designer checked the design against requirements-doc.md (UC/REQ/DEC/AC) and answered "Consistent" on 2026-12-11. That answer is the approval, and it is recorded in requirements-doc.md and solution-revision-record.md. Feedback rounds 1–8 are recorded in `product-ticket.md`. Rounds 9–10 (Configure panel, Result Correction): reviewed by the Solution Designer first (the founder's instruction), then the founder; their confirmation is recorded in `product-ticket.md`.
- Final check date: 2026-12-11

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo` (`autobyteus-web`). Read in the product worktree `autobyteus-worktrees/autobyteus-774-applications-page`, which was read only.
- Selected frontend application or product surface: `autobyteus-web`: the Applications page (`/applications`), Settings → Applications (removed), Server Settings → Basics, and an application's own page (`/applications/<id>`, its Configure panel).
- Pinned source commit or revision: `origin/personal@f527ea0a18787db8846d74e06645336b7b282f02`
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- UI reference revision or commit: the final commit of branch `design/applications-page-774`, recorded in `product-ticket.md` and the handoff. Accepted base: `ea1efc21`.
- Ticket folder: `tickets/in-progress/applications-page-774/` (reopened for the Result Correction); `tickets/done/applications-page-774/` after integration
- Baseline report path: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`, first section (refresh `applications-settings-baseline-refresh-774`, accepted 2026-12-11)

## Problem And Design Rationale

- User problem and intent: Settings → Applications duplicated the Applications page. The founder wants one place where people see what is installed and what is not, install from the list and then open, update and remove, and install their own application from a file or a folder ("just like skills"). The on/off setting goes. Remove keeps the data. "Keep it simple."
- Key UX decisions and why they were chosen:
  1. **Two sections, Installed and Available.** Installed is the page as people know it. Available holds the list's applications that are not installed yet, each with Install. After an install, the card moves to Installed with "✓ Installed" and a filled Open button, so the next step is plain.
  2. **One toolbar button, "Install from file or folder".** It opens a small dialog like the Skills page's Sources dialog. The dialog has a one-line lead and no footer, and it closes when the install succeeds. In the founder's words, everything else was "too many words".
  3. **Update sits in the card's footer** as "Update 1.3.0", one colour, with the new version. The installed version is the grey line under the name. "Update" alone hid the version, and "Update to 1.3.0" read too long (founder, rounds 2–6).
  4. **Reload, Remove… and Info live in the card's ⋯ menu.** Remove… is set apart in red. Info appears only for list installs and shows only Version and Publisher (DEC-009, DEC-010).
  5. **List problems show inside the Available section** (unreachable, not verified, empty). Installed applications are never hidden by them.
  6. **A window without the owner credential** sees a note naming the node and the installed applications with Open. It sees no install, update, ⋯ or Available section, and it sends no owner-only request.
  7. **The application's own page is configured like a normal run** (REQ-010, REQ-013): the run settings card (`RunSettingsCard`) of New chat, Org launch and saved runs, with its member rows. One Model menu chooses runtime and model together, so the team's Model is never locked. Thinking and the model's other settings are rows under it. The app's own value is the inherited value; what the user changes carries Reset. Every row shows for every app; only Tool approval stays out (an app profile has no such field). The founder: "functionality wise, I think it should be the same"; "Let's remove this restriction."
  8. **The app page loses words that give no value.** Each agent or team appears once, by its own name with its initials ("Documentation Writer", "Product Review Team"), as the heading of its entry. There is no "Agents" title, no "Agent"/"Team" label (REQ-012) and no job-name heading such as "Drafting agent" (REQ-016, superseding REQ-012's slot-name heading; founder: "just list the agent name, and that's it … I feel like it's redundant"). No tag, chooser or on/off switch. Every agent or team an app lists is its own and is always used (REQ-011, REQ-014; founder: "there's some design in the past which are not really needed and they should be simplified").
- Alternatives considered and rejected:
  - A ⋯ button in the card footer: it crowded the footer beside Open/Stop/Enter.
  - Update inside the ⋯ menu: it hid the one action people look for.
  - The baseline's "1.3.0 available" pill next to the name: replaced by the footer button.
  - "Not installed" as the second section's heading: "Available" also says the application can be had (founder: "Available is good").
  - Info for every install: file, folder and built-in installs have no version or publisher, so their Info would be empty. They get no Info. The Solution Designer recommended the same.
  - Info with "Installed from", the description and the folder path: dropped by the founder (DEC-009/010).
  - Adding a model-settings block beside the panel's own pickers: rejected for the shared fields themselves.

## Scope And Experience Goal

- User or actor:
  - the person who owns the node (owner window);
  - a window connected to a node it does not control (non-owner window);
  - another window of the same owner (actor-caused busy state);
  - the node (refusals and failures).
- Context: the AutoByteus desktop app. The mobile app has no Applications page, before or after this change. 390 px screens are a narrow desktop window, not a phone design.
- Goal: see, install, open, update, remove and reload applications in one place, and configure an application's agents with the full model settings.
- Observable success: every Settings → Applications state has a home on the Applications page; Settings → Applications is gone; the app page shows the shared runtime/model/settings fields.
- In-scope surfaces and journeys: UIS-001..UIS-009 below.
- Non-goals (settled, not redesigned):
  - a phone page;
  - application packages with their own version field (DEC-009);
  - install date or application id in Info;
  - "Show application runs" stays in Server Settings;
  - full mode and the strip running mark are unchanged.

## Related Requirements And Acceptance Criteria

| Behavior / Requirement / AC ID | UI/UX Obligation | Covered Journey / Surface / State |
| --- | --- | --- |
| REQ-001 | One page shows installed applications and, for the owner, the list's applications not yet installed; the list is fetched when the owner opens the page; installed applications show at once | UXJ-001, UIS-001, VIS-001, VIS-002, VIS-008 |
| REQ-002 | Install / Installing… / Installed; Update; needs a newer AutoByteus; failure with the node's reason; no longer in the list; list unreachable / not verified with Try again; list empty | UXJ-001, UXJ-002, VIS-003..VIS-009 |
| REQ-003 | Install from a .tar.gz file (with the warning, and Replace when it is already installed from a file) or a developer folder (with Browse… where available); Reload | UXJ-003, UXJ-004, VIS-019..VIS-023, VIS-018 |
| REQ-004 | Remove always asks; the data is kept, saved secrets are removed, the folder is unchanged; built-in apps cannot be removed; a multi-app folder is reloaded and removed as a whole | UXJ-005, VIS-013, VIS-015..VIS-017 |
| REQ-005, REQ-008 | A window without the owner credential opens installed applications only, sees the node's name and a way to connect, and sends no owner-only request | UXJ-006, VIS-010 |
| REQ-006, REQ-007 | The Applications switch and Settings → Applications are removed; "Show application runs" stays in Server Settings; the Applications entry needs no capability | UXJ-007, VIS-026, VIS-027 |
| REQ-009 | A new node with nothing installed | VIS-008 |
| DEC-009, DEC-010 | Info: Version (list installs only, with "x available") and Publisher (from the signed list); no version or publisher for file, folder or built-in installs; installed cards show the version only, Available cards show "version · by publisher" | UXJ-008, VIS-012, VIS-014 |
| REQ-010 / AC-013 (UC-014) | The Configure panel uses the run settings card (Model menu with runtime and model together, Thinking and option rows, member rows with Reset) for the app's agent, the team and each member; the team Model is never locked | UXJ-009, VIS-028..VIS-031 |
| REQ-013 / AC-015 | Every row (Model, Thinking and option rows, Folder, members) shows for every app; `supportedLaunchConfig` hides nothing; no Tool approval row | VIS-028..VIS-031 |
| REQ-014 / AC-016 | Every agent or team an app lists is its own and always used: no on/off switch, no chooser, no other agent or team in its place, one kind per entry | VIS-028, VIS-031 |
| REQ-015 / AC-017 | After the app's own team changes, saved member settings follow the members: kept members keep theirs; a gone member, or one that is now a different agent, loses them; a new member follows the team; no warning or repair step | "Team changed" state (text only) |
| REQ-011 / AC-014 | Agent/team line: the name only, always (no tag, chooser or switch) | VIS-028, VIS-031 |
| REQ-012 (recorded from this result) | No "Agents" title, no "Agent"/"Team" label. Its slot-name heading is superseded by REQ-016 | VIS-028, VIS-031 |
| REQ-016 / AC-018 | Each agent or team once, by its own name with initials, as its entry's heading; no job-name heading and no separate name box; readiness notices name it by its own name | VIS-028..VIS-032 |

## Visual Language

- Existing product language to preserve: the baseline Applications page cards (white, `rounded-xl`, `border-slate-200`, `shadow-sm`, initials tile `h-14 w-14 rounded-xl bg-slate-100`), the page title (`text-3xl`-style "Applications"), slate text scale, blue-600 primary buttons, and white bordered secondary buttons (Refresh). The Remove dialog keeps the Settings → Applications dialog. The app page keeps its cards ("Settings", "Links", "Agent activity").
- Layout structure and visual hierarchy:
  - **Header:** title on the left; on the right "Install from file or folder" (owner only) and Refresh.
  - **Non-owner note:** a white bordered box with a lock icon, under the header.
  - **Sections:** "Installed", then "Available", each with an `text-base font-semibold` heading. The Installed heading shows only when Available also shows.
  - **Grid:** 3 columns at 1440 px, 2 at about 700 px, 1 at 390 px.
- Card:
  - Name (`text-lg font-semibold`), then a grey meta line (`text-xs text-slate-500 tabular-nums`):
    - an installed list app: its version;
    - "From a folder" / "From a file";
    - an Available card: "version · by publisher".
  - Description, clamped to 3 lines.
  - Optional message line (`text-sm text-slate-500`) or red failure box.
  - Footer: `mt-5 border-t border-slate-100 pt-4`, `min-h-[3.1875rem]` so the footers of a row line up. Left: busy label, ✓ mark, or the Update button. Right: Open / Stop + Enter / Install / text.
  - ⋯ button absolute at the card's top-right (`right-3 top-3`, `h-8 w-8`, `text-slate-400`); the name row reserves `pr-7` when a ⋯ exists.
- Grid, dimensions, spacing: page container and grid gaps are unchanged from the baseline page. Dialogs are `max-w-[32rem]` (install), `max-w-md` (Info, Remove), with padding `px-6` and `pt-5`.
- Typography: the product's font and scale. Dialog titles are `text-lg font-semibold`. Info rows are `text-sm`; labels are `text-slate-500` and values `text-slate-900`.
- Color values and semantic roles:
  - Install / Open-after-install / Install in the dialog: blue-600 fill.
  - Update: white with a `border-blue-200` border and `text-blue-700 font-medium`; the version is in the same colour.
  - "x available" in Info: `text-blue-700 font-medium`.
  - ✓ marks: emerald-700 text with an emerald-500 icon.
  - Failures: red-50 / red-200 / red-800.
  - File warning: amber-50 / amber-200 / amber-900, with an amber-600 Install button.
  - Replace box: blue-50 / blue-200 / blue-900, with a blue-600 Replace button.
  - Unverified banner: red box. Unreachable banner: white box with a signal-slash icon.
  - Remove… in the menu: red-700 text with a red-400 icon.
- Surfaces, borders, radii, shadows:
  - Cards: `rounded-xl` with `shadow-sm`, and `hover:shadow-md` when clickable.
  - Menu: `rounded-lg border shadow-lg w-60`, fixed and teleported.
  - Install / Info dialogs: `rounded-2xl shadow-xl` on `bg-slate-900/40`.
  - Remove dialog: unchanged.
- Controls, icons: heroicons (`ellipsis-horizontal`, `information-circle`, `arrow-path`, `trash`, `arrow-up-tray`, `x-mark`, `lock-closed`, `signal-slash`, `check-circle-20-solid`, `exclamation-circle/-triangle`). Spinners use the product's ring spinner.
- States: hover as in the baseline cards and buttons; `focus-visible:ring-2 ring-blue-500` on every new control. While an action runs, the card's overlay is disabled and Open turns `text-slate-400`.

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Applications page | Installed + Available + toolbar install | owner / non-owner; loading; error; empty; new node | `pages/applications/index.vue`, `stores/applicationsPageStore.ts` |
| Installed card | One installed application | idle, running, busy (installing/updating/removing/reloading/working), marked (installed/replaced/reloaded), failed, update available, update needs newer, no longer listed, non-owner | `components/applications/ApplicationCard.vue` |
| Available card | One list application not installed | Install, Installing… / Working…, failed, needs a newer AutoByteus, list cannot install (button disabled) | `components/applications/ApplicationAvailableCard.vue` |
| Card ⋯ menu | Info / Reload / Remove… | multi-app folder note; items by install kind | `components/applications/ApplicationCardMenu.vue` |
| Info dialog | Version + Publisher of a list install | with and without "x available" | `components/applications/ApplicationInfoDialog.vue` |
| Install dialog | Install from file or folder | default, file warning, Replace, working, file error, folder error, Browse… present/absent | `components/applications/ApplicationInstallDialog.vue` |
| Remove dialog | Confirm Remove | list/file app, folder app, multi-app folder | `components/applications/ApplicationRemoveDialog.vue` |
| Server Settings "Applications" card | "Show application runs" only | on/off | `components/settings/ApplicationRunsCard.vue` |
| App Configure panel | The agent's/team's own name (initials + name) as each entry's heading; run settings card + Folder row + member rows | agent, team, members; the app's own value (inherited) / changed (Reset); model with and without Thinking; member Customized; Save/Cancel; Saved. | `components/applications/ApplicationLaunchSetupPanel.vue`, `components/applications/setup/*` (`ApplicationFolderRow.vue`, `utils/application/applicationRunSettings.ts`), shared `components/run-settings/RunSettingsCard.vue`, `RunMembersSection.vue`, `RunMemberRow.vue` |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-001 | Owner | Applications page, list verified | Install a list application and open it | Card in Installed with ✓ Installed and a filled Open; Open goes to the app page | REQ-001, REQ-002 |
| UXJ-002 | Owner | An installed list app with a newer version | Update | Card shows the new version; ✓ Installed mark; or a failure with "Version x is still installed." | REQ-002 |
| UXJ-003 | Owner | Applications page | Install a .tar.gz someone sent | New card marked ✓ Installed, or ✓ Replaced after confirming Replace | REQ-003 |
| UXJ-004 | Owner (developer) | Applications page | Install a built folder; later Reload | Card "From a folder", ✓ Installed; after Reload, ✓ Reloaded | REQ-003 |
| UXJ-005 | Owner | An installed removable app | Remove | Confirmation; Removing…; card gone (a list app returns to Available) | REQ-004 |
| UXJ-006 | Non-owner window | Window on a node it does not control | Use installed apps | Note with the node's name and the Nodes link; Open works | REQ-005, REQ-008 |
| UXJ-007 | Anyone | Settings | Find application settings | No Applications section; "Show application runs" in Server Settings → Basics | REQ-006, REQ-007 |
| UXJ-008 | Owner | An installed list app | See its version and publisher | Info dialog | DEC-009, DEC-010 |
| UXJ-009 | Owner | An app's page | Choose model (with its runtime) and model settings for the app's agent, team and members, like a normal run | Save / Cancel appear; "Saved." | REQ-010..REQ-015 |

## Journey Details

- **UXJ-001 Install from the list.**
  1. The page opens. Installed cards show at once and the list loads (Available shows "Loading…").
  2. Install is clicked: the button becomes "Installing…" with a spinner. Other Install buttons stay usable.
  3. On success, the card leaves Available and appears in Installed with "✓ Installed" on the left and a filled blue Open button on the right.
  4. Open (the button or the card) goes to `/applications/<id>`.
  - Failure: the Available card shows a red box with the node's reason, and Install is offered again (VIS-005).
  - Another window installing: the card shows "Working…" and no button (VIS-002).
- **UXJ-002 Update.**
  1. "Update 1.3.0" is clicked: the footer shows "Updating…" and the card's Open is greyed.
  2. On success, the version line shows the new version, "✓ Installed" shows, and the Update button is gone.
  - Failure: a red box with the reason and "Version 1.2.0 is still installed." The Update button is offered again (VIS-005).
  - Needs a newer AutoByteus: no button; the line "Version 1.3.0 needs a newer AutoByteus." (VIS-002).
- **UXJ-003 From a file.**
  1. Toolbar → dialog → "Choose a .tar.gz file…" → the system file picker.
  2. The amber warning appears: "Not checked by AutoByteus / <file> is not from the list. Install it only if you trust who sent it." with Cancel / Install.
  3. Install → "Installing…".
  4. On success the dialog closes and the new card is marked "✓ Installed" with a filled Open button (VIS-023).
  - Already installed from a file: the box becomes "Replace <name>? <name> is already installed from a file. Its data and settings are kept." with Cancel / Replace. Success marks the card "✓ Replaced".
  - Refusal: a red line with the node's reason under the file part. The dialog stays open and the file choice resets.
- **UXJ-004 From a folder.**
  1. Type a path, or Browse… (only where the desktop folder picker exists).
  2. Install → "Installing…".
  3. On success the dialog closes and the card reads "From a folder" with "✓ Installed".
  - Refusal: a red line under the folder row, and the path is kept (VIS-022).
  - Reload: ⋯ → Reload → "Reloading…" → "✓ Reloaded" for 4 s (VIS-018). A failure shows the red box.
- **UXJ-005 Remove.**
  1. ⋯ → Remove… → the dialog "Remove <name>?" with "<name> and its saved secrets leave this node. Its data is kept." For a folder app it adds "Your folder is not changed."
  2. Remove → "Removing…" → the card is gone. A list app reappears under Available.
  - A multi-app folder: "Remove <folder>? A and B and their saved secrets leave this node. Their data is kept. Your folder is not changed." (VIS-016).
  - Built-in apps have no Remove.
- **UXJ-006 Non-owner.** The note reads "This AutoByteus does not control <node> yet." followed by the blue link "Connect it in Nodes to install, update or remove applications." (to Nodes). The cards show Open, or Running with Stop/Enter. There is no toolbar install, Update, ⋯ or Available section, and no Installed heading.
- **UXJ-007 Settings.** The Settings navigation has no Applications entry, and `?section=applications` opens the default section (API Keys). Server Settings → Basics has an "Applications" card with only the "Show application runs" switch.
- **UXJ-008 Info.** ⋯ → Info opens a dialog: initials, name, ✕; then the rows "Version 1.2.0 · 1.3.0 available" and "Publisher <publisher>". It closes with ✕, Esc or a click outside.
- **UXJ-009 Configure.**
  - Each entry is headed by the agent's or team's own name: a 28 px initials circle (slate-100, 11 px semibold) and the name (16 px semibold, slate-900), truncated on one line. No job-name heading, no separate name box, no tag, chooser or switch. Two entries are separated by a slate-100 rule and 20 px.
  - Readiness notices name the agent or team by its own name (e.g. "Choose a model for Documentation Writer first.").
  - The run settings card's rows, labels in a 6 rem column (13 px), as in New chat / Org launch:
    - **Model**: the run settings Model menu (search; Runtimes → models) showing "<model> <runtime>". Choosing a model also chooses its runtime. The app's own model is the inherited value; a different one shows **Reset** at the row's end. Choosing the app's own model again is the same as Reset.
    - **Thinking**: the chat Thinking control for a model with thinking ("Off", "Low", "Medium", "High"); "Not available for this model" otherwise. The model's other settings (if any) are rows under it, each with its own Reset when changed.
    - **Folder**: Default folder / Custom folder (unchanged control) in the same row shape, at most 42 rem wide; on a phone the label sits above it.
  - A team: the same rows for the team, then **Members** (the run settings member rows): avatar, name, the summary "<model> · <runtime>" (plus settings that are on). A row opens to its own Model and Thinking rows. A member with its own value shows "Customized ·", a Reset icon on the row, Reset on the changed field, and "Reset all" beside Members. Members follow the team when it changes.
  - The team's Model is never locked. When the app's members have different own models and the team sets none, the team Model menu reads "Each member's own".
  - No Tool approval row (an app profile has no such field).
  - Any change shows Save / Cancel. The header's Enter then says "Save or cancel your changes first." After Save: "Saved." and "Reset to defaults".
  - After the app's own team changed (an update with other members): kept members keep their own settings; a gone member, or one that is now a different agent, loses them; a new member follows the team. The panel shows the current members with no warning or repair step (REQ-015).

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Applications page (owner) | Primary navigation → Applications (`/applications`) | See, open, install, update | Header with toolbar; Installed grid; Available section | VIS-001, VIS-002, VIS-024 |
| UIS-002 | Applications page (non-owner) | Same, in a window without the owner credential | Open installed apps | Header with Refresh only; note; grid | VIS-010 |
| UIS-003 | Card ⋯ menu | ⋯ on an installed card | Info / Reload / Remove… | Optional folder note; items; separator before Remove… | VIS-012, VIS-013 |
| UIS-004 | Info dialog | ⋯ → Info | Version and Publisher | Header (initials, name, ✕); two rows | VIS-014 |
| UIS-005 | Install dialog | "Install from file or folder" | Install a file or a folder | Title, lead, ✕; From a file; From a folder · For developers; tip | VIS-019..VIS-022, VIS-025 |
| UIS-006 | Remove dialog | ⋯ → Remove… | Confirm | Title, text, Cancel / Remove | VIS-015, VIS-016 |
| UIS-007 | Settings | Settings | — | No Applications entry | VIS-026 |
| UIS-008 | Server Settings → Basics | Settings → Server Settings | "Show application runs" | "Applications" card with one switch | VIS-027 |
| UIS-009 | App page, Configure | Card / Open → `/applications/<id>` | Configure the app's agents | Header card; slot card(s); Settings; Links | VIS-028..VIS-031 |

## Interaction And State Transitions

| Transition ID | Surface / From State | User Action Or System Trigger | Immediate Feedback | Resulting State | Relevant Data Or Side Effect | Next Available Actions |
| --- | --- | --- | --- | --- | --- | --- |
| TR-001 | UIS-001 Available card | Install | "Installing…" spinner | Card in Installed, "✓ Installed", filled Open | listing install; catalog and packages re-read | Open, ⋯ |
| TR-002 | Available card | Install fails | Red box with the node's reason | Card stays in Available | — | Install again |
| TR-003 | Installed card | "Update x" | "Updating…"; Open greyed | New version; "✓ Installed" | listing update; catalog and packages re-read | Open, ⋯ |
| TR-004 | Installed card | Update fails | Red box + "Version x is still installed." | Old version kept | — | Update again |
| TR-005 | UIS-005 | Choose file | Amber warning | Waiting for Install / Cancel | — | Install, Cancel |
| TR-006 | UIS-005 warning | Install; node says already installed | Blue Replace box | Waiting | — | Replace, Cancel |
| TR-007 | UIS-005 | Install / Replace succeeds | Dialog closes | New card "✓ Installed" / "✓ Replaced" + filled Open | packages and catalog re-read | Open |
| TR-008 | UIS-005 folder | Install fails | Red line with the reason | Dialog open, path kept | — | Edit, Install |
| TR-009 | UIS-003 | Reload | "Reloading…" | "✓ Reloaded" (clears after 4 s) | package reload | — |
| TR-010 | UIS-003 → UIS-006 | Remove… → Remove | "Removing…" | Card removed; a list app returns to Available | remove; data kept | — |
| TR-011 | UIS-001 | Another window installs/updates | "Working…" on the card | Result appears on re-read | listing busy flag | — |
| TR-012 | UIS-001 Available | List unreachable / not verified → Try again | Banner; "Loading…" on retry | Banner or cards | listing re-read | Try again |
| TR-013 | UIS-009 | Change runtime | Model resets to empty; settings cleared | Save / Cancel shown | draft only | Model, Save, Cancel |
| TR-014 | UIS-009 | Change model | Settings of the new model appear (cleared values) | Save / Cancel shown | draft only | Thinking, Advanced, Save |
| TR-015 | UIS-009 | Toggle Thinking / change Effort | Control updates; Advanced opens when Thinking is turned on | Save / Cancel shown | llmConfig in the draft, also over the app's own model (no model pinned) | Save, Cancel |

## State Behavior

| Surface / State | Trigger | Required Presentation And Copy | Available Actions | Recovery Or Exit | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 default | Owner opens the page | Installed + Available | Open, Update, ⋯, Install | — | VIS-001 |
| Installed variants | Seed `more` | Update needs newer: "Version 1.3.0 needs a newer AutoByteus."; not listed: "No longer in the list. It stays installed until you remove it." (only on a verified list); built-in: no ⋯; file / folder lines; multi-app folder; another window: "Working…" | per card | — | VIS-002 |
| Installing | Install clicked | "Installing…" with spinner | — | — | VIS-003 |
| Installed mark | Install done | "✓ Installed" + filled "Open" | Open | — | VIS-004 |
| Failures | Seed `failures` | Red box with the node's reason; update: "+ Version 1.2.0 is still installed." | Install / Update again | — | VIS-005 |
| List unreachable | Listing UNREACHABLE | White banner: "Cannot reach the list of applications. Installed applications keep working." + "Try again" | Try again | Re-read | VIS-006 |
| List not verified | Listing UNVERIFIED | Red banner: "The list of applications could not be verified, so nothing can be installed or updated. Installed applications keep working." + "Try again" | Try again | Re-read | VIS-007 |
| New node | Nothing installed | "Available" only (no Installed heading or empty card when Available shows) | Install | — | VIS-008 |
| List empty | Verified, no entries | "No applications to offer yet." | — | — | VIS-009 |
| Nothing installed, Available hidden | Non-owner with nothing installed | Empty card "No applications are installed yet." | — | — | (text only) |
| All installed | Every installable list entry installed | "All applications are installed." in Available | — | — | (text only; the fixture always keeps one app that needs a newer AutoByteus) |
| Non-owner | Window without the owner credential | Note + installed cards only | Open, Stop/Enter, Connect link | Nodes | VIS-010 |
| Running | App running | "Running" mark; Stop + Enter | Stop, Enter | — | VIS-011 |
| Loading / error | Catalog read | Unchanged from the baseline page | Refresh | — | (baseline) |
| Members' own models differ | The app's team members use different own models and the team sets none | Team Model menu reads "Each member's own" (gray, not amber); each member row shows its own model | Model menu | Choosing a team model sets it for every member that has none of its own | (text only; no fixture) |
| Team changed | The app's own team has other members than when the settings were saved (REQ-015) | Members list = the team's current members; a kept member (same agent) still shows "Customized ·" with its own settings; a new or changed member shows the team's model; no warning, no repair button | — | — | (text only) |

## Content, Labels, Validation, And Feedback

- Product voice: short, plain, no developer words; a tip only where a step is otherwise hard to understand (founder rounds 1–3).
- Exact labels (en; zh-CN in `localization/messages/zh-CN/applicationsPage.ts`):
  - Header and sections:
    - Toolbar: "Install from file or folder", "Refresh".
    - Sections: "Installed", "Available".
    - Loading: "Loading…".
    - Non-owner: "This AutoByteus does not control {{node}} yet." + link "Connect it in Nodes to install, update or remove applications."
    - Empty / all installed: "No applications are installed yet.", "All applications are installed.", "No applications to offer yet."
  - Cards:
    - Meta lines: "{{version}}" (installed list app); "From a folder"; "From a file"; "{{version}} · by {{publisher}}" (Available).
    - Buttons: "Install", "Update {{version}}" (`title`/`aria-label` "Update to {{version}}"), "Open".
    - Needs a newer AutoByteus: "Needs a newer AutoByteus" (tooltip "Update AutoByteus to install {{name}}."); "Version {{version}} needs a newer AutoByteus."
    - Not listed: "No longer in the list. It stays installed until you remove it."
    - Failures: "Version {{version}} is still installed." / "The installed version still works."
    - Busy: "Installing…", "Updating…", "Removing…", "Reloading…", "Working…".
    - Marks: "Installed", "Replaced", "Reloaded".
  - ⋯ menu: "Actions for {{name}}" (aria); "Info", "Reload", "Remove…"; folder note "{{names}} come from one folder. These act on all of them."
  - Info: "Version", "{{version}} available", "Publisher", "Close".
  - Remove: "Remove {{name}}?"; "{{name}} and its saved secrets leave this node. Its data is kept."; "Your folder is not changed."; many: "{{names}} and their saved secrets leave this node. Their data is kept. Your folder is not changed."; "Cancel", "Remove".
  - Install dialog:
    - Title and lead: "Install from file or folder" / "For applications that are not in the list."
    - File part: "From a file", "Choose a .tar.gz file…"; warning "Not checked by AutoByteus" / "{{fileName}} is not from the list. Install it only if you trust who sent it."; "Install".
    - Replace: "Replace {{name}}?" / "{{name}} is already installed from a file. Its data and settings are kept." / "Replace".
    - Folder part: "From a folder" + "For developers"; placeholder "/path/to/application"; "Browse…", "Install".
    - Tip: "The folder is used where it is. After you rebuild it, choose Reload in the application's ⋯ menu."
    - Working: "Installing…".
  - App page:
    - Entry heading: the agent's or team's own name (no job name).
    - Agent/team line: the name only (no tags).
    - Rows: "Model", "Thinking", "Folder" (en; the run settings card's own keys `runSettings.row.*`); "Not available for this model"; "Reset".
    - Members: "Members", "Customized", "Reset all" (`runSettings.members.*`); "Each member's own" (team Model menu when members differ).
    - Folder: "Default folder", "Custom folder" (unchanged).
- Errors and recovery: the node's reason is shown verbatim (`lang="en"`) in red boxes/lines.

### Form And Input Validation

| Field / Control | Input Type | Required | Validation Rule | Validation Trigger | Exact Message |
| --- | --- | --- | --- | --- | --- |
| Folder path | text | yes to install | Install is disabled while the trimmed path is empty | input | — (button disabled) |
| Folder path | text | — | The node checks the folder | Install | the node's reason (e.g. "No application package was found in <path>.") |
| File | file (.gz/.tgz) | — | The node checks the file | Install | the node's reason |
| Model settings | per schema | per schema | The shared fields' validation | edit | the shared fields' messages |

## Responsive And Platform Behavior

| Viewport Or Context | Range Or Condition | Layout And Navigation Changes | Interaction Changes |
| --- | --- | --- | --- |
| Desktop window | ≥ 1024 px | 3-column grid | — |
| Medium window | about 700 px | 2-column grid | — |
| Narrow desktop window | 390 px | 1 column; header buttons wrap under the title; folder row wraps (path full width, then Browse… and Install); member names above their fields | — |
| Phone (mobile app) | — | No Applications page (unchanged) | — |

## Accessibility And Keyboard Behavior

- Target: the existing product.
- Focus:
  - Dialogs focus their panel on open and return focus to the opener on close.
  - The ⋯ menu focuses its first item and returns focus to ⋯ on Esc.
- Keyboard:
  - ⋯ menu: ↑/↓ move between items, Esc closes, Tab closes. Outside click or scroll closes it.
  - Dialogs: Esc closes (not while installing). In the folder form, Enter submits.
- Roles and names:
  - The menu is `role="menu"` with `menuitem`s.
  - Dialogs are `role="dialog"`, and the Remove dialog `role="alertdialog"`. The file warning and Replace box are `role="alertdialog"` parts.
  - Busy and mark lines are `role="status"` (`aria-live="polite"`); failures are `role="alert"`.
  - The Update button carries the label "Update to x".
  - On the app page, the hidden "Agent"/"Team" label is kept for screen readers (`sr-only`), and the slot section keeps the label "Agents".
- Contrast: body slate-600/900 on white; meta slate-500; nothing lighter than slate-400 except icons.

## Motion And Transitions

- Card hover shadow and colour transitions as in the baseline (`duration-200`). Spinners respect `motion-reduce`. No new motion.

## Data, Contract, And Mock Boundaries

| Boundary / Data | UI Dependency | UI Reference Behavior | Production Behavior Required Or Still Unknown |
| --- | --- | --- | --- |
| Application catalog | Installed cards (name, description, icon, packageId) | Prototype world `prototype/applications/applicationsSettingsWorld.mjs`; every icon falls back to initials | Existing catalog query; re-read after install, update, replace and reload |
| Signed listing | Available cards, version, publisher, update, needs newer, busy, status | Seeds `autobyteus.prototype.applicationsSettings` | Existing listing queries/mutations (owner-only) |
| Packages | Source kind, folder path, file name, removable, apps per package | Prototype world | Existing packages query (owner-only) |
| Owner credential | Owner vs non-owner | nodeAccess `needs_connecting` for a non-embedded window; listing/packages `notOwner` as a fallback | **A window without the owner credential sends no owner-only request** (no listing read, no packages read); it shows the note and the installed cards only (REQ-005, REQ-008) |
| File install | Warning, Replace, errors | Simulated with `APPLICATION_ALREADY_INSTALLED` | Existing file-install client |
| Folder picker | Browse… | `canUseLocalFolderPicker` + `pickFolderPath` | Existing desktop picker |
| Model settings on the app page | Model, Thinking, members | Fixture model `mock/reasoning-prototype` (Thinking Off/Low/Medium/High); `mock/gpt-prototype` (no thinking) | The run settings card edits the profile's own fields (`runtimeKind`, `llmModelIdentifier`, `llmConfig`); blank = the app's own value (inherited). An llmConfig without llmModelIdentifier keeps the inherited model (server `application-launch-override-overlay.ts`). Mapping in `utils/application/applicationRunSettings.ts` (a design helper, not production) |
| Save of a slot | "Saved.", "Reset to defaults" | Prototype world keeps the saved choice in memory until reload | Existing `PUT/DELETE /applications/:id/execution-resource-configurations/:slot`; effective values are not re-resolved in the mock |
| Another window's action | "Working…" | Listing item `busy` | Listing busy flag |

## Final Visual Reference Inventory

All files are in `visual-references/`. Desktop is 1440 × 900 unless noted (tall captures show the full page height). Domain values (application names, publishers "Sample Studio"/"Example Labs", versions, descriptions, paths, file names, node name "linux-box", model ids, reasons) are illustrative fixture content.

| Visual ID | Journey / Surface / State | Viewport | Image Path | Requirements-Defining Visible Details | Explicitly Illustrative Fixture Content Or Permitted Variation |
| --- | --- | --- | --- | --- | --- |
| VIS-001 | UIS-001 default | 1440 | visual-references/VIS-001-applications-default.png | Header buttons; Installed/Available headings; version line; "Update 1.3.0"; Install; needs-newer footer; ⋯ positions | Names, versions, descriptions |
| VIS-002 | UIS-001 installed variants (`more`) | 1440 full | visual-references/VIS-002-applications-installed-variants.png | Update needs newer line; not-listed line; built-in without ⋯; From a file / From a folder; aligned footers | Fixture apps |
| VIS-003 | TR-001 installing | 1440 | visual-references/VIS-003-installing.png | "Installing…" spinner in the Available footer | — |
| VIS-004 | TR-001 done | 1440 | visual-references/VIS-004-installed-mark.png | Card moved to Installed; "✓ Installed"; filled Open | — |
| VIS-005 | TR-002/TR-004 failures | 1440 | visual-references/VIS-005-failures.png | Red boxes; "Version 1.2.0 is still installed." | Reason text |
| VIS-006 | List unreachable | 1440 | visual-references/VIS-006-list-unreachable.png | Banner inside Available; Try again; installed cards shown | — |
| VIS-007 | List not verified | 1440 | visual-references/VIS-007-list-unverified.png | Red banner; Try again | — |
| VIS-008 | New node | 1440 | visual-references/VIS-008-new-node.png | Only Available | — |
| VIS-009 | List empty | 1440 | visual-references/VIS-009-list-empty.png | "No applications to offer yet." | — |
| VIS-010 | UIS-002 non-owner | 1440 | visual-references/VIS-010-not-owner.png | Note with lock and node name; link; no toolbar install, Update, ⋯ or Available | Node name |
| VIS-011 | Running | 1440 | visual-references/VIS-011-running.png | Running mark; Stop + Enter beside Update | — |
| VIS-012 | UIS-003 list app | 1440 | visual-references/VIS-012-menu-list-app.png | Info; separator; Remove… red | — |
| VIS-013 | UIS-003 multi-app folder | 1440 | visual-references/VIS-013-menu-multi-app-folder.png | Folder note; Reload; Remove…; no Info | — |
| VIS-014 | UIS-004 Info | 1440 | visual-references/VIS-014-info.png | Version with "1.3.0 available" in blue; Publisher | Values |
| VIS-015 | UIS-006 list app | 1440 | visual-references/VIS-015-remove-list-app.png | Text; Cancel/Remove | — |
| VIS-016 | UIS-006 multi-app folder | 1440 | visual-references/VIS-016-remove-multi-app-folder.png | Folder title; every app named; folder kept | — |
| VIS-017 | TR-010 removing | 1440 | visual-references/VIS-017-removing.png | "Removing…"; Open greyed | — |
| VIS-018 | TR-009 reloaded | 1440 | visual-references/VIS-018-reloaded.png | "✓ Reloaded" | — |
| VIS-019 | UIS-005 default | 1440 | visual-references/VIS-019-install-dialog.png | Title, lead, dashed file button, folder row, tip | — |
| VIS-020 | TR-005 file warning | 1440 | visual-references/VIS-020-install-file-warning.png | Amber box; Cancel / Install | File name |
| VIS-021 | TR-006 Replace | 1440 | visual-references/VIS-021-install-file-replace.png | Blue box; "Its data and settings are kept." | — |
| VIS-022 | TR-008 folder error | 1440 | visual-references/VIS-022-install-folder-error.png | Red line under the folder row; path kept | Path, reason |
| VIS-023 | TR-007 installed from a file | 1440 | visual-references/VIS-023-installed-from-file.png | New card "From a file", "✓ Installed", filled Open | — |
| VIS-024 | UIS-001 narrow | 390 full | visual-references/VIS-024-applications-narrow-390.png | One column; header buttons wrap | — |
| VIS-025 | UIS-005 narrow | 390 | visual-references/VIS-025-install-dialog-narrow-390.png | Folder row wraps | — |
| VIS-026 | UIS-007 | 1440 | visual-references/VIS-026-settings-without-applications.png | No Applications in the Settings navigation | — |
| VIS-027 | UIS-008 | 1440 | visual-references/VIS-027-server-settings-application-runs.png | "Applications" card with only "Show application runs" | — |
| VIS-028 | UIS-009 the app's own values | 1440 full | visual-references/VIS-028-app-page-configure.png | Entries headed by "Documentation Writer" and "Product Review Team" (initials + name); Model / Thinking / Folder rows; Members rows; no Reset | Model ids |
| VIS-029 | UIS-009 changed values | 1440 full | visual-references/VIS-029-app-page-model-settings.png | Agent: own model with Reset, Thinking High; a member opened with its own model (Customized, Reset, Reset all); Save/Cancel; Enter's note | Model ids |
| VIS-030 | UIS-009 narrow | 390 full | visual-references/VIS-030-app-page-narrow-390.png | Rows keep their label column; Folder label above its control; an opened member without the avatar indent | The model name in an opened member truncates (space) |
| VIS-031 | UIS-009 single slot | 1440 full | visual-references/VIS-031-app-page-single-slot.png | One entry headed "Documentation Writer"; the same rows | — |
| VIS-032 | UIS-009 saved | 1440 full | visual-references/VIS-032-app-page-saved.png | After Save: the agent's own model with Reset and Thinking High kept; "Saved." and "Reset to defaults" | Model ids |

## Linked UI Reference Evidence

- Runnable UI reference: design repository `personal` (after integration). Start: `corepack pnpm dev --port 4774` in the design repository root, then open `/applications`.
- Ticket record: `product-ticket.md` (this folder).
- Run instructions: `ui-reference-runbook.md` and `prototype-scenarios.md` (section "Starting states of applications-page-774").
  - Seeds: `localStorage['autobyteus.prototype.applicationsSettings']` = '' | new_node | more | empty | unreachable | unverified | read_fails | failures | not_owner.
  - not_owner also needs `autobyteus.prototype.context=electron_external`, `autobyteus.prototype.scenario=nodes_user` and `autobyteus.prototype.windowEntry=remote-linux-box`.
  - Running: `autobyteus.prototype.runningApps`.
  - The model with settings: `mock/reasoning-prototype`.
- Supporting artifacts: `review-round-1/` … `review-round-10/` (interim review screens, not normative).
- Mocked boundaries and limitations: see Data, Contract, And Mock Boundaries. The "all installed", "members' own models differ" and "team changed" states have no visual reference (text only above).

## Implementation Fidelity Boundary

- Must preserve:
  - every label, state, order and visibility rule above;
  - the footer alignment of a row;
  - Info only for list installs;
  - no owner-only request from a non-owner window;
  - the run settings card and member rows themselves (`RunSettingsCard`, `RunMembersSection`, `RunMemberRow`), not a copy, on the app page;
  - their three small additions: the Model menu's text when no single model is set (`emptyModelLabel`); a member summary without tool approval when the member has no such row; on a phone (< 640 px) an opened member's rows without the avatar indent.
- UI reference mechanisms that do not prescribe production:
  - the `applicationsPage` Pinia store;
  - the prototype world and seeds;
  - the 4 s "Reloaded" timer value (keep a short-lived mark);
  - `utils/application/applicationRunSettings.ts` (any equivalent mapping between the card's changes and the profile's fields);
  - the mock's in-memory slot Save.
- May vary: fixture content; icons supplied by applications (initials are only the fallback).
- Design-system constraints: Tailwind tokens and heroicons as in the product.

## Out Of Scope

- A version field in application packages; a version for file, folder or built-in installs (DEC-009).
- Install date and application id in Info.
- A phone Applications page.
- The case where an app update changes the app's own model while saved settings remain: the Solution Designer settles it in the build design.

## Open Decisions And Risks

- None for the UI. REQ-015 (saved member settings follow a changed team) is the node's behavior; the panel only shows its result.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed to define the approved experience has an applicable final visual reference: `Yes` (two text-only states named above)
- Every section covers the affected scope or is marked `Unchanged — follows baseline` or `N/A`: `Yes`
- Recorded visual, content, responsive, accessibility, and motion values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals are production-quality and contain no unintended placeholders, generic starter styling, clipping, overlap, or visual drift: `Yes` (the shared Effort select's narrow width at 390 px is the shared component's existing behavior)
- Every visible detail is requirements-defining unless an explicit illustrative or permitted-variation entry says otherwise: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Design repository artifact and visual-reference paths agree with this specification: `Yes`
