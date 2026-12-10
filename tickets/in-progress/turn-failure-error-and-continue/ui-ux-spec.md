# UI/UX Specification: the failed-turn card, Continue, Switch model, and the Error status (turn-failure-error-and-continue, autobyteus-83)

## Status And User Confirmation

- Status: `Approved` (2026-12-10). The user confirmed the experience and decided that the Solution Designer's consistency check completes the approval; the Solution Designer checked this specification (design branch `0b666746`, with VIS-001 and VIS-008 viewed), answered with two fixes, added the user's rule ("yes one rule"), and declared that with those in it is consistent and approved. The two fixes and the rule are in this revision.
- Request / ticket: `turn-failure-error-and-continue` (Project Task `autobyteus-83`, Project `project_f34a9537-07d7-449a-b78f-16368f1aa619`); ticket record `product-ticket.md` in this folder.
- Related requirements revision ID: `SR-002` (approved); solution design `SR-003` (server side, context only). The requirements still read the old way for RI-1, RI-5, RI-6 and RI-7 (below) until the Solution Designer integrates them with this result.
- Related requirement, behavior, acceptance-criteria, and decision IDs: UC-001..UC-007, UC-009..UC-014 (UC-008's card, UC-010's Continue removal); REQ-003, REQ-004, REQ-005, REQ-007, REQ-009, REQ-010 (REQ-001/002/006/008 are server behavior the card shows); AC-001..AC-003, AC-008, AC-009, AC-012..AC-015; DEC-001, 003, 006, 007, 011, 012, 014.
- Design repository/root: `/home/autobyteus/workspace/autobyteus-web-prototype` (default branch `personal`).
- Review URL (the UI reference's normal entry points, no preview-only state): desktop <http://127.0.0.1:4830/workspace>; phone <http://127.0.0.1:4830/mobile>.
- Explicit user-confirmation reference: the user (Ryan), in this Product conversation on 2026-12-10, after trying the runnable reference on desktop and phone: *"Now I am satisfied to ask a solution designer to verify to check the consistency. If everything works, if a solution designer thinks it's consistent and logically, then it's automatically approved."* The approval is therefore conditional on the Solution Designer's check; the design repository integration waits for it.
- Solution Designer's consistency check (the approval condition): 10:30 UTC, 2026-12-10, answer (b), two fixes: (1) the "Notice-only message" row is a UI-reference stand-in with no production change; (2) the full-message rule is stated once for any row with a `preface`, naming Model Routing's continue row as the second case. Then, from the user's own words to the Solution Designer ("yes one rule"), case 3, the user's message after a Settings switch, was added. Their closing words: "Once the two fixes and this rule are in, it is consistent and approved."
- Final check date: 2026-12-10 (the journeys and every state in the Final Visual Reference Inventory were clicked through in the browser at 1440×900 and 390×844; see Final Consistency Check).

## Repository And Baseline Provenance

- Source repository: `/home/autobyteus/workspace/autobyteus-workspace` (read only).
- Selected frontend application or product surface: `autobyteus-web` (the desktop app's web UI and the phone's `/mobile` view, one code base).
- Pinned source commit or revision: the baseline's whole-frontend pin is `d74f75a51ab7dc47d42a13f33e0f943c3a230ad7`, with the scoped refreshes recorded in `ui-baseline-report.md` (the phone's run screen reflects `e4f4b3e1765669cf2c411652770199234ff6c214`). The current source is `origin/personal@0d5ff8db689e60ccb7a866249f15f9736a5fa954`; the known difference is stated under Implementation Fidelity Boundary.
- Design repository/root: `/home/autobyteus/workspace/autobyteus-web-prototype`; ticket branch `design/turn-failure-error-and-continue`; worktree `/home/autobyteus/workspace/autobyteus-web-prototype-worktrees/turn-failure-error-and-continue`.
- Accepted design base: `28f8921521153798bd573fd98828854edb3ebfde` (`origin/personal`). UI reference revision: the ticket branch head at the final check, `ddc3b229` plus the commit that adds this specification; the integrated revision is recorded in `product-ticket.md`.
- Ticket folder: `tickets/in-progress/turn-failure-error-and-continue/` (moves to `tickets/done/` at integration).
- Baseline report path: `ui-baseline-report.md` (repository root). No baseline ticket was run for this design (a scoped refresh was started and withdrawn by the user as too slow; the drift it found is recorded below and in `product-ticket.md`).

## Problem And Design Rationale

- **User problem and intent.** When an agent's turn fails (here: Codex's usage limit), the desktop app and the phone show "Stopped" and no error, because the failure was only shown live. To go on, the user had to open Settings, switch the runtime and type a filler message. He wants the failure visible, one click to continue, and a way to switch the model from the failure itself.
- **Key UX decisions and why.**
  1. *The failure is a card in the chat, at the failed turn* (the existing red error row, evolved), not a pop-up or toast. It is part of the run's stored history, so it is there after a reload, on the phone and after a restart; a pop-up would be gone.
  2. *Continue and Switch model only on the latest failed turn's card.* Older cards keep their text and lose the buttons; a newer message from anyone removes them. One continue per failure, even from two devices ("Already continued.").
  3. *The status says Error* wherever the run's status shows, live or stopped, until a new turn starts. The Settings panel's badge, which said "Stopped", reads Error too.
  4. *The picker is Settings' own Model row* (label, then the product's model menu: runtimes, then their models), with one addition: a "Suggested" model listed first and preselected. It looks and behaves like the Settings area the user already knows; the first version used a custom radio list and was replaced after review as inconsistent with Settings.
  5. *Only models that can run now are listed* (RI-1). A blocked model, the failed model and a runtime with none left are not listed; there is no "Blocked until …" in the picker. The card still shows when the limit resets.
  6. *One action, "Switch and continue".* It switches the run and continues the failed turn in one step; nothing is typed.
  7. *The continue is a notice, not a typed message.* After a switch the chat shows two rows in this order: the runtime-switch marker ("Agent runtime changed from … to …"), then the "Continued after an error" row. The agent reads one sentence, "Continue the task where it was left off." (RI-5, RI-7); after a switch the hand-over comes first and is shown under "Show the full message" (RI-6).
