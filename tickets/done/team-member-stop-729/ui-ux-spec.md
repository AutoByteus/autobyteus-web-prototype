# UI/UX Specification: team-member-stop-729

## Status And User Confirmation

- Status: `Approved` (rounds 1 to 4). Round 4 replaces the parts of rounds 1 and 2 that let a running Team be edited
- Request / ticket: `team-member-stop-729` (package `team-member-stop-729`, autobyteus-729)
- Related requirements revision ID: `requirements-doc.md` SR-010 (`/Users/normy/autobyteus_org/autobyteus-worktrees/team-member-stop-729/tickets/in-progress/team-member-stop-729/`)
- Related IDs: REQ-002, REQ-006, REQ-007, REQ-009, REQ-010, REQ-011, REQ-012, REQ-013, REQ-014, REQ-015, REQ-016; AC-008..AC-014, AC-016..AC-020, AC-022..AC-024; DEC-006, DEC-008, DEC-010, DEC-017
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL (round 1, closed at finalization): http://192.168.2.158:3729/workspace and /mobile
- Explicit user-confirmation reference: the Solution Designer (run `solution_designer_da498f6a0fcf439e979dd983bf452bb4`) approved round 1 (design commit `cb0eeb0b`) in the founder's name on 2026-12-15, under the founder's rule that the Solution Designer approves UI design. He checked it against REQ-002, 006, 007, 009, 010, 011, 012, 013 and 014, and accepted design decisions 1–3 (thinking level in a setting, phone Save returns, DC-08 and DC-09).
- Round 2 (2026-12-16): the Solution Designer's UI review for the founder (`ui-review-sd-round-2.md`, UIR-01..UIR-05) asked for the changes recorded as DC-10..DC-13; this revision applies them. The Solution Designer approved round 2 (commit `184c5aab`) on 2026-12-16, with the founder's direction: all five hold, the blue "Running" for a working member and the note on Fast are accepted.
- Round 3 (2026-12-21): the founder asked for the old desktop left side back in this ticket's UI. The left side is again the app's own (one column, menu on top, Workspaces under it, the draggable slider between them), put back in commit `3c515ba2`. VIS-001..VIS-023 are retaken on it. No behaviour, text or Settings screen of this ticket changed (DC-01..DC-13). Approved with round 4 (below).
- Round 4 (2026-12-21): the founder's rule, "If you want to change the setting on the individual agent, you stop it first. If you want to change the team setting, you stop it first … if you don't stop it, it's grayed out." (DEC-017). It is recorded as DC-14 to DC-16. VIS-108 is withdrawn; VIS-024, VIS-025 and VIS-114 are new. Checked in the browser on 2026-12-21 for a started Team, a Team copy and one member, desktop and phone, in English and Chinese. The Solution Designer reviewed it (`ui-review-sd-round-4.md`): the rule holds on every screen, DC-15 and DC-16 are accepted.
- Round 4 correction (2026-12-21, UIR-06..UIR-08): the Team's badge uses the members' words and colours (DC-17), the phone's "Thinking" label is grey when locked (DC-18), and the spec says what happens when only members were changed and the Team starts again (DC-19). VIS-026 is new. In this spec, "the Team runs" means that the Team is up; its badge can then say "Running" or "Idle". The Solution Designer reviewed it at `57e0f103`: it passes.
- Wording (2026-12-21, the founder while looking at the preview): the confirming button says "Save" (保存), "because we're basically saving" (DC-20). VIS-009, 010, 016, 107 and 113 are retaken.
- **Approval of rounds 3 and 4:** The founder approved the screens on 2026-12-21, after the "Save" wording: "The rest of UI are okay", told by the Solution Designer (run `solution_designer_da498f6a0fcf439e979dd983bf452bb4`). This covers rounds 3 and 4 at `bdd06083`.
- Final check date: 2026-12-15; round 2 rechecked 2026-12-16; rounds 3 and 4 rechecked 2026-12-21 (headless Chrome through `/workspace` at 1440×900 and `/mobile` at 412×915, EN and zh-CN)

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo` (read only)
- Selected frontend application or product surface: `autobyteus-web`, run Settings: desktop Team/Agent Configuration panel, phone run Settings
- Pinned source commit or revision: `personal@f16a53a1cc`; the desktop left side is checked against `personal@37759a4616`
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`, branch `design/team-member-stop-729` from `personal@315a48e2` (round 3 from `personal@44d4652f`)
- UI reference revision or commit: the finalization commit on `personal` that contains this file (rounds 3 and 4 approved at `bdd06083`; the finalization adds only documents and the move of this folder)
- Ticket folder: `tickets/done/team-member-stop-729/`
- Baseline report path: `tickets/done/run-settings-baseline-refresh-820/` (run Settings, source `631ac539d6`) and `tickets/done/phone-run-screen-baseline-refresh-836/` (phone run screen, source `b8485fcf1b`). Between those pins and `f16a53a1cc`, the in-scope files differ only by accepted design changes, source refactors with no visible change, and application-owned read-only runs (out of scope). No refresh was needed.

## Problem And Design Rationale

- User problem and intent: in a running Team's Settings, the stop always stops the whole Team, and a Team-level change does not reach the members in a predictable way. People want to stop and change one member and keep the rest working, and to change every member from the Team view, seeing what that replaces.
- Key UX decisions and why:
  - **One rule: stop it to change it.** A member is stopped to change its settings, and so is a Team. While it runs, its settings are greyed out and one line says which stop opens them. Saving never stops anyone (DEC-017).
  - **The stop stays where it is today.** It is the small red stop after the status badge (desktop) or at the end of the subject row (phone). The open view decides what it stops. Nothing new to learn and no extra words.
  - **The status badge shows "Stopping…".** The header row keeps its height when the stop goes away, so the switch below does not jump.
  - **The members list previews the result.** Each member line that will change shows its new setting in blue-700. Approval and source stay grey. A per-row "will change" badge would add noise and say less.
  - **The confirmation opens only when a member would lose its own setting** (REQ-011). When thinking is on, a setting shows its thinking level, so two settings that differ only in thinking read differently (accepted, decision 1).
  - **Desktop uses the product's centred dialog** (the embedding switch dialog), with the primary button in the Save button's indigo. **The phone uses its bottom sheet**, the phone's pattern for choices.
  - **The phone gets the same "This agent | Team settings" switch**, as a two-part segmented control.
