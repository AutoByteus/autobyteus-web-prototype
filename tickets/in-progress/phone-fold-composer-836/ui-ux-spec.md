# UI/UX Specification: folding the phone's message box (phone-fold-composer-836)

The final screenshots in `visual-references/` are normative. Every visible detail in them defines the requirement unless the section "Implementation Fidelity Boundary" says it is illustrative.

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: `phone-fold-composer-836` (package `phone-fold-composer-836`), Task autobyteus-836, Project `project_a1377344-25db-482a-97cc-ecfdb0fb495a`
- Related requirements revision ID: `SR-001` (`requirements-doc.md` by the Solution Designer, `/Users/normy/autobyteus_org/autobyteus-worktrees/phone-fold-composer-836/tickets/in-progress/phone-fold-composer-836/requirements-doc.md`)
- Related IDs:
  - Use cases UC-001 to UC-009.
  - UC-007 is the "form unchanged" rule (DEC-004).
  - DEC-003: devices.
  - R-001: iOS keyboard focus.
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL (during review): `https://normys-macbook-pro.tail0347f8.ts.net:8449/mobile` (Tailscale, founder's devices); `http://127.0.0.1:3836/mobile`
- Explicit user-confirmation reference:
  - Round 1: the founder confirmed the fold behavior ("our agent inputs becomes like a keyboard icon when I click it again it goes back again you know that's the behavior").
  - Round 2: approved on 2026-12-14 by the Solution Designer (run `solution_designer_529aaf7328ab4ca5a0ba571f7910cbb3`), on the founder's delegation, in his words: "Yeah you were tested by yourself until you find like no problems yeah if if you have validated by yourself then I would say it's automatic approve".
  - The Solution Designer's validation of `103cd6a7`:
    - the form files show no diff against the base;
    - the emulator walk on campaign_lead passed every step;
    - a sweep rerun of 12 run screens had 0 failed checks;
    - the screens were checked by eye.
- Final check date: 2026-12-14

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo` (frontend `autobyteus-web`)
- Selected frontend application or product surface: the phone UI (`/mobile`), its run screen
- Pinned source commit or revision: `origin/personal@b8485fcf1b`
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- UI reference revision or commit: the approved round 2 is `103cd6a7` on `design/phone-fold-composer-836`. Integrated into `personal` with this spec; the final revision is recorded in `product-ticket.md`.
- Ticket folder: `tickets/done/phone-fold-composer-836/`
- Baseline report path: `ui-baseline-report.md` at the repository root (scoped refresh `phone-run-screen-baseline-refresh-836`, integrated as `e4fecac7`)

## Problem And Design Rationale

- **User problem and intent.** On a phone, the message box always sits open under the conversation and takes about a sixth of the screen. The founder reads far more than he types. He wants one tap on the conversation to fold the box into a small keyboard icon at the bottom right, and a tap on that icon to bring it back, with nothing lost.
- **Key UX decisions:**
  - The folded box is one 44 px round keyboard button, as quiet as the feed's own "jump to latest" arrow.
  - A blue dot shows that a draft, files or skill tags are waiting.
  - While the run works, the box's own red Stop sits beside the keyboard button.
  - Only plain taps fold. Every control keeps its own meaning.
  - With the keyboard up, the first tap only closes the keyboard.
  - Unfolding brings the cursor into the box, so the keyboard opens.
  - A run screen always opens with the box open; nothing is remembered.
  - Phones only.
  - The box's own form is unchanged.
- **Alternatives considered and rejected:**
  - A blue filled button: too loud.
  - A bottom bar: it keeps taking room.
  - A count on the button: text has no count.
  - One tap that closes the keyboard and folds at once: the draft would vanish the moment you stop typing.
  - Unfolding the box without focus: it always needs a second tap.
  - The keyboard button turning into Stop: you could not type a follow-up while the run works.
  - Remembering the fold per run or globally: you would arrive at a run with no box.
  - Round 1's one-line box with the + moved left (UC-007 as first drafted): rejected by the founder ("you shouldn't change my agent input form because I need you like upload files context files").

## Scope And Experience Goal

- **User or actor:** the founder (and any phone user) reading and steering a run.
- **Context:** the phone UI `/mobile`, run screen, on a phone in either orientation.
- **Goal:** more room for the conversation; the box one tap away.
- **Observable success:**
  - a plain tap folds;
  - the button unfolds, with the cursor in the box;
  - the draft, files and skill tags are kept;
  - Stop stays reachable;
  - with the keyboard up, the header and conversation stay above the box.
- **In-scope surfaces and journeys:**
  - the run screen's message box, its folded button and the fold and unfold taps;
  - Stop while folded;
  - the page's behavior with the on-screen keyboard;
  - the phone's setting rows (UC-006: the Switch model form, shared with New run and Settings).
- **Non-goals:**
  - the desktop composer (UC-008);
  - any change to the box's own form: its rows, wording, + and height (UC-007, DEC-004);
  - sending, attachments and Stop behavior themselves.

## Related Requirements And Acceptance Criteria

| ID | UI/UX Obligation | Covered Journey / Surface / State |
| --- | --- | --- |
| UC-001 | A plain tap on the conversation folds the box into the bottom-right keyboard button; the conversation takes the room | UXJ-001, TR-001, VIS-002 |
| UC-002 | The button opens the box with its draft, files and skill tags as they were, with the cursor in it | UXJ-001, TR-003, VIS-001, VIS-007, VIS-008 |
| UC-003 | Scrolling, long press, clearing a selection, and taps on links, files, tool cards, buttons, expanders and media never fold | TR-002 |
| UC-004 | Stop is reachable while folded | UXJ-003, TR-006, TR-007, VIS-004, VIS-005 |
| UC-005 | The folded button shows that something is waiting | UXJ-002, VIS-003 |
| UC-006 | Setting-row labels never break inside a word; values take the rest of the row, cut with "…" only when they don't fit | UXJ-004, VIS-009, VIS-010 |
| UC-007 / DEC-004 | The box's form is exactly today's | VIS-001, VIS-008 (not changed) |
| UC-008 | The desktop is unchanged | not changed |
| UC-009 | Read-only and application-owned runs have no box, so no button | TR-009 |
| DEC-003 | Phones only (the shorter screen side is under 600 px, or the window is under 600 px wide); iPad keeps the box | VIS-011 |
| R-001 | On iOS, the unfold tap focuses the field synchronously in the tap | TR-003 |

## Visual Language

- **Existing product language to preserve:**
  - the phone run screen as in the baseline: header, full-width conversation (`.phone-conversation`), and the message box with its "Context Files (0) (drag, paste, or upload) +" row, text field and blue round send button;
  - the round white "jump to latest" arrow centred above the box.
- **Layout and hierarchy:**
  - The folded buttons are absolutely positioned in the run screen's conversation area: `bottom: 16px` (`bottom-4`), `right: 12px` (`right-3`), `z-index: 30`.
  - They sit on the same line as the centred "jump to latest" arrow, so they never touch it.
  - Stop, when shown, sits to the left of the keyboard button with an 8 px gap (`gap-2`). The keyboard button never moves.
  - The wrapper itself lets taps through (`pointer-events: none`); the buttons take taps.
  - While folded, the conversation gets `padding-bottom: 60px`. Its last line scrolls clear of the buttons (44 + 16 = 60 px), so the last message ends above the button (VIS-006).
- **Dimensions:**
  - The keyboard button: 44 × 44 px (`h-11 w-11`).
  - Stop: 44 × 44 px, the existing `MessagePrimaryActionButton` (kind `interrupt`) sized to 44 px with no padding.
  - Sizes are in rem, so they scale with the phone's Text size (Standard to Largest).
- **Typography:** no new text on screen.
- **Colors:**
  - The keyboard button: white background, `slate-200` 1 px border, `slate-700` icon, and `slate-100` while pressed.
  - The dot: `blue-600`, 10 px (`h-2.5 w-2.5`), with a 2 px white ring, at the button's top right (`top: 2px; right: 2px`).
  - Stop: the existing red interrupt button. While stopping, it shows its existing spinner, lighter red.
- **Surfaces:** both buttons are fully round and use the `shadow-md` shadow.
- **Icons:** Phosphor `ph:keyboard`, 24 px (`h-6 w-6`).
- **States:**
  - Pressed: the keyboard button turns `slate-100`.
  - Keyboard focus: a 2 px `blue-500` ring with a 2 px offset (`focus-visible`).
  - Stop while stopping is busy, with the existing spinner and its title "Stopping…".
  - There is no disabled keyboard button.

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Folded message box | The box folded into a corner button | Keyboard button only; with the dot; with Stop; with Stop stopping | `components/agentInput/PhoneFoldedComposer.vue` |
| Run screen conversation | Tap-to-fold, the keyboard rule, hiding the box (it stays mounted) | Open, folded | `components/workspace/agent/AgentEventMonitor.vue`, `composables/agentInput/usePhoneComposerFold.ts` |
| Phone shell viewport | Resize the page for the on-screen keyboard | All `/mobile` screens | `composables/mobile/useKeyboardResizesContent.ts`, `components/mobile/MobileRemoteAccessShell.vue` |
| Phone setting row (UC-006) | The label wraps only between words; the value takes the rest of the row | Sheet row, switch row, static row | `components/mobile/MobileSettingRowShell.vue`, `assets/css/phone-conversation.css` |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-001 | Phone user reading a run | Run screen, box open | More room, then type again | Folded; then open with the cursor in the box and the keyboard up, header still shown | UC-001, UC-002, UC-003, R-001 |
| UXJ-002 | Phone user mid-draft | Box open with typed text, keyboard up | Read while the draft waits | Folded with the blue dot; unfolding shows the draft | UC-005, UC-002 |
| UXJ-003 | Phone user while the run works | Run working, box open | Fold, then stop the run | Stop pressed while folded, "Stopping…", Stop goes away | UC-004 |
| UXJ-004 | Phone user after a failed turn | Failed card, Switch model open, any Text size | Read and change runtime and model | Labels whole, values as long as fits | UC-006 |

## Journey Details

**UXJ-001: fold and unfold.**
- Entry: open any run that has a message box from the run list. The box is open (VIS-001).
- Steps:
  1. Tap plain conversation text or empty space. The box disappears and the keyboard button appears at the bottom right (VIS-002). The conversation keeps its scroll position and gains the room.
  2. Scroll, open links or cards, read. Nothing refolds or unfolds.
  3. Tap the keyboard button. The box returns exactly as it was, with the cursor in the field, and the keyboard opens. The header stays at the top, the conversation shrinks, and the box sits right above the keyboard (VIS-007 short run, VIS-008 long run).
- Alternate:
  - With the keyboard put away by Android's Back (the field still has focus), the first plain tap folds.
  - With the keyboard up, the first plain tap only closes the keyboard (UXJ-002).

**UXJ-002: a draft waiting.**
- Steps:
  1. Type in the box; the keyboard is up.
  2. Tap the conversation: the keyboard closes and the box stays.
  3. Tap again: the box folds, and the button shows the blue dot (VIS-003).
  4. Tap the button: the draft, any attached files and skill tags are back as they were.
- The dot shows for text (ignoring whitespace), attached context files, or requested skill tags.

**UXJ-003: Stop while folded.**
- Steps:
  1. Send a message; sending never folds.
  2. Fold. While the run works, the red Stop sits to the left of the keyboard button (VIS-004).
  3. Tap Stop. It shows its spinner ("Stopping…", VIS-005), then disappears when the run stops. The keyboard button stays in place throughout.
- Failure: if Stop could not be sent, the existing Stop feedback applies unchanged.

**UXJ-004: Switch model rows.**
- In the failed turn's card, tap Switch model.
- The form spans the card from the error icon's left edge (36 px wider than before).
- Each row's label ("Runtime", "Model", "Reasoning Effort", "Fast mode") stays whole.
- The value takes the rest of the row, right-aligned, and is cut with "…" only when it doesn't fit (VIS-009 at 412 px Largest, VIS-010 at 360 px Largest).
- The Thinking switch stays at the row's right end.

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Run screen, box open | `/mobile` → run row | Read and write | Header; conversation; box (today's form) | VIS-001, VIS-007, VIS-008 |
| UIS-002 | Run screen, folded | UIS-001 → plain tap | Read with more room | Header; conversation to the bottom; corner buttons | VIS-002 to VIS-006 |
| UIS-003 | Switch model form | Failed card → Switch model | Change runtime and model | Card-wide form with setting rows | VIS-009, VIS-010 |
| UIS-004 | Run screen on iPad | `/mobile` on a tablet | Unchanged: the box stays | Box always open | VIS-011 |

## Interaction And State Transitions

| Transition ID | Surface / From State | User Action Or System Trigger | Immediate Feedback | Resulting State | Relevant Data Or Side Effect | Next Available Actions |
| --- | --- | --- | --- | --- | --- | --- |
| TR-001 | UIS-001, keyboard not on screen | Plain tap on the conversation (text, empty space, code blocks, tables) | Box hidden, button shown | UIS-002 | Box stays mounted (hidden); a focused field is blurred | Unfold, Stop, read |
| TR-002 | UIS-001 or UIS-002 | Scroll or swipe; long press (over 0.5 s); a tap that clears a text selection; a tap on anything that acts (links, buttons, file chips, tool cards, expanders such as "Show Details" and Thinking, images and media, the failed card's buttons and form, "jump to latest", retry) | That control's own response | Fold state unchanged | none | — |
| TR-003 | UIS-002 | Tap the keyboard button | Box back with the cursor in the field; keyboard opens; header stays | UIS-001 | Focus given synchronously in the tap (iOS) | Type, send, fold |
| TR-004 | UIS-001, keyboard on screen (field focused and the visible height reduced by the keyboard) | Plain tap on the conversation | Keyboard closes | UIS-001, keyboard down | none | Plain tap folds (TR-001) |
| TR-005 | UIS-001 | Send | Existing send feedback | UIS-001 (sending never folds) | — | Fold |
| TR-006 | UIS-002, run working | (system) the run starts working | Stop appears left of the button | UIS-002 with Stop | — | Stop, unfold |
| TR-007 | UIS-002 with Stop | Tap Stop | Spinner, "Stopping…" | Stop disappears when the run stops | Existing interrupt | Unfold |
| TR-008 | UIS-002 | (system) a message was not delivered | Box opens with the draft back and the existing notice | UIS-001 | — | Resend |
| TR-009 | Run without a box (read-only, application-owned, run on a node that is not reachable) | Plain tap | none | No button ever | — | — |
| TR-010 | UIS-002 | Open another run, or the screen widens to 600 px or more | — | The box is open | The fold is not saved | — |

## State Behavior

| Surface / State | Trigger | Required Presentation And Copy | Available Actions | Recovery Or Exit | Visual ID |
| --- | --- | --- | --- | --- | --- |
| Folded, empty box | TR-001 | Keyboard button only | Unfold | TR-003 | VIS-002 |
| Folded, something waiting | TR-001 with text, files or skill tags | Blue dot on the button | Unfold | TR-003 | VIS-003 |
| Folded, run working | TR-006 | Red Stop left of the keyboard button | Stop, unfold | TR-007 | VIS-004 |
| Folded, stopping | TR-007 | Stop with spinner, lighter red | Unfold | Stop goes away | VIS-005 |
| Folded, long conversation at the end | Scroll to the end | The last message ends above the buttons | Unfold | — | VIS-006 |
| Open, keyboard up (Android Chrome) | TR-003 or a tap on the field | Header at the top, conversation shrunk, box right above the keyboard | Type, send | TR-004 | VIS-007, VIS-008 |
| Largest Text size, 360 px | Text size setting | The same; the buttons scale with the text size | as above | — | VIS-006, VIS-010 |

## Content, Labels, Validation, And Feedback

- **Voice:** the product's plain, short phrasing.
- **New text (spoken only, as the button's accessible name):**
  - `agents.composerFold.open`: "Open the message box" / zh-CN "打开消息框".
  - `agents.composerFold.openWithDraft`: "Open the message box. Your draft is waiting." / zh-CN "打开消息框。你的草稿还在。".
- **Unchanged:**
  - Stop's existing "Stopping…" title.
  - Every box label (Context Files row, placeholder) as today.
- **Empty, error and recovery messages:** unchanged.

### Form And Input Validation

N/A: no new inputs.

## Responsive And Platform Behavior

| Viewport Or Context | Range Or Condition | Layout And Navigation Changes | Interaction Changes |
| --- | --- | --- | --- |
| Phone, portrait or landscape | The screen's shorter side is under 600 px, or the window is under 600 px wide | Fold available | TR-001 to TR-010 |
| iPad, full screen or split | Shorter side 600 px or more, and window 600 px or wider | The box stays open (VIS-011) | No fold |
| Android Chrome, keyboard up | Every `/mobile` screen | The page resizes for the keyboard (`interactive-widget=resizes-content` in the viewport meta): the header stays and the content shrinks | — |
| iOS Safari, keyboard up | Every `/mobile` screen | Safari ignores the setting and keeps its own behavior | Unfold focuses in the tap so the keyboard opens |
| Desktop | — | Unchanged | — |

## Accessibility And Keyboard Behavior

- **Target:** the existing product's.
- **Focus:**
  - Unfolding moves focus to the box's text field.
  - Folding blurs the field, so focus returns to the document.
- **Keyboard:** the keyboard button is a native `button`, operated with Enter and Space. Stop is the existing button.
- **Roles, names and states:**
  - The keyboard button has `aria-label` from the keys above, `aria-expanded="false"`, and `aria-controls` set to the box region's id.
  - The dot is `aria-hidden`; its meaning is in the button's name.
- **Contrast:**
  - The `slate-700` icon on white is above 4.5:1.
  - The button's edge comes from its `slate-200` border and shadow.
  - The dot is a non-text indicator, `blue-600` with a white ring.

## Motion And Transitions

- **Motion:** none added. The box hides and the button shows at once; the existing press and spinner states apply.
- **Durations and easing:** N/A.
- **Reduced motion:** unchanged.

## Data, Contract, And Mock Boundaries

| Boundary / Data | UI Dependency | UI Reference Behavior | Production Behavior Required Or Still Unknown |
| --- | --- | --- | --- |
| Draft, files, skill tags | The dot, and keeping them while folded | The composer context, as in production (the box stays mounted) | The same: the context owns the draft (DEC-002) |
| Run working / stopping | Stop while folded | A simulated run works for 20 s after a send (`prototype/mobile-runs/phoneRunSimulation.ts`, `RUN_MS`) | The real run status |
| Message not delivered | TR-008 | Local seed `autobyteus.design.send.next` | The existing not-delivered notice |
| On-screen keyboard | TR-004 | The real browser's `visualViewport` | The same |
| Conversation content | Every screen | Synthetic fixtures from the accepted baseline | Real content |

## Final Visual Reference Inventory

Unless noted, screenshots are headless Chrome with touch at device scale 2. VIS-007 and VIS-008 are from an Android 15 emulator, Chrome 124, with Gboard (1080×2400 px, 411×914 CSS px).

| Visual ID | Journey / Surface / State | Viewport | Image Path | Requirements-Defining Visible Details | Explicitly Illustrative Fixture Content Or Permitted Variation |
| --- | --- | --- | --- | --- | --- |
| VIS-001 | UXJ-001 / UIS-001 box open | 412×915, Standard | `visual-references/VIS-001-run-screen-box-open-412.png` | Today's box form (Context Files row, +, field, send) | Conversation content, run name, status |
| VIS-002 | UXJ-001 / UIS-002 folded | 412×915, Standard | `visual-references/VIS-002-folded-keyboard-button-412.png` | Button size, place, border, shadow, icon; the conversation takes the room | Conversation content |
| VIS-003 | UXJ-002 / folded, draft waiting | 412×915, Standard | `visual-references/VIS-003-folded-draft-waiting-412.png` | Blue dot size, place, ring | Conversation content |
| VIS-004 | UXJ-003 / folded, run working | 412×915, Standard | `visual-references/VIS-004-folded-running-stop-412.png` | Stop left of the keyboard button, same line, 8 px gap | Conversation content |
| VIS-005 | UXJ-003 / folded, stopping | 412×915, Standard | `visual-references/VIS-005-folded-stopping-412.png` | Stop's spinner state; keyboard button unmoved | Spinner frame |
| VIS-006 | UXJ-001 / folded at the end | 360×780, Largest | `visual-references/VIS-006-folded-end-of-conversation-360-largest.png` | The last message ends above the button; scaled button | Conversation content |
| VIS-007 | UXJ-001 / unfolded, keyboard up, short run | Android 411×914 CSS | `visual-references/VIS-007-android-unfolded-keyboard-short-run.png` | Header at the top, conversation shown, box on the keyboard, cursor in the field | Keyboard skin, status bar, Chrome toolbar, docker run (no Context Files row) |
| VIS-008 | UXJ-001 / unfolded, keyboard up, long run | Android 411×914 CSS | `visual-references/VIS-008-android-unfolded-keyboard-long-run.png` | The same, with the Context Files row | Keyboard skin, status bar, toolbar |
| VIS-009 | UXJ-004 / Switch model rows | 412×915, Largest | `visual-references/VIS-009-switch-model-rows-largest-412.png` | Whole labels; values right-aligned in the rest of the row; card-wide form | Runtime and model names |
| VIS-010 | UXJ-004 / Switch model rows | 360×780, Largest | `visual-references/VIS-010-switch-model-rows-largest-360.png` | The same; values cut with "…" when they don't fit | Runtime and model names |
| VIS-011 | DEC-003 / iPad portrait | 820×1180 | `visual-references/VIS-011-ipad-portrait-box-stays.png` | After a plain tap, the box is still open | Content |

Not normative (evidence only):
- `round-2-sweep/emulator/before-round1-unfolded-keyboard.png`: bug 3, before.
- `round-2-sweep/emulator/before-today-open-box-tapped.png`: today's product, blank above the box in Android Chrome.
- `review-round-1/`: round 1. Its 01, 06 and 07 show the rejected one-line box.

## Linked UI Reference Evidence

- **Runnable UI reference:** `/Users/normy/autobyteus_org/autobyteus-web-design`, branch `personal`. Run `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm dev --port <port>`, then open `http://127.0.0.1:<port>/mobile` and pick a run. Use a phone-sized window (under 600 px wide) with touch.
- **Ticket record:** `product-ticket.md`.
- **Review rounds:** `design-review-notes.md`.
- **Checks:**
  - `round-2-sweep/sweep.mjs`, with its output `sweep-summary.txt`, `sweep-results.jsonl`, `sweep-console.log` and `folded-screens/`. Final run: 188 run screens (47 runs × 412/360 px × Standard/Largest), 0 failed checks.
  - `round-2-sweep/emulator-walk.mjs`, with `emulator/walk-*.log` and its screens: the real keyboard on Android, campaign_lead and Daily Assistant.
- **Journey and transition IDs:** UXJ-001 to UXJ-004, TR-001 to TR-010.
- **Mocked boundaries:** see above.

## Implementation Fidelity Boundary

- **Must preserve exactly:**
  - the tap rules TR-001 to TR-010;
  - button sizes, places, colors, the dot and the 60 px end room;
  - focus in the tap;
  - the spoken names;
  - phones only;
  - the box's own form untouched;
  - the box stays mounted while folded, so the draft and the field's state are kept;
  - `interactive-widget=resizes-content` on the phone pages;
  - the keyboard is judged by `visualViewport` together with the field's focus, not by focus alone.
- **Does not prescribe:**
  - how "acts on a tap" is detected (the reference walks up from the tap target through a selector list: links, buttons, form fields, summary, label, media, ARIA roles, tabindex, contenteditable, `.cursor-pointer`, `[data-no-fold]`);
  - the keyboard threshold: the reference treats the visible height as reduced when it is more than max(120 px, 15%) below the tallest height seen at that width;
  - the simulated run duration.
- **Allowed to vary:** fixture content; the Android status bar, toolbar and keyboard skin.
- **Permitted platform variation:** iOS Safari keeps its own keyboard layout.
- **Design-system constraints:** Tailwind slate and blue scales; Phosphor/Heroicons via Iconify; the existing `MessagePrimaryActionButton`.

## Out Of Scope

- The desktop composer.
- Any change to the box's form: UC-007 as first drafted (one-line box, + on the left, hidden hint) was dropped by the founder.
- Remembering the fold.
- Folding on iPad.

## Open Decisions And Risks

- **iOS (residual risk, R-001):** not tried on a real iPhone. Unfolding gives focus synchronously in the tap, which iOS needs to open the keyboard. Safari ignores `interactive-widget`, so how the header behaves with the keyboard up on iPhone is Safari's own and was not checked.
- **All `/mobile` screens:** `interactive-widget=resizes-content` applies to every `/mobile` screen, not only the run screen. Engineering should check New run and Settings (and any other phone screen with a text field) with the keyboard up on Android Chrome. The same setting also fixes today's blank screen when the open box is tapped on a short conversation.
- **Stop while stopping:** the box's Stop is disabled while stopping, as today (the existing button). The founder's "no disabled buttons" rule may apply to that existing state; recorded here, not changed.
- **Docker runs:** runs on another node have no Context Files row and no +. That is today's rule (autobyteus-278), unchanged; the founder asked and was told.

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