- **Alternatives considered and why they were rejected.**
  - A toast or banner: not stored, gone on reload, no place for actions. Rejected.
  - Continue automatically when a switch is saved: acts without the user's last word on a task that may hold an irreversible action (DEC-001). Rejected by the requirements.
  - A separate "Switch model" dialog or Settings detour: breaks the flow; the user asked for it from the failure itself.
  - A custom radio list for the picker: different from Settings. Replaced.
  - Showing blocked models greyed with "Blocked until <time>" (the approved text): the user decided against it for now to keep the picker as clean as Settings (RI-1).
  - A second place for Continue in the Activity area or beside the composer: two places for one action. The chat card is the one place; the source's "Jump to latest" brings the user back to it.
  - A long agent-facing message (the error, a safety sentence and the quoted request): confusing for a switched-in agent that never hit the limit; replaced by one sentence (RI-5).

## Scope And Experience Goal

- User or actor: the person who messages agents (standalone, Team member or Org unit) on the desktop app or the phone.
- Context: a turn ended with an error and no answer, on any runtime; the run may be live or stopped.
- Goal: see why it stopped, and get it going again in one or two clicks without typing.
- Observable success: one card at the failed turn with the runtime's message and what to do; status Error; Continue starts one new turn; "Switch model" then "Switch and continue" switches the run and continues in one flow.
- In-scope surfaces and journeys: the card; Continue; the Switch model form and the product's model menu; the notice rows after a continue or a switch; the Error status in the chat header, the run lists, the Settings panel badge and the phone's header and rows; the same on `/mobile`, including a Team member; refusal states; the empty picker.
- Non-goals: automatic continue or retry (DEC-001); Model Routing's own switching (REQ-008); peer-node and application-owned runs (DEC-014); an input that failed before it was sent (DEC-011); native shell changes (DEC-007); anything touching the user's Job Application Team run or node 8001.

## Related Requirements And Acceptance Criteria