- Alternatives considered and rejected:
  - A stop in the Save bar or a menu: it would move a known control.
  - Changing a running Team, with the Save stopping its working members (rounds 1 and 2): two rules for the same thing, and a Save that interrupts work.
  - A confirmation on every Team save: it adds a step when nothing is lost.
  - A centred dialog on the phone: it breaks the phone's sheet pattern.
  - A separate Team stop button in the members list: two stops for one target.

## Scope And Experience Goal

- User or actor: a person using a running Team, or a Team copy an agent delegated, on the desktop app or the phone web app.
- Context: run Settings of a Team member: desktop Configuration panel (gear), phone ⋮ → Settings.
- Goal: stop and change one member, or stop the Team and change every member's runtime, model or thinking, without losing work by surprise.
- Observable success:
  - The stop's label names what it stops.
  - A member can be saved alone while the Team runs.
  - A Team change shows every member's result before Save.
  - A running member and a running Team are locked the same way, and say what to stop.
  - The confirmation names exactly who loses a setting.
- In-scope surfaces and journeys: UIS-001..UIS-005 and UXJ-001..UXJ-006 below.
- Non-goals:
  - Orgs and application Teams.
  - The composer's Stop button and the run list's Team stop (unchanged).
  - The panel title (see Implementation Fidelity Boundary).
  - Phone status words in the run bar and list (FU-729-06).
  - Translation of thinking level words (FU-729-07).

## Related Requirements And Acceptance Criteria

| Behavior / Requirement / AC ID | UI/UX Obligation | Covered Journey / Surface / State |
| --- | --- | --- |
| REQ-002; AC-008, AC-009, AC-010 | Member stop: "Stop <member>", one tap, no confirmation | UXJ-001; UIS-001, UIS-004; VIS-001..003, 005, 021, 101..104 |
| REQ-006; AC-011, AC-012 | A running member is locked with the note; a stopped member is saved alone while the Team runs; the started-again lock | UXJ-001 step 2, UXJ-002; VIS-001, 003, 004, 006, 101, 103 |
| REQ-007; AC-013, AC-014 | "Stop <Team>" in the Team view whenever the Team runs, also with every member stopped; no Team stop in "This agent" | UXJ-005; VIS-012, 013, 109..111 |
| REQ-009; AC-016, AC-017 | A change of a stopped Team reaches every member, for a Team the user started and a Team copy | UXJ-003, UXJ-006; VIS-008, 011 |
| REQ-010; AC-013, AC-018 | A running Team's settings are locked with the note; stopped, they open; a Team that starts again keeps the edit and turns Save off | UXJ-003 steps 1–2, UXJ-004, UXJ-005; VIS-007, 012, 015, 024, 105, 109, 111, 114 |
| REQ-011; AC-016, AC-017, AC-026 | The confirmation, rules (a), (b); Several Teams in one Save | UXJ-003 steps 5–8; UIS-003, UIS-005; VIS-009, 010, 016, 107, 113 |
| REQ-012; AC-019 | A single member can still be changed afterwards | UXJ-002; VIS-004, 019, 020 |
| REQ-013; AC-010, AC-020 | The phone switch | UIS-004, UIS-005; VIS-101..113 |
| REQ-014; AC-022 | The note with the member count; the blue preview | UXJ-003 steps 3–4; VIS-007, 008, 105, 106, 112 |
| REQ-015 (new, DC-08); AC-023 | The model menu in Settings opens a runtime's models in place | VIS-017, 018 |
| REQ-016 (new, DC-09); AC-024 | Member Reset returns the member to the Team's setting | UXJ-002 step 4, TR-013; VIS-019, 020, 022, 023 |
| DEC-006, DEC-008, DEC-010, DEC-017 | Orgs out (DEC-006); confirm only when a member loses its own setting (DEC-008, DEC-017); note, preview and conditional confirmation (DEC-010); stop the Team to change it (DEC-017). The Team copy is part of REQ-002 and REQ-009. | UXJ-003; UIS-003, UIS-005 |

## Visual Language

- **Existing product language to preserve:** the 820/778 Settings layout. That means the subject header (icon, name, status badge, run actions), the "This agent | Team settings" switch, the rounded card with rows, the members section, and the Save bar that appears after a change. The phone keeps its Settings screen: bar, subject row, Runtime and Model rows, and the full-width Save.
- **Layout and hierarchy:** unchanged regions. New elements:
  - Desktop: the note line under the switch (failed stop, started again), the lock line inside the Team card and inside an opened member row, the applies-to-all note under the Team card, and the status dot on each member avatar.
  - Phone: the segmented switch under the bar, the Team subject row, then under the rows the lock line, the notice box, the note and the members list, and the bottom sheet.
- **Dimensions and spacing:**
  - Desktop header name row: `min-height 1.75rem`. Stop button 28×28 px (`h-7 w-7`, rounded-md), icon 16 px.
  - Desktop note: `-mt-2 mb-4`, 12 px text, 14 px icon.
  - Applies-to-all note: `mt-2`, 12 px gray-500, 14 px user-group icon.
  - Member avatar dot: 10 px (`h-2.5 w-2.5`) at bottom-right, `ring-2 ring-white`.
  - Desktop dialog: `max-w-md`, `p-6`, rounded-lg, shadow-xl, overlay black/50. Sections `mt-5`, list gap 8 px, avatars 28 px. Buttons `min-h-9`, gap 12 px, right-aligned.
  - Phone switch: `grid-cols-2`, container rounded-xl slate-100 with 4 px padding, buttons 36 px tall.
  - Phone subject row: `min-height 3.75rem`; it keeps its height when the stop goes away. Stop target 44×44 px, icon 20 px.
  - Phone member rows: `min-height 3.25rem`, dot 10 px, dividers slate-100.
  - Phone sheet: product `MobileBottomSheet`. Footer: Cancel at its own width, 48 px; "Save" flex-1, 48 px, rounded-xl.
- **Typography:** product fonts.
  - Desktop dialog: title 18 px semibold gray-900. Lead 14 px gray-600. Section headings 12 px medium gray-500. Names 14 px medium. Setting 12 px gray-500.
  - Phone: subject name 16 px semibold; subtitle 12 px slate-500. Section heading 12 px uppercase, tracking-wide, slate-500. Member name 15 px medium; line 14 px. Sheet lead 15 px slate-600.
  - Long names truncate on one line. On the desktop, member lines truncate as the product's member summary does. On the phone, a member's setting line wraps (`break-words`) so the thinking level and options are never cut off.
