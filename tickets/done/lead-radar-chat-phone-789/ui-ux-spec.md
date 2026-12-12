# UI/UX Specification: the phone's Configure screen for applications (every application)

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: `lead-radar-chat-phone-789` (package `autobyteus-789-lead-radar-chat-order-phone`, Project Task autobyteus-789). Lead Radar's page and chat are specified in `/Users/normy/autobyteus_org/lead-radar-design/tickets/done/lead-radar-chat-phone-789/ui-ux-spec.md`; together they are the one mock the founder approved.
- Related requirements revision: `requirements-doc.md` with DEC-010..DEC-014, folder `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-789-lead-radar/tickets/in-progress/autobyteus-789-lead-radar-chat-order-phone/`
- Related IDs: UC-014, UC-017; REQ-013..REQ-017; AC-013, AC-015; 781 DEC-016..DEC-018 (preserved)
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL:
  - `http://127.0.0.1:3789/mobile` (`pnpm dev`) → the four-squares button → Lead Radar → ⋮ → Configure.
  - During review also `https://normys-macbook-pro.tail0347f8.ts.net:8450/mobile`, turned off at the end of the ticket.
- Explicit user-confirmation reference:
  - The founder reviewed round 1 and said: "send it back to solution designer to check the logic and consistency, if solution designer approves, then its automatic approval."
  - The Solution Designer approved on 2026-12-12 and confirmed the phone Configure as drawn: `mock-consistency-check.md` in the requirements folder above.
