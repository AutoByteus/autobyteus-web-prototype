# UI/UX Specification: switch-model-settings-820 (autobyteus-820)

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: `switch-model-settings-820`; package `autobyteus-820-settings-after-switch` (autobyteus-820)
- Related requirements revision ID: `requirements-doc.md` SR-001 (Approved 2026-12-13), DEC-006 / REQ-010 (commit c246e2ae7b), DEC-007 (commit 04349b48cc), in `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-820-settings-after-switch/tickets/in-progress/autobyteus-820-settings-after-switch/`
- Related requirement, behavior, acceptance-criteria, and decision IDs: UC-003, UC-005, UC-006; REQ-003, REQ-004, REQ-005, REQ-007, REQ-010; AC-004, AC-006, AC-007, AC-008; DEC-004, DEC-006, DEC-007
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Review URL: `http://127.0.0.1:3820/workspace` and `/mobile` (LAN `http://192.168.2.158:3820/…`)
- Explicit user-confirmation reference:
  - Round 1: the founder's feedback, relayed by the Solution Designer on 2026-12-13: "Yeah, it's much better now. Can you please make a cancel on the left and switch and continue on the right?" Before that, he asked for a card that fits its content, with the buttons right under the rows.
  - Round 2 (revision 262c1cb8): **approved in the founder's name by the Solution Designer under DEC-007**, 2026-12-13. The founder's words: "afterwards you will check the logic and the consistencies if everything working, it's one automatic approve".