- **Colours:**
  - Stop: red-500, hover red-600 on red-50.
  - Status badge, the same for a member and a Team: working: blue-50/700 "Running" with a blue-500 dot. Idle: green-50/700 "Idle" with a green-500 dot. Stopped and Stopping…: gray-100/600; the Stopping… dot is gray-400 and pulses. A Team works while at least one member works; it is Idle while it is up and nobody works, also when every member is stopped. These are the dots' colours, so the badge, the run tree and the members list agree (DC-11, DC-17).
  - Phone Team icon: the same status as a 10 px dot at the icon's bottom right (2 px outside its edge), with a 2 px white ring. The word stands under the Team's name.
  - A background task counts only for a member that is not stopped; the run tree's blue "Background task running" dot (as today) goes when its member is stopped.
  - Member dots: running blue-500, idle green-500, stopped gray-400, stopping gray-400 pulsing.
  - Preview: blue-700 medium.
  - Failed stop: red-600 (desktop line), or red-50 box with red-200 border and red-700 text (phone).
  - Started again: amber-700 (desktop line), or amber-50 box with amber-200 border and amber-900 text (phone).
  - Confirm button: indigo-600, hover indigo-700 (desktop); blue-600 (phone, the phone's primary).
- **Surfaces:** unchanged card and Save bar. The dialog and sheet follow their product patterns.
- **Controls and icons:** heroicons `stop-20-solid`, `user-group`, `exclamation-triangle`(-20-solid), `lock-closed` (product lock line), and `arrow-path` (spinner on the confirmation's "Save" while saving).
- **States:**
  - The stop is disabled (opacity 60) while pending, and its icon pulses.
  - Locked rows use the product's locked look.
  - Save is disabled when there is nothing to save, or when the edited member or Team started again.
  - Dialog buttons are disabled while saving.
  - Focus rings: indigo-500 (desktop dialog), red-500/40 (stop), blue-500/40 (switch).

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Live Team Settings (desktop) | A running Team member's Settings with a view-dependent stop and Save | agent / team view; member running, stopping, stopped; Team running (locked), stopping, stopped; failed stop; started again; saving; saved | `components/run-settings/LiveTeamRunSettings.vue`, `composables/runSettings/useLiveTeamSettings.ts` |
| Team change confirmation (desktop) | Confirm a Team change that replaces a member's own setting | lead / leadExcept; busy | `components/run-settings/TeamChangeConfirmDialog.vue` |
| Subject header | "Stopping…" status; stable row height | active, stopped, stopping, error | `components/run-settings/RunSubjectHeader.vue` |
| Member row | Status dot; blue preview; lock line when opened | running, idle, stopped, stopping; preview on/off; locked | `components/run-settings/RunMemberRow.vue` |
| Member card | Lock note by name; Reset works; model menu in place | lockNote; resettable; drillIn | `components/run-settings/RunSubjectCard.vue`, `RunSettingsCard.vue` |
| Phone live Settings | Switch, Team subject, members list, sheet | as desktop | `components/mobile/views/MobileRunSettings.vue` |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-001 | Member Settings, Team running | Member running, "This agent" | Stop one member | Member stopped, fields open, Team running | REQ-002, REQ-006 |
| UXJ-002 | Stopped member | Member stopped | Change and save it alone | "Saved. <member> uses the new settings from its next message." | REQ-006, REQ-012 |
| UXJ-003 | "Team settings" | Team running, its settings locked | Stop the Team and change every member | Confirmed (when needed); Team stays stopped; "Saved. Every member …" | REQ-007, 009, 010, 011, 014 |
| UXJ-004 | Stopped Team, edited, not saved | A message starts the Team again | Save safely | Edit kept, fields locked, Save off, "started again"; stopping the Team turns Save on | REQ-010 |
| UXJ-005 | "Team settings" | Team running (any member state) | Stop the Team | Team stopped; stop gone; fields open | REQ-007, REQ-010 |
| UXJ-006 | Team copy delegated by an agent | Copy member Settings | As UXJ-001..005 | Same | REQ-002, REQ-009 |

## Journey Details

**UXJ-001 Stop a member**
1. Open the member's Settings (desktop: the gear; phone: ⋮ → Settings). The view is "This agent".
2. The member is working (badge "Running") or waiting (badge "Idle"), so its fields are locked. The lock line says "Stop <member> to change its settings." The red stop's tooltip and accessible name are "Stop <member>".
3. Tap the stop. The badge or subtitle shows "Stopping…"; the stop is disabled and pulses.
4. The member is stopped: badge "Stopped", grey dot, the stop is gone, the fields open, and the lock line goes away. The Team stays up and its other members keep their state. The Team's status follows them: "Running" while one of them works, else "Idle".
5. Failure: if the node refuses, a red line says "Couldn't stop <member>: <reason>." The stop is offered again (VIS-005, VIS-104).

**UXJ-002 Save a stopped member alone**
1. Change a field. The Save bar shows "Unsaved changes · <member> uses them from its next message" with [Cancel] [Save].
2. Save. The bar says "Saved. <member> uses the new settings from its next message." The phone returns to the run screen (decision 2).
3. If the member starts working before Save (a message arrives), an amber line says "<member> started again (a message arrived). Stop it to save your changes." The fields lock again, keeping the edit, and Save is disabled. While Save is off, the Save bar says only "Unsaved changes" (DC-13). Stopping it again re-enables Save and the bar's full text (VIS-006).
4. When the member's own setting differs from the Team's and the member is stopped, the model row offers **Reset**. Reset sets the member's fields to the Team's setting (DC-09):
   - On a saved own setting (writer, "Customized"), Reset gives an unsaved edit: the Save bar shows "Unsaved changes · writer uses them from its next message", and Save stores it (VIS-022, VIS-023).
   - On an unsaved edit, Reset returns the fields to the saved values. When those are the Team's, nothing is left to save and no Save bar shows (VIS-019, VIS-020).
   - A running or idle member's card is locked and shows no Reset.

**UXJ-003 Change every member**
1. Switch to "Team settings". The header shows the Team, its status and "Stop <Team>". The status is "Running" (blue) while a member works and "Idle" (green) while nobody does. The lock, the lock line and the stop follow whether the Team is up, never the badge: an Idle Team is locked and has its stop, as an Idle member. While the Team runs, its runtime, model and thinking are locked like a running member's, and the lock line says "Stop <Team> to change its settings." This holds whenever the Team runs, also when its members are idle or were stopped one by one (VIS-007, VIS-015, VIS-026, VIS-105, VIS-111).
2. "Stop <Team>" (UXJ-005): the Team stops, the fields open and the lock line goes away. Workspace and Tool approval stay locked, as today (VIS-013, VIS-110).
3. Under the card, running or stopped: "Changes here apply to every member (N members)." Then the Members list, each with its status dot and its setting in the one setting text (see Content). A member with its own setting reads "Customized · …"; a member that follows the Team has no label. This holds for a Team the user started and for a Team copy (DC-12).
4. Change the Team's model. Each member whose setting would change shows its result in blue-700. A member changed in the same edit keeps its own setting.
5. Save. **Rule (a): the confirmation shows only when at least one member would lose its own setting.** Otherwise the change saves at once.
6. Confirmation contents:
   - Title "Change all members?".
   - Lead "Every member will use <setting>." **Rule (b):** when members keep their own setting from the same edit, the lead is "Every member will use <setting>, except <names>."
   - "Will lose their own setting": each member with its current setting.
   - Buttons [Cancel] [Save]. "Save" is also the button's accessible name (DC-20).
7. "Save" in the confirmation: the button shows a spinner and both buttons are disabled. Every member gets its result. **The Team stays stopped; saving never stops anyone.** The bar says "Saved. Every member uses the new settings from its next message."
8. Cancel or Escape closes the confirmation and keeps the edit.

**Members in the Team view (desktop)**
- A member's row opens to its settings and follows the member's own rule, whatever the Team does: a running or idle member is locked with "Stop <member> to change its settings." (VIS-025); a stopped member can be changed there, also while the Team runs.
- When only members were changed, and not the Team's settings, the Save bar names them: "Unsaved changes · <member> uses them from its next message", or for several "Unsaved changes · <names> use them from their next message". After Save: "Saved. <member> uses the new settings from its next message." or "Saved. <names> use the new settings from their next message." There is no confirmation.
- An unsaved edit made in "This agent" shows in the Team view too, with the same Save bar.

**Several Teams in one Save (desktop only)**
- An agent run with several Team copies, or a Team run with Team copies, can change the Team settings of more than one Team with one Save. Every Team in it is stopped, since a running Team cannot be edited. If an edited Team started again, Save is off and the note names that Team; when more than one runs, the first in row order.
- Each Team is confirmed in turn, in row order, and each confirmation comes before that Team's own save. Rule (a) applies per Team: a Team with nothing to lose saves without a confirmation.
- Cancel or Escape stops the remaining saves and keeps their edits. Teams already saved stay saved.
- If a Team starts again in the middle of the sequence, its confirmation closes, nothing of it is saved, the remaining saves stop, and it follows UXJ-004.
- **Title:** only when one Save confirms more than one Team, the title names the Team and its place in the sequence: "Change all members of {{team}}? ({{index}} of {{total}})". The count tells apart two copies of the same Team, which have the same name and member names. With a single Team the approved title "Change all members?" stays.
- Everything else in the dialog stays the same: lead, list, buttons ([Cancel] [Save]), focus. The layout is VIS-009 / VIS-016 with the longer title, which wraps onto a second line when needed (18 px semibold, no truncation).
- **Phone:** not affected. Phone Settings saves one run, so one Team, at a time; its sheet keeps "Change all members?".

**UXJ-004 The Team starts again before Save**
- **Rule (c):** the same as for a member (UXJ-002 step 3). A message starts the stopped Team while its edit is not saved. The edit and its blue preview stay, the fields lock, and the amber text says "<Team> started again (a message arrived). Stop it to save your changes." Save is off, and the Save bar says only "Unsaved changes" (VIS-024, VIS-114).
- **Only members were changed (UIR-08, DC-19):** the edit follows the member's rule, also when the Team starts again. Save stays on while every changed member is still stopped. When a changed member started, Save goes off with that member's text, "<member> started again (a message arrived). Stop it to save your changes." If the same Save also holds a Team-level change, the Team's rule above applies.
- If the confirmation was open, it closes, and focus goes to "Stop <Team>".
- If the Team starts between the confirmation's "Save" and the node's answer, the node refuses, nothing is saved, and the same state shows.
- Stopping the Team again turns Save and the bar's full text back on.

**UXJ-005 Stop the Team**
- In "Team settings", "Stop <Team>" shows whenever the Team runs, also when nobody works or every member is stopped (badge "Idle"; VIS-026, VIS-111). One tap shows "Stopping…", then "Stopped": every member dot is grey, the stop is gone and the Team's fields are open. The run tree's dots and the run row's stop follow (VIS-012, VIS-013). A failure shows "Couldn't stop <Team>: <reason>." and the fields stay locked.

**UXJ-006 Team copy**
- The same as UXJ-001..005. In the member view the details read "In <copy name>", with the Coordinator chip where it applies. Member lines and the member card show no source label; only an own setting reads "Customized", as in a Team the user started (DC-12; VIS-014, VIS-015).

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Desktop member Settings ("This agent") | `/workspace` → Team run → member → gear | Stop the member; change it when stopped | Header (avatar, name, badge, stop; "In <Team>", Coordinator); switch; note line; member card with lock line; Save bar | VIS-001..006, 014, 019, 020 |
| UIS-002 | Desktop Team Settings ("Team settings") | same, switch | Stop the Team; change every member | Header (Team icon, name, badge, stop); switch; note line; Team card with lock line; applies-to-all note; Members with dots and preview; Save bar | VIS-007, 008, 011..013, 015, 017, 018, 024..026 |
| UIS-003 | Desktop confirmation | Save in UIS-002 when rule (a) holds | Confirm or cancel | Title, lead, list, buttons | VIS-009, 010, 016 |
| UIS-004 | Phone Settings (both views) | `/mobile` → Team member → ⋮ → Settings | As UIS-001/002 | Bar; segmented switch; subject row with stop; rows; lock line; notice box; applies-to-all note and Members (Team view); Save | VIS-101..106, 109..112, 114 |
| UIS-005 | Phone confirmation sheet | Save in UIS-004 Team view when rule (a) holds | Confirm or cancel | Sheet title, lead, list, footer [Cancel] [Save] | VIS-107, 113 |

## Interaction And State Transitions

| Transition ID | Surface / From State | User Action Or System Trigger | Immediate Feedback | Resulting State | Relevant Data Or Side Effect | Next Available Actions |
| --- | --- | --- | --- | --- | --- | --- |
| TR-001 | UIS-001/004 member running | Tap "Stop <member>" | "Stopping…", stop disabled and pulsing | Member stopped, fields open | Member stop only | Edit, Save |
| TR-002 | Member stopping | Node refuses | Red line "Couldn't stop …" | Member running | none | Stop again |
| TR-003 | Member stopped, edited | Tap Save | "Saving…" | "Saved. <member> …" (phone returns) | Member setting saved | — |
| TR-004 | Member stopped, edited | Member starts (message arrives) | Amber line "… started again …" | Fields locked with the edit; Save off | none | Stop, Cancel |
| TR-005 | UIS-002/004 Team view, Team stopped | Change runtime, model or thinking | Blue previews, Save bar | Edited | none | Save, Cancel |
| TR-006 | Edited Team | Save, rule (a) false | "Saving…" | "Saved. Every member …"; Team stopped | Every member saved | — |
| TR-007 | Edited Team | Save, rule (a) true | Confirmation, focus on Cancel | UIS-003/005 | none | Cancel, Escape, Save |
| TR-008 | Confirmation | Cancel or Escape | Closes; focus back to Save | Edited, kept | none | Save, Cancel |
| TR-009 | Confirmation | Save | Spinner; buttons off | "Saved. Every member …"; Team stopped | Every member saved | — |
| TR-010 | Stopped Team, edited (the confirmation may be open) | The Team starts (message arrives) | The confirmation closes; amber line "<Team> started again …" | Fields locked with the edit; Save off | Nothing saved | Stop, Cancel |
| TR-011 | UIS-002/004 Team running | Tap "Stop <Team>" | "Stopping…" | Team stopped; dots grey; stop gone; fields open | Team stop | Edit, Save |
| TR-012 | Team stopping | Node refuses | Red line "Couldn't stop <Team> …" | Team running | none | Stop again |
| TR-013 | UIS-001 stopped member with own setting | Reset | The fields show the Team's setting | Saved own setting: edited, Save bar "Unsaved changes · <member> uses them from its next message" (VIS-023). Unsaved edit: back to the saved values; when those are the Team's, no change and no Save bar (VIS-020) | none | Save, Cancel (saved case) |

## State Behavior

| Surface / State | Trigger | Required Presentation And Copy | Available Actions | Recovery Or Exit | Visual ID |
| --- | --- | --- | --- | --- | --- |
| Member running | Default | Badge "Running" (blue); locked rows; "Stop <member> to change its settings." | Stop, switch | — | VIS-001, 101 |
| Member idle | Default | Badge "Idle" (green); locked rows; the same lock line | Stop, switch | — | VIS-021, 101 |
| Member stopping | TR-001 | Badge "Stopping…" (pulsing dot); stop disabled | — | TR-002 | VIS-002, 102 |
| Member stopped (Team running) | Stop done | Badge "Stopped"; no stop; rows open | Edit, switch | — | VIS-003, 103 |
| Member saved | TR-003 | Green bar text "Saved. <member> uses the new settings from its next message." | Edit again | — | VIS-004 |
| Stop failed | TR-002 / TR-012 | Red line (desktop) or red box (phone) "Couldn't stop <name>: <reason>." | Stop again | Next stop clears it | VIS-005, 104 |
| Started again | TR-004 | Amber "<member> started again (a message arrived). Stop it to save your changes."; Save bar "Unsaved changes", Save off | Stop, Cancel | Stop → Save on | VIS-006 |
| Team view, Team running | Switch | Team header and stop; Team card locked, "Stop <Team> to change its settings."; "(N members)" note; Members | Stop | TR-011 | VIS-007, 015, 105 |
| Opened member row, member running or idle (desktop) | Open the row | Locked rows; "Stop <member> to change its settings." | — | — | VIS-025 |
| Team edit preview | TR-005 | Changing member lines in blue-700 | Save, Cancel | Cancel restores | VIS-008, 106, 112 |
| Confirmation | TR-007 | See UXJ-003 step 6 | Cancel, Save | Escape | VIS-009, 010, 016, 107, 113 |
| Team started again | TR-010 | Amber "<Team> started again (a message arrived). Stop it to save your changes."; Save bar "Unsaved changes", Save off | Stop, Cancel | Stop → Save on | VIS-024, 114 |
| Team saved | TR-006, TR-009 | "Saved. Every member uses the new settings from its next message."; Team Stopped | Edit again | — | VIS-011 |
| Team stopping / stopped | TR-011 | "Stopping…" (still locked) then "Stopped"; dots grey; no stop; fields open | Edit when stopped | — | VIS-012, 013, 109, 110 |
| Team up, nobody works (every member idle or stopped) | The members finish, or are stopped one by one | Team "Idle" (green); "Stop <Team>" shown; member dots as they are; Team card locked with its lock line | Stop Team | — | VIS-026, 111 |
| Team started again, only members changed | TR-010 | Every changed member still stopped: Save stays on. A changed member started: amber "<member> started again (a message arrived). Stop it to save your changes.", Save off | Save; or Stop that member | Stop → Save on | — |
| Model menu in Settings | Open Model | Runtimes list; a runtime opens its models in place with ‹ back | Pick | Escape | VIS-017, 018 |
| Long names | Any | Names truncate on one line; phone setting lines wrap | — | — | (illustrative) |

## Content, Labels, Validation, And Feedback

- **Voice:** short, plain sentences that name the member or Team; no jargon. Existing Settings texts (switch, Save bar Cancel/Save, "Customized", "Coordinator", "In <Team>") are reused.
- **Exact texts, rule (d):**

| Key (reference) | English | Simplified Chinese |
| --- | --- | --- |
| stop | Stop {{name}} | 停止 {{name}} |
| stopping (status) | Stopping… | 正在停止… |
| member and Team status | Running / Idle / Stopped / Stopping… | 运行中 / 空闲 / 已停止 / 正在停止… |
| phone member line | {{status}} · in {{team}} | {{status}} · 属于 {{team}} |
| stopFailed | Couldn't stop {{name}}: {{reason}}. | 无法停止 {{name}}：{{reason}}。 |
| locked (member or Team) | Stop {{name}} to change its settings. | 停止 {{name}} 后才能更改其设置。 |
| appliesToAll | Changes here apply to every member ({{count}} members). | 此处的更改将应用于每个成员（共 {{count}} 个成员）。 |
| unsavedMember | Unsaved changes · {{name}} uses them from its next message | 有未保存的更改 · {{name}} 将从下一条消息起使用 |
| unsavedMembers (desktop Team view, several members changed on their own) | Unsaved changes · {{names}} use them from their next message | 有未保存的更改 · {{names}} 将从下一条消息起使用 |
| unsavedOnly (Save off: an edited member or the edited Team started again) | Unsaved changes | 有未保存的更改 |
| unsavedTeam | Unsaved changes · every member uses them from its next message | 有未保存的更改 · 每个成员将从下一条消息起使用 |
| savedMember | Saved. {{name}} uses the new settings from its next message. | 已保存。{{name}} 将从下一条消息起使用新设置。 |
| savedMembers (as unsavedMembers) | Saved. {{names}} use the new settings from their next message. | 已保存。{{names}} 将从下一条消息起使用新设置。 |
| savedTeam | Saved. Every member uses the new settings from its next message. | 已保存。每个成员将从下一条消息起使用新设置。 |
| startedAgain (member or Team) | {{name}} started again (a message arrived). Stop it to save your changes. | {{name}} 已重新开始（收到了一条消息）。停止它后才能保存更改。 |
| setting thinking part | Thinking: {{level}} | 思考：{{level}} |
| confirm.title | Change all members? | 更改所有成员？ |
| confirm.titleOfTeam (one Save confirms more than one Team; desktop) | Change all members of {{team}}? ({{index}} of {{total}}) | 更改 {{team}} 的所有成员？（第 {{index}} 个，共 {{total}} 个） |
| confirm.lead | Every member will use {{setting}}. | 每个成员都将使用 {{setting}}。 |
| confirm.leadExcept | Every member will use {{setting}}, except {{names}}. | 除 {{names}} 外，每个成员都将使用 {{setting}}。 |
| confirm.overridden | Will lose their own setting | 将失去自己的设置 |
| confirm.cancel | Cancel | 取消 |
| the confirming button (the normal Save button's own text; `confirm.confirm` is removed) | Save | 保存 |

- **Removed in round 4** (nobody uses them): "Working now, will be stopped" (`confirm.working`) and "{{names}} started working. Nothing was saved." (`confirm.refused`), in both languages.
- **Setting text (one everywhere, DC-10):** `<model> · <runtime>`, then `Thinking: <level>` when thinking is on, then the model options that are set (e.g. `Fast`; an option that is off is not named). The same text is used in the member lines (current and blue preview, desktop and phone), the lead and "Will lose their own setting". Desktop member lines then add the grey `· <approval>` (e.g. `· Ask first`). So a Team change that only changes thinking or options still changes the preview. Names are joined with ", ". `{{reason}}` is the node's message (illustrative in the reference: "the node did not answer in time").

### Form And Input Validation

N/A: the changed controls are the product's existing pickers. Save is disabled when there is nothing to save, or while the edited member or Team runs.

## Responsive And Platform Behavior

| Viewport Or Context | Range Or Condition | Layout And Navigation Changes | Interaction Changes |
| --- | --- | --- | --- |
| Desktop | Configuration panel (any width the panel has) | As UIS-001..003; dialog centred, max 28 rem wide | Hover states; tooltip on the stop |
| Phone | Product `/mobile` layout (412×915 reference) | Segmented switch; full-width rows; sheet from the bottom | Touch targets ≥ 44 px; Save returns to the run screen after a save without confirmation |

## Accessibility And Keyboard Behavior

- **Target:** the product's existing level. Each control's accessible name equals its visible text. The icon-only stop's accessible name equals its tooltip "Stop <name>".
- **Rule (e), focus:** when the confirmation opens, focus is on Cancel. Tab and Shift+Tab stay inside the dialog. Escape cancels and keeps the edit, and focus returns to Save. When the dialog closes because the Team started again, Save is off, so focus goes to "Stop <Team>". The phone sheet behaves the same: focus on Cancel, Escape or ✕ close it.
- **Roles and names:**
  - Desktop dialog: `role=dialog`, `aria-modal=true`, labelled by its title and described by its body.
  - The failed-stop and started-again notes: `role=alert`. The lock line: `role=status`. The Save bar text: `role=status`, `aria-live=polite`.
  - The switch buttons use `aria-pressed`.
  - Each member status dot has screen-reader text ("Running", "Idle", "Stopped", "Stopping…").
- **Contrast:** text uses gray-500 or darker on white. Blue-700 preview, red-600/700 and amber-700/900 meet the product's text contrast.

## Motion And Transitions

- Stopping: the status dot and the stop icon pulse (`animate-pulse`). The confirm button shows a spinning `arrow-path` while saving.
- Durations: the product defaults. The dialog and sheet use their existing patterns.
- Reduced motion: the pulse and spin stop (`motion-reduce:animate-none`). The state words still change.

## Data, Contract, And Mock Boundaries

| Boundary / Data | UI Dependency | UI Reference Behavior | Production Behavior Required Or Still Unknown |
| --- | --- | --- | --- |
| Member stop | Stop result, failure reason | Scripted 1.2 s; seed `autobyteus.prototype.teamStop=fail` refuses the first stop | Node member stop (architecture) |
| Team stop | Same | Scripted 1.2 s | Existing Team stop |
| Member save | Refusal when started | Scripted 0.5 s; refuses if the member is not stopped | Node answer for a member that started |
| Team save | Refusal when the Team started again | Scripted 0.5 s; refuses, saving nothing, if the Team is not stopped; never stops anyone | Node Team change contract; refuses a running Team |
| Member status | Live status per member | Design world `prototype/team-member-stop/teamStopWorld.ts`; seed `autobyteus.prototype.teamRace=on` starts a stopped member or a stopped Team again about 4 s after it is edited (once per Team) | Live status stream |
| Models and thinking | Catalog | Product fixtures (mock/gpt-prototype, mock/reasoning-prototype, Codex GPT-5.6) | Real catalog |

## Final Visual Reference Inventory

All images are in `visual-references/`. Desktop is 1440×900; phone is 412×915 at device scale factor 2.

| Visual ID | Journey / Surface / State | Viewport | Image Path | Requirements-Defining Visible Details | Explicitly Illustrative Fixture Content Or Permitted Variation |
| --- | --- | --- | --- | --- | --- |
| VIS-001 | UXJ-001 / UIS-001 member running | Desktop | visual-references/VIS-001-desktop-member-running.png | Stop after badge, lock line text, locked rows, switch | Names, models, tree rows |
| VIS-002 | UXJ-001 member stopping | Desktop | VIS-002-desktop-member-stopping.png | "Stopping…" badge, disabled stop | same |
| VIS-003 | UXJ-001 member stopped | Desktop | VIS-003-desktop-member-stopped.png | No stop, open rows, header height kept | same |
| VIS-004 | UXJ-002 member saved | Desktop | VIS-004-desktop-member-saved.png | Saved text, Reset on own setting | same |
| VIS-005 | TR-002 failed stop | Desktop | VIS-005-desktop-stop-failed.png | Red line wording and place | Reason text |
| VIS-006 | TR-004 started again | Desktop | VIS-006-desktop-member-started-again.png | Amber line, locked rows with edit, Save bar "Unsaved changes" with Save off | same |
| VIS-007 | UXJ-003 Team view, Team running | Desktop | VIS-007-desktop-team-view.png | Team badge "Running" (blue); Team stop; locked model and thinking; lock line text and place; note with count; member dots; Customized; the one setting text (writer "· Thinking: High") | same |
| VIS-008 | TR-005 preview, Team stopped | Desktop | VIS-008-desktop-team-change-preview.png | Badge "Stopped", no stop; blue head, grey tail; Save bar text | same |
| VIS-009 | UIS-003 confirmation | Desktop | VIS-009-desktop-confirmation.png | Title, lead, the one list, buttons [Cancel] [Save], their order and colours | same |
| VIS-010 | Rule (b) | Desktop | VIS-010-desktop-confirmation-except.png | "…, except reviewer." | same |
| VIS-011 | TR-009 saved | Desktop | VIS-011-desktop-team-change-saved.png | Team Stopped, every member grey, saved text | same |
| VIS-012 | TR-011 Team stopping | Desktop | VIS-012-desktop-team-stopping.png | "Stopping…", disabled stop, fields still locked | same |
| VIS-013 | Team stopped | Desktop | VIS-013-desktop-team-stopped.png | No stop, no lock line, open model, grey dots, tree follows | same |
| VIS-014 | UXJ-006 copy member | Desktop | VIS-014-desktop-copy-member.png | "In <copy>", Coordinator, no source line | same |
| VIS-015 | UXJ-006 copy Team view, copy running | Desktop | VIS-015-desktop-copy-team-view.png | Badge "Running" (blue); locked with the copy's name in the lock line; count; no source labels; writer "Customized" with its setting text | same |
| VIS-016 | zh-CN confirmation | Desktop | VIS-016-desktop-confirmation-zh.png | Chinese texts | Untranslated thinking level words (FU-729-07) |
| VIS-017 | DC-08 model menu, runtimes (Team stopped) | Desktop | VIS-017-desktop-model-menu-runtimes.png | Menu below the row, runtimes list | same |
| VIS-018 | DC-08 runtime opened in place | Desktop | VIS-018-desktop-model-menu-drill-in.png | ‹ <runtime> header, models in the same menu | Model names |
| VIS-019 | DC-09 unsaved edit with Reset | Desktop | VIS-019-desktop-member-own-setting-reset.png | Reset link on the model row | same |
| VIS-020 | DC-09 after Reset of an unsaved edit | Desktop | VIS-020-desktop-member-after-reset.png | Saved values back, no Save bar | same |
| VIS-021 | UXJ-001 idle member | Desktop | VIS-021-desktop-member-idle.png | Badge "Idle" (green), locked rows, lock line, stop | same |
| VIS-022 | UXJ-002 step 4, saved own setting, member stopped | Desktop | VIS-022-desktop-member-own-setting-saved-reset.png | Reset on the model row of a saved own setting | same |
| VIS-023 | TR-013 after Reset of a saved own setting | Desktop | VIS-023-desktop-member-after-reset-save-bar.png | Team's setting in the fields; Save bar "Unsaved changes · writer uses them from its next message", [Cancel] [Save] | same |
| VIS-024 | TR-010 Team started again | Desktop | VIS-024-desktop-team-started-again.png | Badge "Running" (blue), amber line, locked rows with the edit, previews kept, stop back, Save bar "Unsaved changes" with Save off | same |
| VIS-025 | DC-15 opened row of a running member | Desktop | VIS-025-desktop-member-row-locked.png | Locked rows with "Stop <member> to change its settings." | same |
| VIS-026 | DC-17 Team up, nobody works | Desktop | VIS-026-desktop-team-idle.png | Badge "Idle" (green), Team stop, locked rows and lock line; the run tree's Team dots are green too | same |
| VIS-101 | UIS-004 member running | Phone | VIS-101-phone-member-running.png | Switch, subject row, stop, lock line | Names, models |
| VIS-102 | Member stopping | Phone | VIS-102-phone-member-stopping.png | "Stopping… · in <Team>", disabled stop | same |
| VIS-103 | Member stopped | Phone | VIS-103-phone-member-stopped.png | No stop, row height kept, open rows | same |
| VIS-104 | Failed stop | Phone | VIS-104-phone-stop-failed.png | Red box wording | Reason text |
| VIS-105 | Team view, Team running | Phone | VIS-105-phone-team-view.png | Team icon with its status dot, "Running", stop, locked rows, lock line, note, Members list | same |
| VIS-106 | Preview, Team stopped | Phone | VIS-106-phone-team-change-preview.png | "Stopped", no stop, blue lines, Save enabled | same |
| VIS-107 | UIS-005 sheet | Phone | VIS-107-phone-confirmation.png | Sheet contents (one list), footer layout with [Cancel] [Save] | same |
| VIS-109 | Team stopping | Phone | VIS-109-phone-team-stopping.png | "Stopping…", disabled stop, still locked | same |
| VIS-110 | Team stopped | Phone | VIS-110-phone-team-stopped.png | "Stopped", no stop, open rows | same |
| VIS-111 | Team running, every member stopped | Phone | VIS-111-phone-team-running-all-members-stopped.png | "Idle" (green dot) with "Stop <Team>", grey dots, locked rows, lock line | same |
| VIS-112 | zh-CN preview | Phone | VIS-112-phone-team-change-preview-zh.png | Chinese switch, status, note | Product row labels (Runtime, Model, Thinking, Effort) stay as the product has them |
| VIS-113 | zh-CN sheet | Phone | VIS-113-phone-confirmation-zh.png | Chinese sheet texts | Thinking level word |
| VIS-114 | TR-010 Team started again | Phone | VIS-114-phone-team-started-again.png | Amber box right under the rows, locked rows with the edit and every label grey (also Thinking), Save off | same |

VIS-108 (a member started working while the confirmation was open) is withdrawn with that state; its number is not used again. No separate visual reference for "Several Teams in one Save": it is the dialog of VIS-009 (EN) and VIS-016 (zh-CN), with only the title text replaced, and the UI reference has no multi-Team Save path.

Interim review evidence (round 1) is in `review-round-1/`; it is not normative.

## Linked UI Reference Evidence

- Runnable UI reference: design repository `personal` (this ticket's commit). Run `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm exec nuxt dev --port <port>`. Open `/workspace` and `/mobile`.
- Ticket record: `product-ticket.md`
- Run instructions and paths to each state: `design-review-notes.md` → "How to open it" and "What to check"
- Supporting artifacts: `design-review-notes.md`, `review-round-1/`
- Journeys: UXJ-001..006; transitions TR-001..013
- Mocked boundaries: see Data, Contract, And Mock Boundaries. Seeds `autobyteus.prototype.teamStop=fail` and `autobyteus.prototype.teamRace=on`.

## Implementation Fidelity Boundary

- **Must preserve:** every text above in both languages; the stop's place, size and label rules; rules (a)–(e); the button order (Cancel, then Save); focus behaviour; the blue preview split; the status dot colours; header and subject-row heights that do not jump.
- **Design changes engineering must build and test:**
  - DC-01: the stop follows the view (desktop and phone).
  - DC-02: the "Stopping…" state and a stable header height.
  - DC-03: the member lock line by name.
  - DC-04: the Team view with the applies-to-all note, member status dots and the blue preview (its editing while running is replaced by DC-14).
  - DC-05: the confirmation (desktop dialog, phone sheet).
  - DC-06: the started-again and failed-stop notices (the refused-save notice is gone, DC-14).
  - DC-07: the phone switch, Team subject row and members list.
  - DC-08: in Settings, the model menu opens a runtime's models in place (‹ back), not as a side flyout. The side flyout opens to the left there and is cut off at the left column (VIS-017, VIS-018). Covers F-4.
  - DC-09: "Reset" on a member's own setting in Settings returns it to the Team's setting. Today the member card shows a Reset that does nothing (VIS-019, VIS-020, VIS-022, VIS-023). Covers F-1.
  - DC-10 (UIR-01): one setting text wherever a setting is shown (member lines, preview, lead, lists), with thinking and set options; phone member lines wrap (VIS-007, 008, 105, 106).
  - DC-11 (UIR-03): the member header badge says "Running" (blue) only while the member works and "Idle" (green) while it waits (VIS-001, VIS-021). Its Team part (an emerald "Running") is replaced by DC-17.
  - DC-12 (UIR-04): one source presentation for both kinds of Team: no source label for a member that follows the Team, "Customized" for an own setting; the Team copy's "Team default" line and labels are gone (VIS-014, VIS-015).
  - DC-13 (UIR-05): while Save is off because the edited member or Team started again, the Save bar says only "Unsaved changes" (VIS-006, VIS-024).
  - DC-14 (round 4, DEC-017): a running Team's settings are locked with "Stop <Team> to change its settings."; stopped, they open; Save never stops anyone; the confirmation has one list; a Team that starts again behaves as a member does (VIS-007..013, 015, 024, 105..114).
  - DC-15 (round 4): an opened member row in the desktop Team view says why it is locked, as the member's own view does (VIS-025). Before, it was greyed out without a reason.
  - DC-16 (round 4): when only members were changed in the Team view, the Save bar and the saved text name them. Before, they said "every member".
  - DC-17 (round 4 correction, UIR-06): the Team's badge uses the members' words and colours, for a started Team and a Team copy, desktop and phone: blue "Running" while a member works, green "Idle" while the Team is up and nobody works, then "Stopping…" and "Stopped". The phone's Team icon has the same status dot (VIS-007, 015, 024..026, 105..107, 109..114).
  - DC-18 (round 4 correction, UIR-07): on the phone, the label of a switch row that cannot be used is grey, like the other rows' labels (VIS-114). It is the shared phone settings row, so it holds wherever a switch is off limits.
  - DC-19 (round 4 correction, UIR-08): when only members were changed in the Team view, Save follows those members, not the Team (UXJ-004).
  - DC-20 (the founder, 2026-12-21): the confirming button of "Change all members?" says "Save" / 保存, the normal Save button's own text, on desktop and phone, also when one Save confirms several Teams. The title, lead, list, Cancel, focus and behaviour stay (VIS-009, 010, 016, 107, 113).
- **Reference-only mechanisms:**
  - The design world, the seeds, the scripted timings.
  - The run status store's world override and the phone run bar's world status.
  - The third fixture member "reviewer".
  - None of these prescribe architecture.
- **Allowed to vary:** names, models, counts, reasons, tree content, timings.
- **Panel title (unchanged, on purpose):** the panel title follows the opened run, not the switch. A Team run's member shows "Team Configuration" above "This agent" (VIS-006); a Team copy's member shows "Agent Configuration" above "Team settings" (VIS-015). This is today's product, and this ticket keeps it.
- **Design-system constraints:** the product's Tailwind tokens and heroicons, and the 820/778 Settings components.

## Out Of Scope

- The desktop left side. It is the app's own, unchanged: engineering builds nothing there for this ticket.
- Orgs, application Teams.
- The composer's Stop and the run list's Team stop.
- The panel title.
- Phone status words in the run bar and list (FU-729-06).
- Translation of thinking level words (FU-729-07).

## Open Decisions And Risks

- Round 4 findings, for the Solution Designer and the founder: `design-review-notes.md` → "Round 4: the same thing, two rules". R4-1 is fixed here (DC-17). R4-2, 3, 4, 5 and 8 are follow-ups FU-729-09..FU-729-13; R4-6 and R4-7 stay as they are.
- Follow-ups FU-729-06 and FU-729-07 are recorded by the Solution Designer.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed to define the approved experience has an applicable final visual reference: `Yes`
- Every section covers the affected scope or is marked `Unchanged — follows baseline` or `N/A`: `Yes`
- Recorded visual, content, responsive, accessibility, and motion values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals are production-quality and contain no unintended placeholders, generic starter styling, clipping, overlap, or visual drift: `Yes`
- Every visible detail is requirements-defining unless an explicit illustrative or permitted-variation entry says otherwise: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Design repository artifact and visual-reference paths agree with this specification: `Yes`