| Behavior / Requirement / AC ID | UI/UX Obligation | Covered Journey / Surface / State |
| --- | --- | --- |
| REQ-003, UC-001, UC-003, AC-001 | The card shows the runtime's message and what to do. Usage limit: "<runtime> usage limit reached", the reset time in the viewer's local time when the node's reading knows it, "Switch the model, or continue after the reset." Other failures: the message and "Continue to try again, or switch the model." | UXJ-001; VIS-001, VIS-010, VIS-011, VIS-017 |
| REQ-004, UC-007, AC-002, AC-003, AC-009 | Status reads Error (red dot, the word) wherever the run's status shows, live or stopped, until a new turn starts, including a Team member's row and the phone header | UXJ-007; VIS-001, VIS-015, VIS-016, VIS-017, VIS-021 |
| REQ-005, UC-004, UC-005, AC-005 | The latest failed turn's card offers Continue; one click, nothing typed; pending, then a notice row and a new turn | UXJ-002; VIS-002, VIS-003, VIS-020 |
| REQ-007, UC-010, UC-011, AC-008, AC-009, AC-015 | One continue per failure; older cards keep their text, no buttons; a newer message removes the buttons; the second click shows "Already continued." | UXJ-005, UXJ-006; VIS-012, VIS-013 |
| REQ-009, UC-013, UC-014, AC-012, AC-013, AC-014 | "Switch model" on the card opens the picker (the node's runtimes and models); one action "Switch and continue"; a refusal changes nothing and is shown on the card; the empty state. **RI-1: blocked models are not shown or listed** (the requirement text says "shown blocked, with its reset time"; the user decided otherwise). | UXJ-003, UXJ-004, UXJ-005; VIS-004..VIS-009, VIS-011, VIS-014, VIS-018, VIS-019 |
| REQ-010 | The suggestion is listed first, preselected, labelled "Suggested"; none when the node knows none | UXJ-003; VIS-004, VIS-005 |
| UC-008 (card), UC-009 | The card shows for a Model Routing run too; with nothing usable the card still offers Continue | same card; not separately demonstrated (Out Of Scope) |
| Accessibility (requirements UI section) | Real buttons "Continue the failed turn" and "Switch model and continue"; the picker is a list of radio options; ≥ 44 px touch targets on `/mobile` | Accessibility section; VIS-017, VIS-019 |

## Visual Language

- **Existing product language to preserve:** the red error row (red-50 fill, 4 px red-500 left border, red text, the filled circle-x icon); the product's blue primary and white-with-grey-border secondary buttons; Settings' Model row and the product's model menu (`ChatModelMenu`); the status dot and word presentation (`agentStatusDotClass`, `mobileRunStatusLabel`); the phone's conversation scale (`phone-conversation.css`) and bottom sheet.
- **Layout structure and visual hierarchy:** the card sits in the assistant message of the failed turn, after whatever that turn produced, aligned with the message text column (desktop: right of the 36 px avatar; phone: full width). Inside the card, top to bottom: icon with title; reset line; (other failures: the runtime's message); guidance; the two buttons; (a refusal line); (the Switch form); (usage limit: the "Show the runtime's message" disclosure). The form is a white panel inside the card.
- **Grid, dimensions, spacing, and density:** card `my-4` (16 px), `p-4` (16 px), left border 4 px, right corners 8 px; icon 24 px, text column starts 12 px right of it; reset line 2 px under the title; the runtime's message 4 px under the title; guidance 8 px above; buttons 12 px under the guidance, 8 px apart; refusal 8 px above its text; form 12 px under the buttons. Buttons: 12 px horizontal and 6 px vertical padding, 14 px text, 6 px radius (32 px high on desktop); **44 px high on the phone**, side by side with equal widths. Form: 8 px radius, 12 px padding, 1 px grey-200 border, small shadow; its row is 36 px minimum, the label column 96 px; footer buttons right-aligned, 8 px apart, 12 px under the explanation. On the phone the card margin is 0.6em and its padding 0.8em 0.9em; its text scales with the phone's Text size.
- **Typography:** the product's font stack. Title bold at the base size (16 px; the phone scale applies); reset line, runtime's message and guidance 14 px (`text-sm`); the "Show the runtime's message" summary and the picker's explanation 12 px (`text-xs`); the Model row's label and the menu 13 px (`text-[0.8125rem]`, the product's menu); the full message 12 px monospace, 20 px line height, wrapped.
- **Color values and semantic roles:** card fill #fef2f2, border #ef4444, text #991b1b, title and guidance #7f1d1d, icon #ef4444, summary #b91c1c, message box #fee2e2. Primary button #2563eb (hover #1d4ed8) with white text; secondary white with #d1d5db border and #1f2937 text (hover #f9fafb); disabled 60% opacity. "Suggested" pill: fill #eff6ff, text #1d4ed8, 12 px semibold, fully rounded. Refusal line: #7f1d1d, 14 px medium, with a 16 px information icon. Picker panel: white, border #e5e7eb, text #1f2937; explanation #6b7280. Settings badge: fill #fef2f2, text #b91c1c, dot #ef4444. Status dot: the product's red.
- **Surfaces, borders, radii, shadows, elevation, and layering:** as above; the product's model menu is a popover (1 px grey border, 8 px radius, large shadow, search row, 19 rem wide) that opens above or below the trigger; **on a narrow screen it is the product's bottom sheet** (fixed, 8 px from the sides and the bottom, up to 80% of the height, with a 20% black backdrop).
- **Controls, icons, imagery, and media assets:** Heroicons as the product uses them: circle-x (card), information-circle (the refusal line; and, in the UI reference only, the stand-in notice-row icon), arrow-path (spinner, spins; none under reduced motion), chevron and check (the product's menu).
- **Hover, active, focus, selected, disabled, validation, and feedback treatment:** buttons: hover as above; focus ring 2 px white then 2 px #3b82f6; disabled while a request is pending; the pending Continue shows a spinner and "Continuing…", the pending submit shows a spinner and "Switching…" (both buttons of the card are disabled meanwhile). The model menu: the product's states (hover fill, current runtime dot, check on the current model). Refusals and the empty text are role "status".

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Failed-turn card (`TurnFailureSegment`, new segment type `turn_failure`) | One failed turn, at the turn, with what to do | usage limit with a known reset; usage limit with an unknown reset; other failure; latest (buttons) vs older (no buttons); Continue pending; Switch form open; refusal line; "Show the runtime's message" | `components/conversation/segments/TurnFailureSegment.vue`, dispatched from `AIMessage.vue` |
| Switch form (`TurnFailureSwitchPicker`) | Pick the model to continue on | loading; Model row with the suggestion preselected; Model row with no suggestion ("Choose a model"); empty; submitting | `components/conversation/TurnFailureSwitchPicker.vue`, `prototype/turn-failure/nodeReadingCatalog.ts` |
| Model menu (`ChatModelMenu`, existing, extended) | Choose runtime then model | optional `catalog` (what can run now) and optional `suggested` (listed first). Engineers: filter the product's catalog by the node's reading and add the suggested option; no new chooser | `components/chat/ChatModelMenu.vue` |
| Notice row (`SystemTaskNotificationSegment`, existing, extended) | Platform notices, including the continue notice, and the full message the agent received | label for sender `system.failed_turn_continue`; any notice row with a `preface` shows "Show the full message" (the one rule, under Content) | `components/conversation/segments/SystemTaskNotificationSegment.vue`, `types/segments.ts` |
| User message row (`UserMessage`, existing, extended) | The user's own message, when the next input after a Settings switch carried the hand-over | unchanged row; with a `preface`: the same collapsed "Show the full message" under it (the one rule, under Content; case 3; specified in words, not demonstrated in the UI reference) | `components/conversation/UserMessage.vue` |
| Notice-only message (**UI reference only, no production change**) | A stand-in for the product's current notice row in the older baseline: a message that is only a platform notice is not the agent speaking | information icon in the avatar slot, no agent name. The source already shows every platform notice as its own row; engineers change nothing here and use the product's current notice row (see Implementation Fidelity Boundary). | `components/conversation/AIMessage.vue` (baseline-drift stand-in) |
| Run Settings badge (`RunSubjectHeader`) | Status of the run in its Settings | `active` / `stopped` / **`error`** | `components/run-settings/RunSubjectHeader.vue`, `ExistingRunSettings.vue` |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related Behavior / Requirement / AC IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-001 | The user opens a run whose latest turn failed (live, stopped, reload, phone) | Error status; the card at the failed turn | Understand why it stopped | The user knows the failure and the two actions | REQ-003, REQ-004, UC-001..003, UC-007, AC-001..003 |
| UXJ-002 | The user continues on the same runtime (after the reset) | Latest failed turn's card with Continue | One new turn without typing | Card without buttons; "Continued after an error" row; the agent works; status Idle | REQ-005, UC-005, AC-005 |
| UXJ-003 | The user switches the model and continues | Card with Switch model | Switch and continue in one flow | Two rows (switch marker, continue notice), the agent works on the new runtime, status Idle, Settings shows the new model | REQ-009, REQ-010, UC-013, AC-012, AC-013 |
| UXJ-004 | The user opens Switch model when nothing else can run | Every other runtime blocked or signed out | Know that nothing can run now | "No other model can run now; continue after the reset."; Continue stays | REQ-009, UC-014, AC-014 |
| UXJ-005 | A click that changes nothing | Two screens, or a refused switch | Know why nothing changed | A line on the card; no duplicate turn | REQ-007, REQ-009, UC-011, AC-008, AC-015 |
| UXJ-006 | A newer turn exists | The user types a message, or the continue fails again | Keep one live card | Older cards keep their text without buttons; the newest has them | REQ-007, UC-010, UC-012, AC-008, AC-009 |
| UXJ-007 | The user looks at status anywhere | A failed run, live or stopped | Read Error, not Stopped | Error in the chat header, the run list rows, a Team member's row, the Settings badge, the phone header and rows | REQ-004, UC-007, AC-002, AC-003 |
| UXJ-008 | The same on the phone, including a Team member | `/mobile` | Same outcomes with 44 px targets | Same states | all above, DEC-007 |

## Journey Details

**UXJ-001, UXJ-007: seeing the failure.** Entry: the user opens the run (tree row, phone row, reload, another client). The chat shows the card at the failed turn (after what the turn produced), the header reads Error with a red dot, the run's row in the lists has a red dot. A Team member's row reads Error and its Team row follows the Team rule; the phone's second line reads "Error · in <Team>". The composer is untouched: typing a message is still possible (UXJ-006).

**UXJ-002: Continue.** Click Continue → both buttons are disabled; Continue shows a spinner and "Continuing…" (VIS-002). The run restores if it was stopped; the status leaves Error, goes to Running, then Idle once the agent has answered. The card stays with its text and loses its buttons; one row appears after it: "Continued after an error — Continue the task where it was left off." (VIS-003). No user-message row is added. Alternate: the click is refused (UXJ-005).

**UXJ-003: Switch model and continue.** Click Switch model → the form opens under the buttons, shows "Looking for models that can run now…" while the node's runtimes are read, then the Model row (VIS-004). The Suggested model is preselected and carries a "Suggested" pill; with no suggestion the trigger reads "Choose a model" and "Switch and continue" stays disabled until a pick. The user may open the Model row's menu: search, "Suggested", then "Runtimes" with their model counts; a runtime opens in place (not a side flyout) and lists only the models that can run now (VIS-005, VIS-006). Picking a model sets the row (the pill shows only on the suggested one). **Switch and continue** → the button shows "Switching…" (VIS-007); the run switches, the form closes, the card loses its buttons, and two rows appear in order: "Agent runtime changed — Agent runtime changed from <Runtime> (<model>) to <Runtime> (<model>)." (within one runtime: "Model changed from <model> to <model>."), then "Continued after an error — Continue the task where it was left off." with "Show the full message" (VIS-008, VIS-009). Cancel closes the form and changes nothing.

**UXJ-004: nothing can run.** Switch model → the form says "No other model can run now; continue after the reset." in place of the Model row; "Switch and continue" is disabled; Continue stays on the card (VIS-011). The card's guidance, when the reset is unknown, reads "Switch the model, or continue later."

**UXJ-005: refusals.** Each is a line on the card (role "status") and changes nothing: "Already continued." (another click or screen won; the card then loses its buttons and the other turn shows); "This turn can no longer be continued." (a newer turn exists); "The run was switched to another model in the meantime. Nothing changed."; "Couldn't switch: <the node's reason> Nothing changed." (the form stays open, VIS-014); "Couldn't continue. Nothing changed; try again.". Pending ends in every case.

**UXJ-006: newer turns.** A message typed after a failure runs as any message; the status leaves Error; the old card keeps its text and loses its buttons. When the continue turn fails again, a new card appears with the buttons; the older card has none (VIS-012).

**UXJ-008: the phone.** The same card, full width; the buttons are side by side and 44 px high (VIS-017); the form's Model row wraps the "Suggested" pill under the trigger; the model menu opens as the product's bottom sheet with the page dimmed (VIS-019) and drills into a runtime in place. The run list rows and the run screen header read Error (VIS-016, VIS-017); a failed Team member reads "Error · in <Team>" (VIS-021).

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Run chat with a failed turn (desktop) | `/workspace` → a run → `/chat?id=<run>` | Read the failure, Continue, Switch model | header (title, status), conversation, the card, composer | VIS-001, VIS-010, VIS-012 |
| UIS-002 | Switch form (desktop) | the card's Switch model | Pick a model and Switch and continue | Model row, explanation, Cancel / Switch and continue | VIS-004..VIS-007, VIS-011 |
| UIS-003 | Rows after a continue or a switch | in the conversation after the card | Show what happened | marker row, "Continued after an error" row, full message | VIS-003, VIS-008, VIS-009 |
| UIS-004 | Run Settings panel | the header's Edit Config | Status badge | badge Error | VIS-015 |
| UIS-005 | Phone run list | `/mobile` | Find failed runs and Teams | rows with the red dot | VIS-016, VIS-021a |
| UIS-006 | Phone run screen | a row on `/mobile` | Same as UIS-001 on the phone | header (name, "Error"), conversation, card, composer | VIS-017, VIS-018, VIS-020, VIS-022 |
| UIS-007 | Phone model sheet | the Model row on the phone | Pick a model | the product's bottom sheet | VIS-019 |
| UIS-008 | Phone Team member screen | a member row under a Team | Same for a Team member | header "release_manager — Error · in Release Team" | VIS-021 |

## Interaction And State Transitions

| Transition ID | Surface / From State | User Action Or System Trigger | Immediate Feedback | Resulting State | Relevant Data Or Side Effect | Next Available Actions |
| --- | --- | --- | --- | --- | --- | --- |
| TR-001 | Latest failed card | Continue | Both buttons disabled; "Continuing…" | pending (continue) | one continue claimed | wait |
| TR-002 | pending (continue) | the node accepts | the card loses its buttons; the continue row appears; status Running | continuing | a SYSTEM input starts a new turn; no user-message row | the agent's reply; status Idle |
| TR-003 | pending (continue) | the node refuses | pending ends; a refusal line | card with (or without) buttons per the refusal | nothing changes | Continue, Switch model (unless refused as already continued) |
| TR-004 | Latest failed card | Switch model | the form opens; "Looking for models that can run now…" | form loading | reads the node's runtimes | TR-005, Cancel |
| TR-005 | form loading | the reading arrives | Model row with the Suggested model preselected (or "Choose a model"; or the empty text) | form ready | none | open the menu, Switch and continue, Cancel |
| TR-006 | form ready | Switch and continue | "Switching…"; both card buttons disabled | pending (switch) | the run switches, then continues | wait |
| TR-007 | pending (switch) | the node accepts | the form closes; marker row, then continue row; status Running then Idle | continuing on the new runtime | the switch marker, the continue notice (with the hand-over preface) | the agent's reply |
| TR-008 | pending (switch) | the node refuses | pending ends; "Couldn't switch: … Nothing changed." | the form stays open | nothing changes | choose another model, Cancel, Continue |
| TR-009 | latest failed card | a newer turn starts (any message, any client) | the buttons disappear | older card | none | none |
| TR-010 | any run state | the latest turn failed | status Error everywhere status shows | Error | none | TR-001, TR-004 |
| TR-011 | Error status | a new turn starts | status Running, then Idle | cleared | none | none |
| TR-012 | form | Cancel | the form closes | card as before | none | any |

## State Behavior

| Surface / State | Trigger | Required Presentation And Copy | Available Actions | Recovery Or Exit | Visual ID |
| --- | --- | --- | --- | --- | --- |
| Card, usage limit, reset known | the node's reading knows the reset | "<Runtime> usage limit reached"; "Resets at <local time>"; "Switch the model, or continue after the reset."; "Show the runtime's message" | Continue, Switch model | TR-001, TR-004 | VIS-001 |
| Card, usage limit, reset unknown | no reset in the reading | no reset line; "Switch the model, or continue later." | Continue, Switch model | same | VIS-011 |
| Card, other failure | a failure that is not a limit | "An Error Occurred"; the runtime's message; "Continue to try again, or switch the model." | Continue, Switch model | same | VIS-010 |
| Card, older | a newer turn exists | the same text | none | none | VIS-012 |
| Continue pending | TR-001 | spinner, "Continuing…"; Switch model disabled | none | TR-002, TR-003 | VIS-002 |
| After Continue | TR-002 | card without buttons; the continue row; status Running then Idle | typing a message | none | VIS-003, VIS-020 |
| Switch form, loading | TR-004 | "Looking for models that can run now…" | Cancel | TR-005 | (transient, 0.45 s in the reference) |
| Switch form, with a suggestion | TR-005 | Model row with the suggestion and the "Suggested" pill; "Switches this run to the model you pick, then continues the failed turn." | the menu, Switch and continue, Cancel | TR-006 | VIS-004, VIS-018 |
| Switch form, no suggestion | the node knows none | the trigger reads "Choose a model"; "Switch and continue" disabled | the menu, Cancel | pick a model | (same layout as VIS-004) |
| Model menu | the Model row | search; "Suggested"; "Runtimes" with counts; a runtime opens in place with its runnable models and a back row | choose, search, close | Esc or outside click | VIS-005, VIS-006, VIS-019 |
| Switch form, empty | UC-014 | "No other model can run now; continue after the reset." | Cancel; Continue on the card | continue after the reset | VIS-011 |
| Switch pending | TR-006 | spinner, "Switching…" | none | TR-007, TR-008 | VIS-007 |
| After Switch and continue | TR-007 | marker row, then the continue row with "Show the full message" | typing a message | none | VIS-008, VIS-009, VIS-022 |
| Refusal | TR-003, TR-008 | one line on the card (texts under Content) | per the refusal | none | VIS-013, VIS-014 |
| Status Error | TR-010 | red dot and "Error" in the header, rows, member rows, Settings badge, phone header and rows | none | TR-011 | VIS-001, VIS-015, VIS-016, VIS-017, VIS-021 |

## Content, Labels, Validation, And Feedback

- **Product voice and wording conventions to follow:** short, plain sentences; the product's names for runtimes and models (below); the viewer's local time and locale.
- **Exact labels, headings, and action text for new or changed controls (English, normative):**
  - Card title: usage limit `{runtime} usage limit reached` (`{runtime}` is the product's short runtime label: Codex, Claude SDK, AutoByteus, Antigravity, Grok Build); other failures `An Error Occurred`. Reset line: `Resets at {time}` (the product's local-time format: the time today, otherwise the date and time). Guidance: `Switch the model, or continue after the reset.` / `Switch the model, or continue later.` (reset unknown) / `Continue to try again, or switch the model.`. Disclosure: `Show the runtime's message`.
  - Buttons: `Continue` (accessible name `Continue the failed turn`); `Continuing…`; `Switch model` (accessible name `Switch model and continue`); form: `Looking for models that can run now…`, row label `Model` (the product's), `Suggested`, `Switches this run to the model you pick, then continues the failed turn.`, `Cancel`, `Switch and continue`, `Switching…`, empty text `No other model can run now; continue after the reset.`.
  - Notice rows: label `Continued after an error`; visible text `Continue the task where it was left off.`; toggle `Show the full message`. Marker row: label `Agent runtime changed` (the product's), text `Agent runtime changed from <Runtime> (<model>) to <Runtime> (<model>).` or `Model changed from <model> to <model>.` (server text).
  - Settings badge: `Error`.
- **Server-authored texts (owned by the server design, shown here as sent):** the continue notice's text is the one shared continue sentence `Continue the task where it was left off.` (also Model Routing's continue notice, by the Solution Designer's decision). After a switch the agent receives the unchanged runtime hand-over, a blank line, then that sentence; the notice's optional `preface` holds the hand-over and the component shows `preface`, a blank line, then the sentence. A plain Continue has no preface and no toggle.
- **Empty, error, and recovery messages:** `Already continued.`; `This turn can no longer be continued.`; `The run was switched to another model in the meantime. Nothing changed.`; `Couldn't switch: {reason} Nothing changed.` (the reason in the node's words); `Couldn't continue. Nothing changed; try again.`.
- **Chinese (proposed, not reviewed on screen):** every key has a zh-CN text in `localization/messages/zh-CN/turnFailure.ts`; engineers' translators own the final wording.

### The full-message rule (one rule, decided by the user)

The user's words, to the Solution Designer on 2026-12-10, about showing the hand-over after a Settings switch: **"yes one rule"**.

**Any row whose stored record carries a `preface` (the platform text the agent received in front of that input) shows a collapsed "Show the full message". Expanded, it shows the preface, a blank line, then the row's own text. No row without a `preface` shows it.** The visible text of the row never changes. The component assembles the full text (the combined text is not stored a second time). Three cases:

1. **This ticket's "Continued after an error" row after "Switch and continue"** (demonstrated: VIS-008, VIS-009, VIS-022). A plain Continue on the same runtime has no preface and no toggle.
2. **Model Routing's continue row after its automatic switch** (label "Agent runtime changed", sender `system.usage_limit`). It also carries the hand-over, so it gets the same toggle. Specified in words; not demonstrated in the UI reference.
3. **The user's own message row: the next message typed after a switch in Settings**, which carried the hand-over. The row shows exactly what the user typed, as today, with the toggle under it (same collapsed toggle, same monospace full text). The "Agent runtime changed" marker row stays above it, as today. Specified in words; not demonstrated in the UI reference (case 3 is a change to `UserMessage`, a production component; the Settings flow itself is unchanged).

Other platform notices are already their own rows and do not change.

### Form And Input Validation

| Field / Control | Input Type | Required | Validation Rule | Validation Trigger | Exact Message |
| --- | --- | --- | --- | --- | --- |
| Model row | the product's model menu (choice of one) | Yes, unless a suggestion is preselected | Only a model that can run now can be chosen; the failed model and blocked models are not listed | opening the menu | none (not listed); empty: `No other model can run now; continue after the reset.` |
| Switch and continue | button | needs a chosen model | disabled until a model is chosen and while pending | selection, pending | none |

## Responsive And Platform Behavior

| Viewport Or Context | Range Or Condition | Layout And Navigation Changes | Interaction Changes |
| --- | --- | --- | --- |
| Desktop app | the chat column beside the side panels (checked at 1440×900) | card in the message column; form 8 px under the buttons; the model menu is a popover and opens a runtime in place (the chat column is narrow) | buttons 32 px high |
| Phone (`/mobile`, Android and iOS shells) | the product's narrow layout (checked at 390×844) | card full width; the two buttons side by side, equal width, **44 px high**; the Model row wraps the pill under the trigger; the model menu is the product's bottom sheet (rows 44 px high); the card's text follows the phone's Text size | touch targets ≥ 44 px (buttons, the menu's rows, the trigger) |

## Accessibility And Keyboard Behavior

- Accessibility target: the product's existing (real buttons, visible focus, labels); the requirements' UI section (real buttons with the accessible names above, radio options in the picker, ≥ 44 px on the phone).
- Focus order, focus movement, and focus return: the card's buttons follow the message in reading order. Opening the form leaves focus on "Switch model" (`aria-expanded`); the product's menu moves focus to its search field and returns it to its trigger when it closes. **Recommended, not demonstrated in the UI reference:** after Cancel or a successful switch, return focus to "Switch model" (or to the composer).
- Keyboard interaction for new or changed controls: all controls are real buttons (Enter or Space); the product's menu keeps its keyboard model (arrow keys through rows, right arrow into a runtime, left arrow back, Esc closes) and skips disabled rows.
- Roles, names, states, and live announcements: the card is a group named by its title; Continue and Switch model have the accessible names above; `aria-busy` while pending; the form is a group named "Switch model and continue"; refusals and the empty text are role "status" (announced politely); menu rows are `menuitemradio` with the current one checked; decorative icons are hidden from assistive technology.
- Contrast of new or changed text and UI boundaries: red-800 and red-900 text on red-50, white on #2563eb, grey-800 on white: all meet 4.5:1 for normal text; the pill is #1d4ed8 on #eff6ff.

## Motion And Transitions

- Motion for new or changed elements: the spinner in the pending buttons (continuous rotation) and the form scrolling itself into view when it opens (smooth).
- Durations and easing: the spinner turns once a second, linear. Scroll: the browser's smooth scroll. The simulated waits in the UI reference (0.8 s for Continue, 1.1 s for Switch and continue, 0.45 s for reading the runtimes) are stand-ins for the real requests; production shows the pending state for as long as the request takes.
- Reduced-motion behavior: no spinner rotation (the icon stays still next to the "…" text) and an immediate scroll instead of a smooth one.

## Data, Contract, And Mock Boundaries

| Boundary / Data | UI Dependency | UI Reference Behavior | Production Behavior Required Or Still Unknown |
| --- | --- | --- | --- |
| The failure record and the run's stored history | the card, the status, a reload | six invented example runs (four on the desktop, their phone twins with their own ids, and a Team with a failed member on the phone) built from scripted transcripts in `prototype/turn-failure/turnFailureFixture.ts`; times are relative to the page load | the server stores one failure per failed turn and replays it with the history (the Solution Designer's design) |
| Reset time | the card's "Resets at" | read from the example node's reading when the card is shown; invented, computed from the page load | the node's `availableAgentRuntimes` reading (`blocked.until`); may be unknown |
| What can run now, and the suggestion | the form and the menu | an invented reading with the baseline catalog's runtimes and models (Codex App Server, Claude Agent SDK, AutoByteus; GPT-5.6 Sol, Mini, Instant; Claude Sonnet 4.5; Prototype Model, Reasoning Prototype Model); the suggestion is scripted per run | the node's reading and the suggestion query (this agent's most recent usable launch, else the node fallback; never the failed model) |
| Continue, Switch and continue | the pending states and rows | scripted outcomes after fixed waits; the run's status follows the script | one continue per failure; the switch is a person's switch; refusals come from the node |
| The refusals | the card's lines | a hidden one-shot seed in browser storage (`autobyteus.design.turnFailure.next` = `already_continued`, `already_switched`, `switch_refused`, `continue_failed`, `not_continuable`) selects the node's refusal for the next click; no visible control | the node's codes and messages |
| The hand-over text | "Show the full message" | the server's wording (`runtime-handover-notice-builder.ts`) with an invented journal folder and files | built by the server from the run's real work journal |
| Continue notice and marker | the two rows | scripted entries with the senders `system.failed_turn_continue` and `system.runtime_handover` | stored by the server; shown after a reload and on the phone |
| Runtime and model names | labels | the product's label functions and the baseline catalog's fixtures; **illustrative** | the node's real runtimes and models |

## Final Visual Reference Inventory

Captured after the user's confirmation, from the runnable reference at its normal entry points (desktop 1440×900, phone 390×844 at device scale 2). Together with this specification they define the approved appearance of the **changed area**. Store: `tickets/in-progress/turn-failure-error-and-continue/visual-references/` (moves with the ticket).

| Visual ID | Journey / Surface / State | Viewport | Image Path | Requirements-Defining Visible Details | Explicitly Illustrative Fixture Content Or Permitted Variation |
| --- | --- | --- | --- | --- | --- |
| VIS-001 | UXJ-001/007: usage limit, reset known, Continue and Switch model | desktop 1440×900 | `visual-references/VIS-001-limit-card-with-actions-desktop-1440x900.png` | the card's text, order and spacing; the two buttons; header "Error" with the red dot; the run rows with red dots | times, run names, message texts, the conversation rows around the card (baseline, not normative) |
| VIS-002 | UXJ-002: Continue pending | desktop | `VIS-002-continue-pending-desktop-1440x900.png` | "Continuing…" with spinner; both buttons disabled | as VIS-001 |
| VIS-003 | UXJ-002: after Continue | desktop | `VIS-003-after-continue-desktop-1440x900.png` | card without buttons; the "Continued after an error" row and its text; status Idle | the agent's reply text; the notice row's presentation follows the baseline (see Fidelity Boundary) |
| VIS-004 | UXJ-003: Switch form | desktop | `VIS-004-switch-form-desktop-1440x900.png` | form under the buttons; Model row; "Suggested" pill; explanation; Cancel / Switch and continue | model names, the reset time |
| VIS-005 | UXJ-003: the model menu | desktop | `VIS-005-model-menu-desktop-1440x900.png` | search, "Suggested" with the check, "Runtimes" with counts, the current runtime's dot | runtime counts and names |
| VIS-006 | UXJ-003: a runtime opened in place | desktop | `VIS-006-model-menu-runtime-models-desktop-1440x900.png` | back row, only runnable models | model names |
| VIS-007 | UXJ-003: Switch and continue pending | desktop | `VIS-007-switching-pending-desktop-1440x900.png` | "Switching…" with spinner; buttons disabled | as VIS-001 |
| VIS-008 | UXJ-003: after Switch and continue | desktop | `VIS-008-after-switch-two-rows-desktop-1440x900.png` | marker row, then the continue row, in this order, with their labels and texts; the toggle | runtime and model names in the marker text; the agent's reply |
| VIS-009 | UXJ-003: the full message | desktop | `VIS-009-full-message-desktop-1440x900.png` | the hand-over, a blank line, the sentence, in monospace, no inner scroll | journal folder and file names, sizes and dates (invented) |
| VIS-010 | other failure | desktop | `VIS-010-other-error-card-desktop-1440x900.png` | "An Error Occurred", the runtime's message, "Continue to try again, or switch the model." | the message text |
| VIS-011 | UXJ-004: reset unknown and nothing else can run | desktop | `VIS-011-empty-picker-desktop-1440x900.png` | no reset line; "Switch the model, or continue later."; the empty text; "Switch and continue" disabled | run names |
| VIS-012 | UXJ-006: continued once, failed again | desktop | `VIS-012-two-failures-desktop-1440x900.png` | older card without buttons, the continue row, the latest card with buttons | times |
| VIS-013 | UXJ-005: already continued | desktop | `VIS-013-refusal-already-continued-desktop-1440x900.png` | "Already continued." on the card, no buttons; the other turn's rows; status Running | as VIS-001 |
| VIS-014 | UXJ-005: switch refused | desktop | `VIS-014-refusal-switch-refused-desktop-1440x900.png` | "Couldn't switch: … Nothing changed."; the form stays open | the reason text (the node's words) |
| VIS-015 | UXJ-007: the Settings badge | desktop | `VIS-015-settings-badge-error-desktop-1440x900.png` | the red "Error" badge next to the agent's name | the other settings rows (baseline) |
| VIS-016 | UXJ-007/008: the phone's run list | phone 390×844 | `VIS-016-phone-run-list-error-rows-phone-390x844.png` | red dots on failed runs and on the Release Team | run names, times |
| VIS-017 | UXJ-008: the phone run screen | phone | `VIS-017-phone-run-card-phone-390x844.png` | header "Error"; full-width card; 44 px side-by-side buttons | message texts |
| VIS-018 | UXJ-008: the phone's Switch form | phone | `VIS-018-phone-switch-form-phone-390x844.png` | the form fully in view with both buttons; the pill under the trigger | model names |
| VIS-019 | UXJ-008: the model bottom sheet | phone | `VIS-019-phone-model-sheet-phone-390x844.png` | the product's sheet with the dimmed page; 44 px rows | runtime counts |
| VIS-020 | UXJ-008: after Continue | phone | `VIS-020-phone-after-continue-phone-390x844.png` | status Idle; the continue row | the agent's reply |
| VIS-021 | UXJ-008: a failed Team member | phone | `VIS-021-phone-team-member-phone-390x844.png` | header "release_manager — Error · in Release Team"; the card | names, texts |
| VIS-021a | UXJ-008: the Team expanded | phone | `VIS-021a-phone-team-expanded-phone-390x844.png` | the failed member's red dot under its Team | names |
| VIS-022 | UXJ-008: the full message on the phone | phone | `VIS-022-phone-full-message-phone-390x844.png` | the toggle open; wrapped monospace text | journal details (invented) |

## Linked UI Reference Evidence

- Runnable UI reference: the design repository at the ticket branch head; start with the commands in `ui-reference-runbook.md` (section `turn-failure-error-and-continue`).
- Ticket record: `product-ticket.md` (status, the review decisions RI-1..RI-7 and Q-1..Q-3 with the Solution Designer's answers, the known source drift, the runtime resources).
- Run instructions: `corepack pnpm install --ignore-workspace --frozen-lockfile`, `corepack pnpm dev --port <port>`; desktop `/workspace` → Research Assistant → the four failed runs; phone `/mobile`.
- Relevant supporting artifacts: `ui-baseline-report.md`; the Solution Designer's `design-spec.md` (sections "continue-notice.ts" and "What the chat shows after Continue").
- Relevant journey, transition, or scenario IDs: UXJ-001..008, TR-001..012; no scenario selection is needed: the failed runs are in the run tree and the phone's run list.
- Mocked boundaries and limitations: see Data, Contract, And Mock Boundaries; and Open Decisions And Risks.

## Implementation Fidelity Boundary

- **Exact behavior and visible design implementation must preserve:** everything under Visual Language, Content, State Behavior and the Final Visual Reference Inventory for the changed area: the card, the buttons and their placement, the form and its Model row, the "Suggested" pill, the list of only runnable models, the pending texts, the refusal lines, the two rows after a switch (their order, labels and texts), the toggle and its content, the Error status on every surface listed, the phone's 44 px targets and bottom sheet.
- **UI reference state, fixtures, and simulated mechanisms that do not prescribe production architecture:** the example runs and their transcripts, the node reading, the scripted waits and outcomes, the one-shot refusal seed, the phone twins' ids, the `catalog` and `suggested` props of the menu (engineers build the equivalent by filtering the product's catalog with the node's reading), the stored `preface` field's name is the Solution Designer's design.
- **Fixture content or visible details explicitly allowed to vary:** run names and texts, times and dates, runtime and model names, counts, journal folder, file names and sizes, the agent's replies, message and reason texts.
- **Permitted responsive or platform variation:** the phone's Text size scales the card's text; the product's model menu keeps its own placement (above or below the trigger).
- **Existing design-system constraints:** colors, radii and button styles above are the product's; the model menu, status dots and words, the phone's bottom sheet and conversation scale are the product's own components.
- **Known source drift (the user decided to design on the accepted baseline anyway).** The baseline's run conversation is older than the source's. In the source, every platform notice is its own row (an information icon where the avatar goes, the label as the speaker line, a muted body); the baseline nests notices in the assistant's turn with an uppercase label. The card itself sits in the assistant message in both, so its place is not affected. **The notice rows' presentation (their look, not their text, label or order) follows the product's current notice row; the UI reference shows the baseline's older presentation with an information icon in place of the avatar. Engineers use the product's current notice row.** Other rows in the screenshots (message rows, avatars, tool rows, the run header layout, the left panel's run section) are the baseline's and are illustrative, not normative for the source's current rows. A narrower baseline refresh (the notice rows and the status line) can be requested later.

## Out Of Scope

- A desktop example of a failed Team member (the card is the same component; the phone example shows a Team member; the baseline's Team error status already shows on the desktop's member rows).
- UC-008/UC-009 (Model Routing runs) as separate demonstrated states; the card and Continue are the same.
- Peer-node and application-owned runs (no card actions), an input that failed before it was sent, automatic continue or retry, Model Routing's switching.
- Chinese wording review on screen; the keyboard focus return after Cancel (recommended above).

## Open Decisions And Risks

- **Decided by the user (2026-12-10): the button stays "Switch model"** (the approved text). He had asked why not "Switch runtime"; the reasoning that decided it: the picker is the product's Model menu where each option is a runtime and a model together, the card's guidance says "Switch the model", and the result row is labelled "Agent runtime changed". No change to the UI reference, the screenshots or the texts.
- **Requirement impact, accepted by the Solution Designer, to be integrated with this result:** RI-1 (no blocked models in the picker; REQ-009, UC-013, AC-012, DEC-012, the UI section), RI-5 (the continue text is one sentence; REQ-006, DEC-002, DEC-013, UC-006, AC-004, AC-006, AC-007), RI-6 (the full message under "Show the full message"; the notice's optional `preface`), RI-7 (the sentence reads "where it was left off", shared with Model Routing's continue notice).
- **Risks accepted by the Solution Designer:** the safety sentence is gone (the safety rests on the platform never replaying, one continue per failure, and the agent's own record); a native run's failed first call loses the request, fixed at its cause in the native runtime.
- **Collapsed or expanded by default** for "Show the full message": built collapsed (the Solution Designer's recommendation); the user may prefer expanded.
- **Resolved by the user ("yes one rule", 2026-12-10):** the hand-over is shown after a Settings switch too, as case 3 of the one rule (Content). It is in this ticket's design; cases 2 and 3 are specified in words and not demonstrated in the UI reference.
- **Baseline drift** (above) and the unreviewed Chinese texts.
- **Time-dependent fixtures:** reset times and "minutes ago" labels are computed at page load; screenshots show one such load.

## Final Consistency Check

- User confirmation is recorded: `Yes` (verbatim above; his condition, the Solution Designer's consistency check, is met: the two fixes and the rule are in)
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed to define the approved experience has an applicable final visual reference: `Yes` (the transient form-loading state and the no-suggestion form are specified in words; a desktop Team member is out of scope)
- Every section covers the affected scope or is marked `Unchanged — follows baseline` or `N/A`: `Yes`
- Recorded visual, content, responsive, accessibility, and motion values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes` (each state was clicked through and captured from the reference; the notice rows' presentation differs from the source as stated; cases 2 and 3 of the full-message rule are specified in words only, as the Solution Designer accepted)
- Final visuals are production-quality and contain no unintended placeholders, generic starter styling, clipping, overlap, or visual drift: `Yes` (within the changed area; the baseline rows around it are illustrative)
- Every visible detail is requirements-defining unless an explicit illustrative or permitted-variation entry says otherwise: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Design repository artifact and visual-reference paths agree with this specification: `Yes`
