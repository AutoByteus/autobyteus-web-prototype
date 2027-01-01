# UI/UX Specification: folding the phone's message box (phone-fold-composer-836)

Round 3, 2027-01-01, with the founder's correction of the same day: one tap folds, also with the keyboard open. It replaces the December text, which is in this file's git history (`26de29da`).

The final screenshots in `visual-references/` are normative. Every visible detail in them defines the requirement unless the section "Implementation Fidelity Boundary" says it is illustrative.

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: `phone-fold-composer-836` (package `phone-fold-composer-836`), Task autobyteus-836, Project `project_a1377344-25db-482a-97cc-ecfdb0fb495a`
- Related requirements revision ID: `SR-013` (`requirements-doc.md` by the Solution Designer, `/Users/normy/autobyteus_org/autobyteus-worktrees/phone-fold-one-tap-836/tickets/in-progress/phone-fold-composer-836/requirements-doc.md`). Where it and this specification differ, the requirements decide.
- Related IDs: UC-001 to UC-005, UC-007 to UC-009, UC-017 to UC-022; DEC-003, DEC-004, DEC-008, DEC-009, DEC-012. Nothing in UC-023 (the node desktop's keyboard) is designed here.
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL: none this round. The founder: "No, you don't have to switch tail scale on. No worries."
- Explicit user-confirmation reference:
  - The behavior, the founder, 2027-01-01: "if I tap in the main screen area, then the chat component, agents chat component will just, I don't know, it just goes into as a keyboard, right? ... I want to do input again. ... I just click it again."
  - The round, by the Solution Designer's own test (run `solution_designer_529aaf7328ab4ca5a0ba571f7910cbb3`, round 3 at `2c2714f8`, no changes asked), under the founder's rule of 2026-12-14: "if you have validated by yourself then I would say it's automatic approve".
  - The icon: the keyboard, chosen by the Solution Designer. The founder left it to him ("you know the best in the industry").
  - The founder tried the released fold himself (v1.5.24-beta.6, 2027-01-01): "super nice", and the blue dot "perfect". He changed one rule (DEC-012): "it feels weird when I have to click like two tabs and then it was collapsed to the keyboard icon ... Why not one tab, right?" ("tab" is "tap"). That is TR-004 now.
  - Between the Solution Designer's test and that release, four things changed, all without a new look: see "Changed after the Solution Designer's test" in "Linked UI Reference Evidence".
- Final check date: 2027-01-01

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo` (frontend `autobyteus-web`)
- Selected frontend application or product surface: the phone UI (`/mobile`), its run screen
- Pinned source commit or revision: `origin/personal@ab1bd81e796be4b37a146669301f733964d2ff11`
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- UI reference revision or commit: recorded in `product-ticket.md`, "Integration And Cleanup"
- Ticket folder: `tickets/done/phone-fold-composer-836/`
- Baseline report path: `ui-baseline-report.md` at the repository root (scoped refresh `phone-run-screen-baseline-refresh-836-2`, integrated as `1f1ac8e2`)

## Problem And Design Rationale

- **User problem and intent.** On a phone, the message box always stands under the conversation and takes about a sixth of the screen. The founder reads far more than he types. He wants one tap on the conversation to fold the box into one icon at the bottom right, and a tap on the icon to bring it back, ready to type, with nothing lost.
- **Key UX decisions:**
  - The folded box is one 44 px round button with a keyboard icon, as quiet as the conversation's own "jump to latest" arrow.
  - A blue dot says that text, files or skill tags are waiting.
  - While the agent works, the box's own red Stop stands beside the icon, also when a draft is waiting.
  - Only plain taps fold. Every control keeps its own meaning, and an agent's request card never folds the box.
  - Nothing folds while dictating: the box is the only place that shows the recording and can end it.
  - One tap folds, also with the keyboard up: it closes the keyboard and folds at once. To close only the keyboard, the person uses the phone's own way (Back on Android, the check mark on an iPhone).
  - Unfolding brings the cursor into the box, so the keyboard opens.
  - A conversation that shows its latest message keeps showing it when the box unfolds or grows, or the keyboard opens.
  - A run always opens with the box open; nothing is remembered.
  - Phones only. The box's own form is unchanged.
- **Alternatives considered and rejected:**
  - A pencil icon: in AutoByteus a pencil already means "new chat" and "edit a file".
  - A blue filled button: too loud.
  - A bottom bar: it keeps taking room.
  - A count on the button: text has no count.
  - Two taps while the keyboard is up, the first only closing the keyboard: the founder tried it and it felt wrong. Every tap on the icon opens the keyboard, so each return to reading took two taps. The blue dot already says that a draft waits.
  - Unfolding without the cursor in the field: it always needs a second tap.
  - The icon turning into Stop: you could not type a follow-up while the agent works.
  - Folding while dictating, with the recording shown on the icon: a recording would run almost unseen.
  - Remembering the fold per run or for all runs: you would arrive at a run with no box.
  - Any new form of the box (December's first round): rejected by the founder ("you shouldn't change my agent input form because I need you like upload files context files").

## Scope And Experience Goal

- **User or actor:** the founder, and anyone who reads and steers a run on a phone.
- **Context:** the phone UI `/mobile`, run screen, in either orientation.
- **Goal:** more room for the conversation, with the box one tap away.
- **Observable success:** a plain tap folds; the icon unfolds, with the cursor in the box; the draft, files and skill tags are kept; Stop stays reachable; with the keyboard up, the run's header stays on the screen and the latest message above the box.
- **In-scope surfaces and journeys:** the run screen's message box, its folded buttons, the fold and unfold taps, Stop while folded, and the run screen with the on-screen keyboard.
- **Non-goals:**
  - the desktop message box and the iPad (UC-008);
  - the box's own form: rows, wording, +, microphone, height (UC-007, DEC-004);
  - sending, attaching, dictating and stopping themselves;
  - every other phone screen.

## Related Requirements And Acceptance Criteria

| ID | UI/UX Obligation | Covered Journey / Surface / State |
| --- | --- | --- |
| UC-001 / AC-001, AC-015 | A plain tap on the conversation folds the box into the icon at the bottom right; the conversation takes the room, and its last message can scroll clear of the icon at every Text size | UXJ-001, TR-001, VIS-002, VIS-006 |
| UC-002 / AC-003, AC-016 | The icon brings the box back with its draft, files and skill tags, the cursor in it, within the same tap | UXJ-001, TR-003, VIS-001, VIS-007, VIS-008 |
| UC-003 / AC-002 | Scrolling, long press, clearing a selection, taps on anything that acts on a tap, and taps anywhere on a request card never fold | TR-002, VIS-012 |
| UC-004 / AC-005 | Stop is beside the icon while the agent works, also with a draft waiting | UXJ-003, TR-006, TR-007, VIS-004, VIS-005 |
| UC-005 / AC-006 | The icon shows that something is waiting | UXJ-002, VIS-003 |
| UC-017 / AC-004 | With the keyboard up, for the box or a request card's field, one tap closes it and folds the box; a second tap right after changes nothing. After Android's Back one tap folds too | UXJ-002, UXJ-006, TR-004 |
| UC-018 / AC-011 | Nothing folds while dictating | UXJ-005, TR-011, VIS-014 |
| UC-019 / AC-012 | The folded buttons step aside while he types in a request card | UXJ-006, TR-012, VIS-013 |
| UC-020 / AC-017 | The latest message stays in view; a reader further up keeps the place; the header stays | TR-013, VIS-007, VIS-008, VIS-014 |
| UC-021 / AC-013 | A double tap on the icon unfolds and sends nothing | TR-003 |
| UC-022 / AC-014 | A message that did not reach the node opens the box | TR-008 |
| UC-007 / DEC-004 | The box's form is exactly today's | VIS-001 (not changed) |
| UC-008 / DEC-003 | Phones only | VIS-011 |
| UC-009 / AC-014 | No box, no icon | TR-009 |

UXJ-004, UIS-003, VIS-009 and VIS-010 (December's Switch model rows, UC-006) are withdrawn. Their numbers are not used again.

## Visual Language

- **Existing product language to preserve:**
  - the phone run screen as in the baseline: header, full-width conversation, and the message box with its Context Files row, field, microphone and round Send;
  - the round white "jump to latest" arrow centred at the bottom of the conversation.
- **Layout and hierarchy:**
  - The folded buttons stand over the conversation's bottom right corner: 16 px from the bottom (`bottom-4`), 12 px from the right (`right-3`), above the conversation (`z-30`).
  - They share a line with the centred "jump to latest" arrow and never touch it.
  - Stop stands left of the icon with an 8 px gap (`gap-2`). The icon never moves.
  - Only the buttons take taps; the strip around them lets taps through.
  - While folded, the conversation has 60 px of room after its end (`padding-bottom: 3.75rem`), so its last message scrolls clear of the icon, 8 px above it or more.
- **Dimensions:** the icon button and Stop are 44 × 44 px (`h-11 w-11`). These sizes, places and the end room are in rem: they grow with the phone's Text size (at Largest the button is 54 px).
- **Typography:** no new text on the screen.
- **Colors:**
  - The icon button: white, a 1 px `slate-200` border, a `slate-700` icon; `slate-100` while pressed.
  - The dot: `blue-600`, 10 px (`h-2.5 w-2.5`), with a 2 px white ring, 2 px from the button's top and right edges.
  - Stop: the existing red button; while stopping, its existing lighter red with the spinner.
- **Surfaces:** both buttons are round, with the `shadow-md` shadow.
- **Icons:** `ph:keyboard`, 24 px (`h-6 w-6`).
- **States:** pressed `slate-100`; keyboard focus a 2 px `blue-500` ring with a 2 px offset; Stop busy while stopping. The icon is never disabled.

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Folded message box | The box as a corner icon | Icon; with the dot; with Stop; with Stop stopping | `components/agentInput/PhoneFoldedComposer.vue` |
| Run conversation | The fold and unfold taps; the box stays in the page, hidden; the buttons step aside for a request card | Open; folded | `components/workspace/agent/AgentEventMonitor.vue` |
| Tap rules, keyboard measure, "stay at the latest message" | — | — | `composables/agentInput/usePhoneComposerFold.ts` |
| Run screen | The page shrinks for the keyboard, on this screen only | — | `components/mobile/runScreen/MobileRunTargetView.vue`, with the existing `composables/mobile/useKeyboardResizesContent.ts` |
| Room under the conversation while folded | — | — | `assets/css/phone-conversation.css` |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-001 | Reading a run | Box open | More room, then type again | Folded; then open with the cursor in the box and the keyboard up | UC-001, UC-002, UC-003, UC-020, UC-021 |
| UXJ-002 | In the middle of a draft | Text typed, keyboard up | Read while the draft waits | Folded with the blue dot; the icon brings the draft back | UC-005, UC-017 |
| UXJ-003 | The agent works | Box open | Fold, then stop the agent | Stop pressed while folded; it shows that it is stopping, then goes | UC-004 |
| UXJ-005 | Dictating | Box open | Dictate while reading | The recording stays in sight; its text arrives in the box | UC-018 |
| UXJ-006 | An agent asks something | Box folded | Answer in the card | The answer is sent from the card; the icon is back | UC-003, UC-019 |

## Journey Details

**UXJ-001: fold and unfold.**
1. Open a run from the list. The box is open (VIS-001).
2. Tap plain text or empty space of the conversation. The box goes and the icon stands at the bottom right (VIS-002).
3. Scroll, open links or cards, read. Nothing folds or unfolds. A tool call's details cover the icon; going back, the box is still folded.
4. Tap the icon. The box is back as it was, with the cursor in its field, and the keyboard opens. The header stays at the top and the box stands right above the keyboard. At the latest message, that message stays in view (VIS-007). Further up, the place is kept (VIS-008).
- A double tap on the icon does the same and sends nothing.
- If the keyboard was put away with Android's Back, the box stays; one plain tap folds.

**UXJ-002: a draft waits.**
1. Type in the box; the keyboard is up.
2. Tap the conversation once: the keyboard closes, the box folds, and the icon has the blue dot (VIS-003).
3. Tap the icon: text, files and skill tags are as they were.
- The dot shows for text other than spaces, for attached files and for skill tags.

**UXJ-003: stop while folded.**
1. Send a message (sending never folds), then fold. While the agent works, Stop stands left of the icon, with a draft waiting too (VIS-004). In the open box, Send replaces Stop once something is typed, as today.
2. Tap Stop. It turns lighter with its spinner (VIS-005) and goes when the agent stops. The icon stays in place.
- If Stop could not be sent, the product's existing feedback applies.

**UXJ-005: dictate.**
1. Tap the microphone. From that tap until the text is in the box, a tap on the conversation does nothing (VIS-014).
2. The box grows for its recording line. The latest message moves up with it and stays whole.
3. When the text is there, a plain tap folds again, and the dot shows the text.

**UXJ-006: answer a request card with the box folded.**
1. A tap anywhere on the card, also on its question, never folds or unfolds (VIS-012).
2. Tap the card's text field: the keyboard opens, and the icon and Stop step aside so they never lie over the card's own Send (VIS-013).
3. Send the answer from the card. The keyboard closes and the icon is back.
- With the box open, one tap on the conversation while typing in a card closes the keyboard and folds the box. What was typed in the card stays.

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Run screen, box open | `/mobile` → a run | Read and write | Header; conversation; box (today's form) | VIS-001, VIS-007, VIS-008, VIS-014 |
| UIS-002 | Run screen, folded | UIS-001 → plain tap | Read with more room | Header; conversation to the bottom; corner buttons | VIS-002 to VIS-006, VIS-012, VIS-013 |
| UIS-004 | Run screen on an iPad | `/mobile` on a tablet | Unchanged | The box is always open | VIS-011 |

## Interaction And State Transitions

| Transition ID | Surface / From State | User Action Or System Trigger | Immediate Feedback | Resulting State | Relevant Data Or Side Effect | Next Available Actions |
| --- | --- | --- | --- | --- | --- | --- |
| TR-001 | UIS-001, no keyboard on the screen, not dictating | Plain tap on the conversation (text, empty space, code, tables) | Box gone, icon there | UIS-002 | The box stays in the page, hidden; its field loses the focus | Unfold, Stop, read |
| TR-002 | UIS-001 or UIS-002 | Scroll or swipe; long press (over 0.5 s); a tap that clears a text selection; a tap on anything that acts on a tap (links, buttons, form fields, file chips, tool cards, expanders, pictures, video, "jump to latest", a failed turn's buttons); a tap anywhere on a request card, also in its first half second, when the card takes no input | Only that control's own response | Fold unchanged | The tap is judged by where it was made, even if the control redraws itself on the tap | — |
| TR-003 | UIS-002 | Tap the icon | Box back, cursor in its field, keyboard opens | UIS-001 | The focus is given inside the tap (Safari asks for it). For the next 0.5 s the box takes no tap and the field keeps the focus, so a double tap never presses the Send that now stands there | Type, send, fold |
| TR-004 | UIS-001, a text field of this screen has the focus (the box's or a request card's) and the keyboard shows | Plain tap on the conversation | The keyboard closes and the box folds, with the dot when a draft waits | UIS-002 | The draft is unchanged. A second tap right after changes nothing. While dictating, only the keyboard closes (TR-011) | Unfold, Stop, read |
| TR-005 | UIS-001 | Send | Today's | UIS-001; sending never folds | — | Fold |
| TR-006 | UIS-002 | The agent starts to work | Stop appears left of the icon | UIS-002 with Stop | With or without a draft | Stop, unfold |
| TR-007 | UIS-002 with Stop | Tap Stop | Spinner, lighter red | Stop goes when the agent stops | Today's stop | Unfold |
| TR-008 | UIS-002 | A message did not reach the node | The box opens with the draft and today's notice | UIS-001 | — | Send again |
| TR-009 | A run without a box: read-only, an application's run, a computer that can't be reached, the Agent Builder's notice | Plain tap | None | No icon, ever | — | — |
| TR-010 | UIS-002 | Another run is opened, or the screen is no longer a phone's (600 px or more) | — | The box is open | Nothing is saved | — |
| TR-011 | UIS-001, dictation starting, recording or transcribing | Plain tap on the conversation | None | Unchanged | — | End the recording |
| TR-012 | UIS-002 | The keyboard opens for a request card's field | The icon and Stop go | Folded, without buttons | They come back when the keyboard has gone, not when the field loses the focus. A plain tap on the conversation closes the keyboard | Answer |
| TR-013 | The latest message is in view (within 40 px of the end) | The box unfolds or grows, or the keyboard opens | The latest message moves up with the space | It stays in view | A reader further up keeps the top line | — |
| TR-014 | UIS-001 or UIS-002, a plain tap that changes nothing (already folded, dictating) | — | None | Unchanged | The screen keeps the tap (its default action is prevented). Otherwise Chrome on Android slides a search panel over the bottom of the screen, where the icon is. A long press still selects text | — |

## State Behavior

| Surface / State | Trigger | Required Presentation And Copy | Available Actions | Recovery Or Exit | Visual ID |
| --- | --- | --- | --- | --- | --- |
| Folded, empty box | TR-001 | The icon only | Unfold | TR-003 | VIS-002 |
| Folded, something waiting | TR-001 with text, files or skill tags | Blue dot | Unfold | TR-003 | VIS-003 |
| Folded, agent working | TR-006 | Stop left of the icon; the dot too if a draft waits | Stop, unfold | TR-007 | VIS-004 |
| Folded, stopping | TR-007 | Stop lighter red with the spinner | Unfold | Stop goes | VIS-005 |
| Folded, at the end | Scroll to the end | The last message ends above the icon | Unfold | — | VIS-006 |
| Folded, a request card open | The agent asks | The card as today; the icon in its corner | Answer, unfold | — | VIS-012 |
| Folded, typing in a card | TR-012 | No icon, no Stop | Answer | The keyboard goes | VIS-013 |
| Open, keyboard up, at the latest message | TR-003 | Header at the top; the end of the conversation above the box; box on the keyboard | Type, send | TR-004 | VIS-007 |
| Open, keyboard up, reading further up | TR-003 | The same, with the reader's place kept | Type, send | TR-004 | VIS-008 |
| Dictating | Microphone | Today's recording line in the box; the latest message whole | End the recording | The text arrives | VIS-014 |

## Content, Labels, Validation, And Feedback

- **Voice:** the product's plain, short phrasing.
- **Text for the icon (spoken only, its accessible name):**
  - `agents.composerFold.open`: "Open the message box" / zh-CN "打开消息框".
  - `agents.composerFold.openWithDraft`: "Open the message box. Your draft is waiting." / zh-CN "打开消息框。你的草稿还在。".
- **Unchanged:** Stop's "Stopping…" title (`agents.interrupt.stopping`), and every text in the box.
- **Empty, error and recovery messages:** Unchanged — follows baseline.

### Form And Input Validation

N/A: no new inputs.

## Responsive And Platform Behavior

| Viewport Or Context | Range Or Condition | Layout And Navigation Changes | Interaction Changes |
| --- | --- | --- | --- |
| Phone, upright or on its side | The screen's shorter side, or the window, is under 600 px | The fold is there | TR-001 to TR-014 |
| iPad, full screen or split | Otherwise | The box stays open (VIS-011) | No fold |
| Chrome on Android, keyboard up | The run screen only | The page shrinks for the keyboard (`interactive-widget=resizes-content`, set on entering the run screen and taken back on leaving): the header stays, the conversation shrinks | — |
| Safari on iPhone, keyboard up | The run screen | Safari ignores that setting and keeps its own behavior | The focus inside the tap opens the keyboard |
| Desktop | — | Unchanged | — |

## Accessibility And Keyboard Behavior

- **Target:** the existing product's.
- **Focus:** unfolding moves the focus into the box's field; folding takes it out of the field.
- **Keyboard:** the icon and Stop are native buttons (Enter and Space).
- **Roles, names and states:** the icon has the names above, `aria-expanded="false"`, and `aria-controls` with the id of the box's region. The dot is `aria-hidden`; the name says what it means.
- **Contrast:** the `slate-700` icon on white is above 4.5:1. The dot is `blue-600` with a white ring.
- **Target size:** 44 px or more at every Text size.

## Motion And Transitions

None added. The box and the icon change places at once; the existing press and spinner states apply. Reduced motion: unchanged.

## Data, Contract, And Mock Boundaries

| Boundary / Data | UI Dependency | UI Reference Behavior | Production Behavior Required Or Still Unknown |
| --- | --- | --- | --- |
| Draft, files, skill tags | The dot; keeping them | The run's context, as in the product (the box stays in the page) | The same |
| Agent working, stopping | Stop | A simulated agent works after a send and stops on Stop (`prototype/mobile-runs/phoneRunSimulation.ts`). Some sample runs do not start to work on a sent message | The real status |
| Message not delivered | TR-008 | `localStorage` `autobyteus.design.send.next` = `not_sent` or `unknown`, then send | The existing notice |
| Dictation | TR-011 | Simulated: no microphone opens; the text is invented and arrives after about 3 s (`prototype/dictation/phoneDictation.ts`) | The phone app's dictation. The microphone shows only there, not in a phone browser |
| On-screen keyboard | TR-012, TR-013 | The browser's own (`visualViewport`) | The same; in the Android app, to be measured there |
| Conversations | Every screen | Invented, from the accepted baseline | Real content |

## Final Visual Reference Inventory

Headless Chrome with touch at device scale 2, unless noted. VIS-007, VIS-008 and VIS-013 are from an Android 15 emulator, Chrome 124, with its real keyboard, the status bar cut off.

| Visual ID | Journey / Surface / State | Viewport | Image Path | Requirements-Defining Visible Details | Explicitly Illustrative Fixture Content Or Permitted Variation |
| --- | --- | --- | --- | --- | --- |
| VIS-001 | UXJ-001 / UIS-001, open | 412×915, Standard | `visual-references/VIS-001-run-screen-box-open-412.png` | Today's box, unchanged | Conversation, run name, status |
| VIS-002 | UXJ-001 / UIS-002, folded | 412×915, Standard | `visual-references/VIS-002-folded-keyboard-button-412.png` | Icon, its size, place, border, shadow; the conversation takes the room | Conversation |
| VIS-003 | UXJ-002 / folded, draft waiting | 412×915, Standard | `visual-references/VIS-003-folded-draft-waiting-412.png` | The dot's size, place, ring | Conversation |
| VIS-004 | UXJ-003 / folded, agent working, draft waiting | 412×915, Standard | `visual-references/VIS-004-folded-running-stop-412.png` | Stop left of the icon, same line, 8 px gap; the dot at the same time | Conversation |
| VIS-005 | UXJ-003 / folded, stopping | 412×915, Standard | `visual-references/VIS-005-folded-stopping-412.png` | Stop's busy state; the icon has not moved | Spinner frame |
| VIS-006 | UXJ-001 / folded, at the end | 360×780, Largest | `visual-references/VIS-006-folded-end-of-conversation-360-largest.png` | The last message ends above the icon; the icon has grown with the text | Conversation |
| VIS-007 | UXJ-001 / unfolded at the latest message | Android, 411 px wide | `visual-references/VIS-007-android-unfolded-at-the-latest-message.png` | Header at the top, the end of the last message above the box, box on the keyboard, cursor in the field | Keyboard and browser bar |
| VIS-008 | UXJ-001 / unfolded while reading further up | Android, 411 px wide | `visual-references/VIS-008-android-unfolded-while-reading-up.png` | The same, with the reader's place kept | Keyboard and browser bar |
| VIS-011 | DEC-003 / UIS-004 | iPad 820×1180 | `visual-references/VIS-011-ipad-portrait-box-stays.png` | After a plain tap the box is still open | Conversation |
| VIS-012 | UXJ-006 / folded, request card | 412×915, Standard | `visual-references/VIS-012-folded-request-card-412.png` | The card as today, the icon clear of it | The question |
| VIS-013 | UXJ-006 / folded, typing in a card | Android, 411 px wide | `visual-references/VIS-013-android-folded-typing-in-a-card.png` | No icon and no Stop over the card | Keyboard and browser bar; the question |
| VIS-014 | UXJ-005 / dictating, after a tap on the conversation | 412×915, Standard | `visual-references/VIS-014-dictating-box-stays-412.png` | The box stays; the last message is whole above it | Conversation; the time shown |

The pictures in `round-3/android/`, `round-2-sweep/` and `review-round-1/` are evidence of the rounds, not normative. The one-line box in `review-round-1/` was rejected.

## Linked UI Reference Evidence

- **Runnable UI reference:** `/Users/normy/autobyteus_org/autobyteus-web-design`, branch `personal`. Run `corepack pnpm install --ignore-workspace --frozen-lockfile`, then `corepack pnpm dev --port <port>`, and open `http://127.0.0.1:<port>/mobile` in a phone-sized window with touch. Then open a run.
- **Ticket record:** `product-ticket.md`. **Review round:** `design-review-notes.md`.
- **Checks on the final build:**
  - `round-3/sweep.mjs` with `sweep-412-standard.txt` and `sweep-360-largest.txt`: every run on the phone's list, every control in them tapped, at two sizes. 124 chat screens (62 runs, 412×915 Standard and 360×780 Largest), 0 failed checks. 118 have a box; the other 6 are on a computer that can't be reached and show no box and no icon. Stop with a draft waiting was checked on 89; on the other 29 the sample agent does not start to work on a sent message, or had already finished. The 412 px sweep was repeated with the one-tap rule.
  - `round-3/android-walk.mjs` with `android/` (pictures and `walk.txt`): real touches and the real keyboard. 29 steps on an Android 15 emulator, Chrome 124, all as designed. Repeated with the one-tap rule, also with two fast taps in a row.
- **Changed after the Solution Designer's test of `2c2714f8`:**
  1. The pencil and the start page are gone.
  2. TR-013 also holds while the box grows for dictation. At 412 px its recording line covered the end of the last message.
  3. The room under the conversation grows with the Text size. At Largest, the bottom edge of a last card could reach 6 px under the icon.
  4. An Agent Builder run whose notice stands in the box's place counts as a run without a box (TR-009). The phone never shows one today.
- **Changed after the founder tried the release:** one tap folds with the keyboard open (TR-004). No screen changed.

## Implementation Fidelity Boundary

- **Must preserve exactly:**
  - the tap rules TR-001 to TR-014;
  - sizes, places, colors, the dot and the room under the conversation, all growing with the Text size;
  - the focus inside the tap, and half a second without taps after unfolding;
  - the spoken names;
  - phones only;
  - the box's form untouched; the box stays in the page while folded;
  - for TR-012, the keyboard is judged by the visible height together with the focus, not by the focus alone;
  - the keyboard setting and "stay at the latest message" on the phone's run screen only.
- **Does not prescribe** (how the reference does it, to help, not to copy):
  - "acts on a tap": a list of selectors checked along the tap's own path;
  - "the keyboard shows": the visible height is at least 120 px (or 15%, if that is more) under the tallest seen at that width;
  - "stays at the latest message": the last place is noted on each scroll, and the end is restored when the conversation's height changes. A scroll that arrives after the height changed but before the change is handled must not be read as the person scrolling; that was the dictation fault above.
- **Allowed to vary:** sample content; the phone's status bar, browser bar and keyboard.
- **Permitted platform variation:** Safari keeps its own keyboard layout.
- **Design-system constraints:** Tailwind slate and blue; Iconify; the existing `MessagePrimaryActionButton` for Stop.

## Out Of Scope

- The desktop, and folding on an iPad.
- The box's form.
- The Switch model rows (December's UC-006) and the keyboard setting on other phone screens.
- Remembering the fold; folding on send.

## Open Decisions And Risks

- **A real iPhone** was not tried. The field gets its focus inside the tap, which Safari asks for. How the header behaves with the keyboard up is Safari's own there.
- **The Android app** was not tried here, only Chrome. Whether its visible height shrinks with the keyboard as Chrome's does has to be measured in the app.
- **Real dictation** was not tried; it is simulated here.

## Final Consistency Check

- User confirmation is recorded: `Yes` (by the Solution Designer's test, as the founder asked)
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