- Final check date: 2026-12-13

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo` (read only)
- Selected frontend application or product surface: `autobyteus-web`, covering:
  - the failed turn's card and its Switch model form;
  - a run's Settings (desktop Agent Configuration, phone Settings).
- Pinned source commit or revision: `origin/personal@631ac539d605f14134c66cd90d0b150687379dfc`
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- UI reference revision or commit:
  - accepted base: `personal` `c35a122c`, which holds the baseline refresh `run-settings-baseline-refresh-820`;
  - approved design: 262c1cb8;
  - the integrated revision is recorded in `product-ticket.md`.
- Ticket folder: `tickets/done/switch-model-settings-820/`
- Baseline report path: `ui-baseline-report.md` (section run-settings-baseline-refresh-820) and `tickets/done/run-settings-baseline-refresh-820/`

## Problem And Design Rationale

- User problem and intent (the founder, 2026-12-13):
  - The failed turn's Switch model form offered only a model list, with no thinking or fast settings: "it should show me thinking if and either fast or not. basically just the same configuration when we see in the setting place".
  - The form did not look like Settings: "why not similar ui experience".
  - After a switch, the run's Settings still showed the old model: "i have already switched the runtime model, but the setting still shows the old".
- Key UX decisions and why they were chosen:
  - **DC-01**: the form *is* Settings' model area. The same capability uses the same component, so on the desktop it is Settings' card rows and on the phone it is the phone Settings' rows. Nothing new to learn, and nothing drifts later.
  - **DC-02**: the suggestion stays first and preselected, and is marked "Suggested" while it is chosen.
  - **DC-03**: the explanation line is removed. The button already says what happens.
  - **DC-04**: the chosen settings travel with the switch.
  - **DC-05/06**: open Settings follows the run. With unsaved edits it keeps them (DEC-004) and says what the run uses now, with Refresh, because silently overwriting a person's edit is worse than one line.
  - **DC-07**: source line: a person's switch shows none; a Model Router switch shows its reason and "Model Router · runtime switch", without "View decision" (DEC-006, REQ-010).
  - **DC-08** (round 2): the card is no wider than its rows, with Cancel then Switch and continue right under them, at its right (founder).
- Alternatives considered and why they were rejected:
  - A new compact picker with its own settings chips: a second look for the same capability, which the founder rejected.
  - Replacing unsaved edits on a switch: it loses a person's work without warning (DEC-004).
  - A new "runtime switch" source kind for a person's switch: rejected by the Solution Designer (DEC-006).
  - A full-width form with buttons at the far right (round 1): rejected by the founder.
  - Renaming the button "Save": rejected, because Save in Settings stores a change without running anything, while this button switches and runs the turn.

## Scope And Experience Goal

- User or actor: a person whose agent turn failed (desktop or phone); the Model Router, which switches a running copy at a usage limit.
- Context: a conversation whose last turn failed; a run's Settings, which may be open while the run is switched by this screen, another screen, or the Model Router.
- Goal: pick another model that can run now, with that model's settings, and continue; afterwards, see the run's real model and settings everywhere.
- Observable success:
  - the form shows the same rows as Settings;
  - after Switch and continue, the conversation shows "Agent runtime changed" and the continue;
  - Settings shows the new runtime, model and settings, locked while the run runs.
- In-scope surfaces and journeys: UIS-001..UIS-004; UXJ-001..UXJ-004.
- Non-goals: a Settings redesign; autobyteus-815, 771 and 777; anything new for a standalone run or a root Team member's source line.

## Related Requirements And Acceptance Criteria

| Behavior / Requirement / AC ID | UI/UX Obligation | Covered Journey / Surface / State |
| --- | --- | --- |
| REQ-004 (UC-003, AC-004) | The Switch model form offers Settings' model rows: runtime, then model, then that model's settings. It offers only models that can run now (83 RI-1), with the suggestion first and preselected. It has no Workspace or Tool approval row. | UXJ-001; UIS-001, UIS-002; VIS-001..003, 006, 013, 014 |
| REQ-005 (AC-006) | The switch applies the chosen runtime, model and settings; Settings shows them. | UXJ-001; UIS-003; VIS-004, 005, 015 |
| REQ-003, REQ-007 (UC-005, AC-007, AC-008), DEC-004 | Open Settings follows a switch made elsewhere. Without edits it changes in place. With unsaved edits, it keeps them and shows a note with Refresh, and Save waits. | UXJ-002; UIS-003; VIS-009, 010, 016 |
| REQ-010, DEC-006 (UC-006) | A person's switch shows no source line. A Model Router switch shows the reason and "Model Router · runtime switch", never "View decision". The lock line of a running copy stays beside the current values. | UXJ-003; UIS-004; VIS-011, 012 |
| 83 RI-1, kept outcomes | The empty state and the refusal keep their texts; a refusal keeps the form. | UXJ-004; VIS-007, 008 |

## Visual Language

- Existing product language to preserve:
  - the failed-turn card: red tint, red left rule, Continue / Switch model;
  - Settings' card rows: a 6 rem label column, 13 px text, 2.25 rem minimum row height;
  - Settings' model menu (ChatModelMenu), thinking control (ChatThinkingControl) and option toggles (ChatModelOptionControl);
  - the phone Settings rows with bottom sheets (MobileChoiceSheet, MobileModelSettingRows).
- Layout structure and visual hierarchy:
  - The form opens inside the failed-turn card, under Continue / Switch model, as a white card.
  - Its rows read top to bottom: Model, Thinking, then each other setting of the chosen model (e.g. Fast mode).
  - The buttons are directly under the last row.
- Grid, dimensions, spacing, and density:
  - Desktop card: `w-full max-w-lg` (at most 32 rem / 512 px; narrower when the chat is narrower), padding 16 px sides, 8 px top, 12 px bottom, margin-top 12 px.
  - Desktop buttons: an 8 px gap, 8 px below the rows, right-aligned.
  - Phone card: the conversation width, padding 16 px sides, 4 px top, 12 px bottom.
  - Phone buttons: 12 px below the rows. Cancel keeps its own width (20 px side padding); Switch and continue fills the rest of the row. Both are at least 44 px tall.
- Typography: unchanged product type.
  - Rows: 13 px on the desktop; the phone rows' own size.
  - Buttons: 14 px, weight 500.
  - "Suggested" chip: 11 px, weight 500.
  - Settings note: the existing note size (desktop) and 14 px / 20 px (phone).
- Color values and semantic roles:
  - Form card: white, border gray-200, `shadow-sm`.
  - Primary button: #2563eb (hover #1d4ed8), white text.
  - Secondary button: white, #d1d5db border, #1f2937 text.
  - "Suggested" chip: blue-50 background, blue-700 text.
  - "Switched" note: the existing warning note on the desktop (amber text, warning icon, blue Refresh link). On the phone, an amber-50 row with an amber-200 border, amber-900 text, a warning icon and a blue Refresh.
- Surfaces, borders, radii, shadows, elevation, and layering:
  - form card: 12 px radius (`rounded-xl`);
  - buttons: 6 px radius;
  - chip: full radius;
  - phone note: 12 px radius.
- Controls, icons, imagery, and media assets:
  - Settings' own controls (menu chevron, lightbulb Thinking, lightning Fast).
  - While submitting, a spinning arrow-path icon and "Switching…".
- Hover, active, focus, selected, disabled, validation, and feedback treatment:
  - Buttons keep their focus ring: 2 px white, then 4 px #3b82f6.
  - Disabled: 0.6 opacity, not-allowed cursor.
  - While submitting, both buttons are disabled (and the phone rows); a change of the desktop rows while submitting is not sent, because the request already left.
  - The chosen Fast toggle shows Settings' selected blue pill.

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Switch model form | Settings' model rows inside the failed turn | desktop / phone; loading, empty, form, submitting, refused | `components/conversation/TurnFailureSwitchPicker.vue` |
| Settings card, Model row | accepts the node's list of what can run now and a suggestion | "Suggested" chip while the suggestion is chosen; it wraps under the menu when the row is narrow | `components/run-settings/RunSettingsCard.vue` |
| Model menu | a "Suggested" group above Runtimes when a suggestion is given | as in Settings | `components/chat/ChatModelMenu.vue` |
| Desktop Settings note | "This run now uses {{model}} ({{runtime}})." with Refresh | shown only with unsaved edits when the run changed | `components/workspace/config/ExistingRunConfigEditor.vue`, `stores/existingRunConfigStore.ts` |
| Phone Settings note | the same sentence with Refresh, as an amber row above the rows | the same condition | `components/mobile/views/MobileRunSettings.vue`, `prototype/mobile-runs/mobileRunSettingsStore.ts` |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-001 | Person, desktop or phone | a failed turn with Continue / Switch model | switch to another model with its settings and continue | conversation shows "Agent runtime changed" and the continue; Settings shows the new values, locked | REQ-004, REQ-005, AC-004, AC-006 |
| UXJ-002 | Person with the run's Settings open | Settings open; the run is switched elsewhere | see the run's real model | in place (no edits) or note + Refresh (edits kept) | REQ-003, REQ-007, AC-007, AC-008, DEC-004 |
| UXJ-003 | Model Router; person watching a running Team copy member | member Settings open, locked, "Team default" | see the router's switch | new values, reason, "Model Router · runtime switch", lock line | REQ-010, DEC-006 |
| UXJ-004 | Person, no alternative or a refusal | failed turn | understand why no switch happened | empty sentence with Cancel; or the refusal line with the form kept | 83 RI-1 |

## Journey Details

- **UXJ-001**:
  1. The person clicks **Switch model**. The form opens under the buttons and scrolls into view ("Looking for models that can run now…" while the node is read).
  2. The suggestion is preselected, with its defaults (VIS-001, VIS-013).
  3. The Model menu (desktop) or Model sheet (phone) lists the "Suggested" group first, then runtimes (VIS-002, VIS-014). Picking another model resets its settings to that model's defaults.
  4. The person sets Thinking and the other settings (VIS-003).
  5. **Switch and continue** turns into "Switching…" with a spinner; both buttons (and the phone rows) are disabled.
  6. On success, the form and the card's buttons close. The conversation adds "Agent runtime changed from … to …" and "Continued after an error", and the run reads Running (VIS-004).
  7. Settings shows the new runtime, model and settings, locked (VIS-005, VIS-015).
  8. **Cancel** closes the form with nothing changed.
- **UXJ-002**:
  - Without unsaved edits, open Settings replaces its values with the run's new runtime, model and settings (as VIS-005).
  - With unsaved edits, the edits stay and the note appears: "This run now uses GPT-5.6 Sol (Codex App Server)." [Refresh]. Save is disabled and the header shows the live status (VIS-009, VIS-016).
  - **Refresh** shows the run's current values and removes the note (VIS-010).
- **UXJ-003**: about 20 s after the load in the reference (the real trigger is the router's usage-limit switch), the open member Settings changes in place:
  - the new model;
  - the router's reason as the card's first line;
  - "Model Router · runtime switch" under the rows, in place of "Team default";
  - the lock line "Stop this copy to change its model; its next message resumes it on the new model." stays (VIS-011 → VIS-012).
- **UXJ-004**:
  - With no other model that can run now, the card reads "No other model can run now; continue after the reset." with Cancel (VIS-007).
  - A refused switch shows the existing refusal line above the form ("Couldn't switch: the runtime refused this model. Nothing changed."), and the form stays with its choices (VIS-008).

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Switch model form, desktop | `/workspace` → a failed run → Switch model | choose model + settings; Switch and continue | card ≤ 512 px: Model (with Suggested chip), Thinking, other settings; Cancel, Switch and continue at the right | VIS-001..003, 006..008 |
| UIS-002 | Switch model form, phone | `/mobile` → a failed run → Switch model | the same | rows: Runtime, Model (help "Suggested"), Thinking, model settings; Cancel + full-width Switch and continue | VIS-013, VIS-014 |
| UIS-003 | Run Settings after a switch | gear (desktop) / ⋮ → Settings (phone) | show the run's real values | existing Settings; note + Refresh with unsaved edits | VIS-005, 009, 010, 015, 016 |
| UIS-004 | Team copy member Settings | tree → Team copy → member → gear | show a router switch | existing card; reason line, source line, lock line | VIS-011, VIS-012 |

## Interaction And State Transitions

| Transition ID | Surface / From State | User Action Or System Trigger | Immediate Feedback | Resulting State | Relevant Data Or Side Effect | Next Available Actions |
| --- | --- | --- | --- | --- | --- | --- |
| TR-001 | Failed card | Switch model | form opens, loading line | form with suggestion preselected, or empty | reads what can run now and the suggestion | change rows, Cancel, Switch and continue |
| TR-002 | Form | pick another model | row updates; settings rows change to that model's | its defaults | none | as above |
| TR-003 | Form | change a setting | the row shows the value | form | none | as above |
| TR-004 | Form | Switch and continue | "Switching…", buttons disabled | card closed; markers added; Running | run's runtime, model and settings changed; turn continued | Settings, stop |
| TR-005 | Form | Cancel | form closes | failed card | none | Continue, Switch model |
| TR-006 | Form submitting | refusal | refusal line | form kept | nothing changed | retry, Cancel |
| TR-007 | Settings open, no edits | run switched elsewhere | values change in place | locked if running | none | — |
| TR-008 | Settings open, edits | run switched elsewhere | note + Refresh; Save disabled | edits kept | none | Refresh, Cancel edits |
| TR-009 | Settings with note | Refresh | note goes | run's current values | edits dropped | — |
| TR-010 | Member Settings (running copy) | Model Router switch | values, reason and source line change in place | locked, lock line kept | `model_router`, taskKind "runtime switch" | — |

## State Behavior

| Surface / State | Trigger | Required Presentation And Copy | Available Actions | Recovery Or Exit | Visual ID |
| --- | --- | --- | --- | --- | --- |
| Form / loading | open | spinner + "Looking for models that can run now…" | — | resolves | — |
| Form / suggested | suggestion can run | rows with suggestion and defaults; "Suggested" chip / help | rows, Cancel, Switch and continue | Cancel | VIS-001, VIS-006, VIS-013 |
| Form / model without thinking | e.g. mock/gpt-prototype | Thinking row "Not available for this model" | same | — | (as round-2 capture) |
| Form / empty | nothing else can run | "No other model can run now; continue after the reset." | Cancel | Cancel | VIS-007 |
| Form / submitting | Switch and continue | "Switching…" + spinner; buttons (and phone rows) disabled | — | outcome | — |
| Form / refused | refusal | existing refusal line; form kept | rows, Cancel, Switch and continue | retry | VIS-008 |
| Settings / switched, clean | switch | new values; locked while running | — | — | VIS-005, VIS-015 |
| Settings / switched, edits | switch with edits | note "This run now uses {{model}} ({{runtime}})." + Refresh; Save disabled | Refresh, Cancel | Refresh | VIS-009, VIS-016 |
| Member Settings / router switch | usage limit | reason line; "Model Router · runtime switch"; lock line | Stop (header) | — | VIS-012 |

## Content, Labels, Validation, And Feedback

- Product voice and wording conventions to follow: few words; the same capability uses the same words as Settings.
- Exact labels, headings, and action text for new or changed controls:
  - "Switch and continue", "Cancel", "Switching…", "Suggested";
  - row labels from Settings: Model, Thinking, Fast mode (desktop); Runtime, Model, Thinking, Reasoning Effort, Fast mode (phone);
  - "This run now uses {{model}} ({{runtime}})." (zh-CN "此运行现在使用 {{model}}（{{runtime}}）。") with "Refresh".
- Removed: "Switches this run to the model you pick, then continues the failed turn."
- Empty, error, and recovery messages (unchanged): "Looking for models that can run now…", "No other model can run now; continue after the reset.", and the switch outcomes' texts.

### Form And Input Validation

| Field / Control | Input Type | Required | Validation Rule | Validation Trigger | Exact Message |
| --- | --- | --- | --- | --- | --- |
| Model | menu / sheet | yes (preselected when a suggestion exists) | only models that can run now | — | Switch and continue disabled until a model is chosen |
| Model settings | Settings' controls | no | the model's own schema | — | none |

## Responsive And Platform Behavior

| Viewport Or Context | Range Or Condition | Layout And Navigation Changes | Interaction Changes |
| --- | --- | --- | --- |
| Desktop | `/workspace` | card ≤ 512 px; the "Suggested" chip wraps under the menu when the row is narrow (VIS-006) | menus and popovers as in Settings |
| Phone | `/mobile` (412 px) | phone Settings rows; Cancel left, full-width-remainder Switch and continue | each row opens its bottom sheet |

## Accessibility And Keyboard Behavior

- Accessibility target: the existing product's (no new target).
- Focus order, focus movement, and focus return:
  - The rows come first, then Cancel, then Switch and continue (document order).
  - Opening the form scrolls it into view without moving focus.
- Keyboard interaction for new or changed controls: Settings' own menu, thinking control and toggles; native buttons.
- Roles, names, states, and live announcements:
  - The form is `role="group"`, named "Switch model and continue".
  - The loading and empty lines are `role="status"`.
  - Switch and continue has `aria-busy="true"` while submitting.
  - The desktop switched note uses the existing note (`role="alert"` for the warning tone); the phone note is `role="alert"`.
- Contrast of new or changed text and UI boundaries: the existing tokens (blue-700 on blue-50; amber-900 on amber-50; white on #2563eb).

## Motion And Transitions

- Motion: the form scrolls into view smoothly, or instantly with reduced motion. The spinner spins while loading and submitting (`motion-reduce:animate-none`).
- Durations and easing: browser default smooth scroll.
- Reduced-motion behavior: no scroll animation, no spin.

## Data, Contract, And Mock Boundaries

| Boundary / Data | UI Dependency | UI Reference Behavior | Production Behavior Required Or Still Unknown |
| --- | --- | --- | --- |
| What can run now, suggestion | form options and preselection | fixture node readings (`prototype/turn-failure/`) | the node's existing readings (83) |
| Switch with settings | `llmConfig` sent with the runtime and model | simulated `continueFailedTurn` carries it | the switch request carries the chosen settings (REQ-005) |
| Switch made elsewhere | open Settings follows | a localStorage + storage-event channel between tabs (`switchElsewhere.ts`) | the run's live updates to every open screen |
| Model Router usage-limit switch | member card | a hidden seed switches the member 20 s after the load (`usageLimitSwitch.ts`) | the router's real switch; source `model_router`, taskKind "runtime switch", choiceReason |
| Model names, runtimes, reasons, run titles | display | invented fixture values | — |

## Final Visual Reference Inventory

All images are in `visual-references/`: desktop at 1440×900, phone at 412×915 @2x.

| Visual ID | Journey / Surface / State | Viewport | Image Path | Requirements-Defining Visible Details | Explicitly Illustrative Fixture Content Or Permitted Variation |
| --- | --- | --- | --- | --- | --- |
| VIS-001 | UXJ-001 form, suggestion | desktop | `visual-references/VIS-001-desktop-switch-form-suggested.png` | card size, rows, chip, buttons' order and place | model names, error text |
| VIS-002 | model menu | desktop | `visual-references/VIS-002-desktop-switch-form-model-menu.png` | Suggested group first, then Runtimes | counts, names |
| VIS-003 | settings chosen | desktop | `visual-references/VIS-003-desktop-switch-form-settings-chosen.png` | High, Fast selected | — |
| VIS-004 | after switch, conversation | desktop | `visual-references/VIS-004-desktop-after-switch-conversation.png` | card closed; markers; Running | texts of the marker rows (existing) |
| VIS-005 | Settings after switch | desktop | `visual-references/VIS-005-desktop-settings-after-switch.png` | new runtime/model/High/Fast, locked | workspace, tool approval |
| VIS-006 | other suggestion, narrow row | desktop | `visual-references/VIS-006-desktop-switch-form-other-model.png` | chip wraps under the menu | names |
| VIS-007 | empty | desktop | `visual-references/VIS-007-desktop-switch-form-empty.png` | sentence + Cancel at right | failure title |
| VIS-008 | refused | desktop | `visual-references/VIS-008-desktop-switch-refused.png` | refusal line, form kept | — |
| VIS-009 | Settings, switched with edits | desktop | `visual-references/VIS-009-desktop-settings-switched-with-edits.png` | note + Refresh; Save disabled; edits kept | — |
| VIS-010 | after Refresh | desktop | `visual-references/VIS-010-desktop-settings-after-refresh.png` | run's current values, no note | values chosen in the other tab |
| VIS-011 | member before router switch | desktop | `visual-references/VIS-011-desktop-team-member-before-router-switch.png` | Team default; lock line | names |
| VIS-012 | member after router switch | desktop | `visual-references/VIS-012-desktop-team-member-after-router-switch.png` | reason line; "Model Router · runtime switch"; lock line; no View decision | reason text |
| VIS-013 | phone form | phone | `visual-references/VIS-013-phone-switch-form.png` | rows; Cancel left, Switch and continue fills | names |
| VIS-014 | phone model sheet | phone | `visual-references/VIS-014-phone-switch-form-model-sheet.png` | SUGGESTED group first | names |
| VIS-015 | phone Settings after switch | phone | `visual-references/VIS-015-phone-settings-after-switch.png` | new values, locked rows, stop icon | status word (live status of the fixture run) |
| VIS-016 | phone Settings, switched with edits | phone | `visual-references/VIS-016-phone-settings-switched-with-edits.png` | amber note + Refresh above rows; Save disabled | — |

## Linked UI Reference Evidence

- Runnable UI reference: `/Users/normy/autobyteus_org/autobyteus-web-design` (branch `personal`)
- Ticket record: `tickets/done/switch-model-settings-820/product-ticket.md`
- Run instructions: `ui-reference-runbook.md`, section switch-model-settings-820
- Relevant supporting artifacts: `design-review-notes.md` (DC-01..DC-08, alternatives, limitations); `review-round-1/`, `review-round-2/`
- Relevant journey, transition, or scenario IDs: UXJ-001..004, TR-001..010
- Mocked boundaries and limitations:
  - A switch made by "another screen" is simulated between two tabs of one browser.
  - The router switch fires on a timer after load.

## Implementation Fidelity Boundary

- Exact behavior and visible design implementation must preserve:
  - the form uses Settings' own row components, with the same rows and controls as Settings;
  - the card size and button order (Cancel, Switch and continue);
  - the suggestion first, preselected and marked;
  - the settings sent with the switch;
  - open Settings following a switch: in place, or note + Refresh with edits kept;
  - the source-line rules (DEC-006).
- UI reference state, fixtures, and simulated mechanisms that do not prescribe production architecture:
  - `prototype/turn-failure/*`, including the storage-event channel and the hidden seeds;
  - the prototype stores' `runChangedTo` field.
- Fixture content or visible details explicitly allowed to vary: model and runtime names, counts, reasons, run titles, error texts.
- Permitted responsive or platform variation: the chip wrapping on narrow rows; the card narrower than 512 px when the chat is narrower.
- Existing design-system constraints: TurnFailureButton, RunSettingsCard, ChatModelMenu, MobileChoiceSheet, MobileModelSettingRows.

## Out Of Scope

- A Settings redesign; autobyteus-815, 771 and 777.
- A source line for a person's switch.
- Anything new for a standalone run or a root Team member.

## Open Decisions And Risks

- None open. The label stays "Switch and continue" (the Solution Designer's recommendation to the founder).

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed to define the approved experience has an applicable final visual reference: `Yes` (the loading and submitting states are transient and described in text)
- Every section covers the affected scope or is marked `Unchanged — follows baseline` or `N/A`: `Yes`
- Recorded visual, content, responsive, accessibility, and motion values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals are production-quality and contain no unintended placeholders, generic starter styling, clipping, overlap, or visual drift: `Yes`
- Every visible detail is requirements-defining unless an explicit illustrative or permitted-variation entry says otherwise: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Design repository artifact and visual-reference paths agree with this specification: `Yes`