- Final check date: 2026-12-12

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Selected surface: phone (`/mobile`) application Configure and phone New run's model rows
- Pinned source revision: `origin/personal@a8d348cd22`
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`, branch `personal`
- UI reference revision: the ticket's final commit on `personal` (recorded in `product-ticket.md`)
- Ticket folder: `tickets/done/lead-radar-chat-phone-789/`
- Baseline: the approved 781 phone Configure in this repository (base `d2e42d21`). The source's later native choice controls are the "before". The founder's screenshot `evidence/founder-phone-configure-4.jpg` is in the requirements folder. See `product-ticket.md`.

## Problem And Design Rationale

- **User problem:** on the founder's Android phone, Lead Radar's Configure was hard to use:
  - labels wrapped to three lines in a 96 px column;
  - text and number fields looked like blue "Enter" links;
  - choices were native selects; the 9-site multi-choice was a native multi-select;
  - help text was missing;
  - Save looked broken (pale, disabled) when nothing had changed.
- **Key decisions:**
  - **DC-P01, one row for every kind** (REQ-015): the agent rows' style. Label left, taking the width it needs; value right, at most 55% and truncated; chevron. Min height 56 px.
    - An empty value is grey: "Choose" (choice) or "Not set" (text/number). No link blue.
  - **DC-P02, help under its row** (REQ-013): the app's description, as on the desktop.
  - **DC-P03, tap a row to open a sheet** (REQ-014, REQ-015):
    - text or number: a sheet with one field and Done;
    - choice: the phone's choice sheet (as Runtime, Model, Folder);
    - multi-choice: a sheet with a checkbox per option, "N of M chosen" and Done; the row summarizes the choice.
  - **DC-P04, refusals at their setting:** the node's reason appears in red under the refused setting. Other changes still save.
  - **DC-P05, Save only after a change** (REQ-016): the bar slides up with the running note. While saving: a spinner and "Saving…". It leaves after a successful save.
  - **DC-P06, model settings as rows:** the model's settings use the same rows. A choice opens the choice sheet with the setting's description as a note. On/off is a switch row.
    - Labels are the schema title, or the key in Title Case ("Reasoning Effort").
    - A "Default" option is added when the schema has no default.
    - Phone New run uses the same rows (UC-017). Its "Auto approve tools" label takes the same colour (slate-700).
- **Alternatives considered:**
  - Inline fields in the rows: rejected. Fields inside rows read as links, and the keyboard covers the screen; a sheet keeps one style for every kind.
  - A disabled Save that is always shown: rejected (REQ-016).
  - A banner at the top for refusals: rejected. The reason belongs at the setting.

## Scope And Experience Goal

- **User:** the node owner, on a phone.
- **Goal:** read and change any application's settings comfortably at 390 px.
- **Observable success:**
  - labels on one line;
  - help visible;
  - every kind changes through a sheet;
  - Save clear;
  - refusals at the field.
- **In scope:**
  - `MobileApplicationConfigure` (every application, REQ-017);
  - the shared phone rows: choice, text/number, multi-choice, model settings;
  - phone New run's model rows (UC-017).
- **Non-goals:**
  - desktop Configure;
  - changing keys on the phone (781 DEC-017: show-only with a lock);
  - native phone app code.

## Related Requirements And Acceptance Criteria

| ID | Obligation | Covered by |
| --- | --- | --- |
| REQ-013 | Readable labels; help text | VIS-W01, VIS-W02 |
| REQ-014 | Choice and multi-choice in the phone's sheet; multi-choice shows all options and a summary | VIS-W02, VIS-W03, VIS-W04 |
| REQ-015 | Text/number look like fields to type in; one row style | VIS-W05, VIS-W06 |
| REQ-016 | Save understandable | VIS-W04, VIS-W07, VIS-W08 |
| REQ-017 | Every application | The component is generic over the manifest kinds text, number, choice, multiChoice, secret |
| UC-017, AC-015 | New run follows the shared rows | VIS-W09, VIS-W10 |
| AC-013 | Matches this mock at 390×844 | All VIS-W |

## Visual Language

- **Existing language to preserve:** unchanged — follows baseline (Tailwind, AutoByteus phone screens).
  - Header: a 48 px bar with "← <App name>".
  - Agent sections: initials avatar and name.
  - Section heading "Settings": 17 px semibold.
  - Rows inside a 16 px side padding, with a slate-100 bottom border.
- **Row (DC-P01):**
  - Min height 3.5rem (56 px), padding 8px 0, gap 12px.
  - Label: 0.9375rem/1.25rem, slate-700, flex 1, wraps only if it must.
  - Value: 1rem, right-aligned, max 55%, truncated.
    - Set: weight 500, slate-900.
    - Empty: slate-400 ("Choose" / "Not set").
  - Chevron: 20 px, slate-300.
- **Help line (DC-P02):** 0.8125rem/1.25rem, slate-500, padding-right 2rem, 12 px under the row (`-mt-1 pb-3`).
- **Error line (DC-P04):** 0.8125rem, weight 500, red-700, `role=alert`, in the same place as the help line.
- **Key row:** value "Saved" (slate-600) or "Not set" (amber-700, 500), then a 20 px lock in slate-300, then the help line. The closing line "Keys change in AutoByteus on your computer." is unchanged.
- **Sheets** use the existing `MobileBottomSheet`: radius, handle, title row with ×, and a dimmed page behind.
  - **Text/number sheet:**
    - Field: h-12, bordered slate-300, rounded-xl, px-4, text 1rem. Focus: a blue-500 ring. Autofocus.
    - Number: numeric keyboard, digits only.
    - Under the field: help 0.8125rem slate-500, or "From 1 to 20." for a number with a range.
    - Footer: Done, h-12, full width, rounded-xl, blue-600, white semibold. Enter = Done.
  - **Multi-choice sheet:**
    - Title, then "N of M chosen" (0.8125rem slate-500) under it.
    - Option rows: 56 px with a 24 px rounded checkbox. Checked: blue-600 with a white check. Unchecked: slate-300 border.
    - Footer: Done, as above.
  - **Choice sheet:** unchanged, plus an optional note at the top (sm, slate-500). The selected row has a blue-50 background and a blue check.
- **Save bar (DC-P05):**
  - White, top border slate-200, shadow 0 -4px 12px rgba(15,23,42,.06), padding 12px 16px plus the safe area.
  - Running note: 0.8125rem, slate-500.
  - Button: h-14, full width, rounded-2xl, blue-600, white bold 1rem; active blue-700.
  - While saving: an 18 px ring spinner and "Saving…"; the cursor waits.

### New Or Changed Components

| Component | Purpose | States | UI reference location |
| --- | --- | --- | --- |
| Choice row + sheet (changed) | One choice | Empty "Choose", set, help, error, sheet note, disabled while saving | `components/mobile/newRun/MobileChoiceSheet.vue` |
| Text/number row + sheet (new) | Text or number | Not set, set, help, error; sheet with field, range note | `components/mobile/newRun/MobileTextSheet.vue` |
| Multi-choice row + sheet (new) | Several of a list | Summary "All 9" / "None" / one or two names / "6 of 9"; sheet with count | `components/mobile/newRun/MobileMultiChoiceSheet.vue` |
| Model setting rows (new) | Model schema as phone rows | Choice (with "Default"), switch | `components/mobile/newRun/MobileModelSettingRows.vue` |
| Configure screen (changed) | Every app's settings | Clean, changed, saving, refused | `components/mobile/applications/MobileApplicationConfigure.vue` |

## Journey Inventory

| Journey ID | Starting state | Goal | Completion | IDs |
| --- | --- | --- | --- | --- |
| UXJ-P01 | App page | Open Configure | Rows with help, no Save bar | UC-014 |
| UXJ-P02 | Configure | Change sites | "6 of 9" in the row; Save bar | REQ-014 |
| UXJ-P03 | Configure | Change a text or number | Value in the row; Save bar | REQ-015 |
| UXJ-P04 | Changed | Save | "Saving…" → bar leaves; or refusal at the setting | REQ-016 |
| UXJ-P05 | Run list | New run model settings | Effort as a choice row, Thinking as a switch | UC-017 |

## Journey Details

- **UXJ-P01:**
  - `/mobile` → the four-squares button → Lead Radar → ⋮ → Configure.
  - The screen shows each agent's rows, then "Settings" with each setting row and its help.
  - There is no Save bar until something changes.
  - Visuals: VIS-W01, VIS-W02.
- **UXJ-P02:**
  1. Tap "Sites to search": the sheet lists all 9 with checkboxes and "9 of 9 chosen".
  2. Tap options to toggle; the count updates.
  3. Done closes the sheet. The row reads "6 of 9", and the Save bar slides up with the running note.
  - The × also closes the sheet, keeping the choices.
  - Visuals: VIS-W03, VIS-W04.
- **UXJ-P03:**
  1. Tap "Your name in the disclosure line": the sheet's field takes focus, with the help under it.
  2. Done or Enter puts the value in the row.
  - For a number: "From 1 to 20." under the field; only digits are accepted.
  - Visuals: VIS-W05, VIS-W06.
- **UXJ-P04:**
  1. Save: the button shows the spinner and "Saving…", and the rows wait.
  2. On success the bar slides away.
  3. If the node refuses a setting, its reason shows under that setting, and the bar stays for another try. The other settings save.
  - Refusal texts in the mock:
    - "Must be from 1 to 20.";
    - "Choose at least one.";
    - "This is required.";
    - "The node could not save this setting: its disk is full."
  - Visuals: VIS-W07, VIS-W08.
- **UXJ-P05:**
  - The New run sheet shows the model's settings with the same rows:
    - "Thinking" is a switch;
    - "Effort" is a choice row opening the choice sheet.
  - "Auto approve tools" shares the label style.
  - Visuals: VIS-W09, VIS-W10.

## Screen And Surface Specification

| Surface ID | Surface | Entry | Purpose | Layout | Visual |
| --- | --- | --- | --- | --- | --- |
| UIS-P01 | Application Configure (phone) | App ⋮ → Configure | Change an app's agents and settings | Header; readiness notice if any; per agent: avatar + name, Runtime, Model, model settings, Folder; "Settings": setting rows; key line; Save bar when changed | VIS-W01..W08 |
| UIS-P02 | New run (phone) | Run list + | Start a run | Agent, Folder, Runtime, Model, model settings, Auto approve tools, Create run | VIS-W09, VIS-W10 |

## Interaction And State Transitions

| ID | From | Trigger | Feedback | Result | Next |
| --- | --- | --- | --- | --- | --- |
| TR-P01 | Clean | Tap a row | Sheet opens | Editing | Done, × |
| TR-P02 | Sheet | Done / Enter / × | Sheet closes | Row shows the value; Save bar if changed | Save |
| TR-P03 | Changed | Save | Spinner, "Saving…" | Saved: bar leaves | — |
| TR-P04 | Changed | Save refused for a setting | Red line under it | Bar stays | Fix, Save |
| TR-P05 | Changed | Change back to the saved value | — | Bar leaves | — |

## State Behavior

| State | Trigger | Presentation | Actions | Visual |
| --- | --- | --- | --- | --- |
| Clean | Open | No Save bar | Tap rows | VIS-W01, W02 |
| Changed (app running) | Any change | Bar with "Changes apply to Lead Radar’s new work. Agents working now keep their current settings." and Save | Save | VIS-W04 |
| Saving | Save | "Saving…" with spinner; rows disabled | — | VIS-W07 |
| Refused | Node refuses | Red reason under the setting; bar stays | Edit, Save | VIS-W08 |
| Readiness problem | Runtime not ready | The 781 amber notice (unchanged) | Check again | Baseline |
| Long label | e.g. "Maximum leads per search" | One line at 390 px; the value truncates first | — | VIS-W02 |

## Content, Labels, Validation, And Feedback

- **Labels and help:** from the application's manifest (illustrative here: Lead Radar's).
- **Fixed text:**
  - "Choose", "Not set", "Saved";
  - "N of M chosen";
  - "All N", "None", "N of M";
  - "Done", "Save", "Saving…";
  - "From <min> to <max>.";
  - "Default" (model option);
  - "Keys change in AutoByteus on your computer."

### Form And Input Validation

| Field | Type | Rule | Trigger | Message |
| --- | --- | --- | --- | --- |
| Number with range | Number sheet | Digits only; min..max | Save (node) | "Must be from 1 to 20." |
| Required multi-choice | Multi-choice | At least one | Save (node) | "Choose at least one." |
| Required text/choice | Text, choice | Not empty | Save (node) | "This is required." |
| Any | — | Node failure | Save | The node's reason, e.g. "The node could not save this setting: its disk is full." |

## Responsive And Platform Behavior

| Context | Range | Layout | Interaction |
| --- | --- | --- | --- |
| Phone | `/mobile`, checked at 390×844 | Single column, full-screen sheets from the bottom | Tap rows; the keyboard opens in text sheets; numeric keyboard for numbers |
| Desktop | — | Unchanged | — |

## Accessibility And Keyboard Behavior

- **Rows** are buttons named by label and value, with `aria-expanded` for their sheet.
- **Help:** the sheet's help is tied to its field (`aria-describedby`). The row's help line is plain text read after the row. Errors use `role=alert`.
- **Checkbox options** use `role=checkbox` with `aria-checked`.
- **Switch rows** use `role=switch`.
- **Lock icon** is named "Changed on your computer".
- **Focus:** a sheet takes focus when it opens; in a text or number sheet, the field takes it.
- **Contrast:**
  - labels are slate-700 on white (was slate-500);
  - help text is slate-500;
  - errors are red-700.

## Motion And Transitions

- Save bar: slides up in 200 ms ease-out and down in 150 ms ease-in.
- Sheets: the existing `MobileBottomSheet` motion.
- Reduced motion: follows the baseline.

## Data, Contract, And Mock Boundaries

| Boundary | UI dependency | UI reference | Production |
| --- | --- | --- | --- |
| Setting kinds and descriptions | Rows, help | `phoneApplicationsWorld.ts` Lead Radar settings | The application manifest's `configurationFields` (kind, label, description, options, min/max, required) |
| Save and per-setting refusals | Error lines | Scripted: range, required, `configure_refused` (first changed setting: disk full) | The node returns refusals keyed by setting; other settings save |
| Model schema | Model rows | Mock schemas | The model's config schema, as on the desktop |

## Final Visual Reference Inventory

Phone 390×844 at 2×, touch. All images are in `visual-references/`.

| Visual ID | State | Image | Requirements-defining | Illustrative |
| --- | --- | --- | --- | --- |
| VIS-W01 | Configure top | `VIS-W01-phone-configure-top.png` | Agent rows, Settings rows, help, no Save bar | Values |
| VIS-W02 | Settings rows | `VIS-W02-phone-configure-settings-rows.png` | Every kind as one row style, "All 9", key row with lock | Labels and help text (manifest) |
| VIS-W03 | Multi-choice sheet | `VIS-W03-phone-multi-choice-sheet.png` | Checkbox rows, count, Done | Site names |
| VIS-W04 | Changed | `VIS-W04-phone-changed-save-bar.png` | "6 of 9", Save bar with note | — |
| VIS-W05 | Text sheet | `VIS-W05-phone-text-sheet.png` | Field, help, Done | Help text |
| VIS-W06 | Number sheet | `VIS-W06-phone-number-sheet.png` | Field, "From 1 to 20." | Range |
| VIS-W07 | Saving | `VIS-W07-phone-saving.png` | Spinner, "Saving…", rows waiting | — |
| VIS-W08 | Refused at setting | `VIS-W08-phone-refused-at-setting.png` | Red line under the setting; "6 of 9" saved; bar stays | Message text |
| VIS-W09 | New run | `VIS-W09-phone-new-run-model-rows.png` | Shared rows: switch and choice; label colour | Agent, model names |
| VIS-W10 | New run Effort sheet | `VIS-W10-phone-new-run-effort-sheet.png` | Choice sheet for a model setting | Options |

## Linked UI Reference Evidence

- **Runnable reference:** `/Users/normy/autobyteus_org/autobyteus-web-design` → `pnpm install`, then `pnpm dev` → `http://127.0.0.1:3789/mobile`. The port is any free one; the project README has the details.
- **Starting states:** `localStorage["autobyteus.prototype.phoneApps"]`:
  - (none);
  - `configure_refused`;
  - `runtime_not_ready`;
  - `vault_unavailable`.
  Remove the key and reload to reset.
- **Ticket record:** `product-ticket.md`.
- **Review notes:** in the Lead Radar design repository's ticket folder.

## Implementation Fidelity Boundary

- **Exact:**
  - the row anatomy;
  - empty-value words and colours;
  - help and error placement;
  - sheet contents;
  - the multi-choice summary rules;
  - Save bar visibility and saving state;
  - per-setting refusals;
  - model rows' labels and the "Default" option.
- **Not prescribed:** the mock world and its refusal rules.
- **Illustrative:** Lead Radar's labels, help text, values and messages.

## Out Of Scope

- Desktop Configure.
- Changing keys on the phone.

## Open Decisions And Risks

- None from design.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state has an applicable final visual reference: `Yes`
- Every section covers the affected scope or is marked: `Yes`
- Recorded values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals are production-quality with no clipping, overlap or drift: `Yes`
- Every visible detail is requirements-defining unless marked illustrative: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Artifact and visual-reference paths agree: `Yes`
